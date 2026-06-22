"""
process_subjects.py
===================
Turn a folder of raw subject CSVs into the wp_risk summary table.

ONE input  : a folder of raw <pid>_test_*.csv files
ONE output : wp_risk_table.csv  (one row per subject)

Per subject it computes:
    pct_certain   - fraction of lottery trials the sure option was chosen
    alpha, beta   - CRRA risk attitude + softmax temperature (joint MLE)
    LL            - log-likelihood of the lottery choices at the fit (0 = perfect)
    I_XR, I_RY    - NSB mutual information, via Jake's ndd function (bits)
    bias          - P(safe) - 0.5 in the testing task
    cond_bias     - P(chose safe | risky color was correct)
    adjusted_bias - risk-averse (alpha<1): cond_bias
                    risk-seeking (alpha>=1): P(chose risky | safe correct)

RUN (inside the Docker container, where ndd is installed):
    python3 process_subjects.py                 # auto-finds ./Dataset or ../Dataset
    python3 process_subjects.py ../Dataset       # or point it explicitly
    python3 process_subjects.py ../Dataset --out "Processed Dataset.csv"
"""
import sys, os, glob, argparse
import numpy as np
import pandas as pd
from scipy.optimize import minimize
from scipy.special import expit
import ndd     # Jake's NSB package; only available in the container


# ----------------------------------------------------------------------
# 1. lottery task -> alpha, beta, LL, pct_certain
# ----------------------------------------------------------------------
def fit_lottery(df):
    # rows that are lottery trials: both amounts present
    rk = df[df['certain_amount'].notna() & df['gamble_amount'].notna()].copy()

    # the crra_alpha cell holds   alpha_"<60 bits>"   (bit=1 -> certain on LEFT)
    cell = next(v for v in df['crra_alpha'].dropna().astype(str) if '_' in v)
    stored_alpha = float(cell.split('_')[0])
    bits = np.array([int(b) for b in cell.split('_', 1)[1].strip('"')])
    assert len(bits) == len(rk), f"{len(bits)} bits vs {len(rk)} lottery rows"

    key = rk['key_resp_17.keys'].astype(str).str.strip().str.lower().values
    chose_certain = (bits == 1) & (key == 'left') | (bits == 0) & (key == 'right')
    choice = (~chose_certain).astype(int)        # 1 = gamble, 0 = certain

    cert = rk['certain_amount'].values.astype(float)
    gam  = rk['gamble_amount'].values.astype(float)

    def neg_LL(p):
        a, b = p
        if a <= 0 or b < 0:
            return 1e10
        pr = expit(np.clip(b * (0.5 * gam**a - cert**a), -50, 50))
        pr = np.clip(pr, 1e-12, 1 - 1e-12)
        return -np.sum(choice * np.log(pr) + (1 - choice) * np.log(1 - pr))

    best = None
    for a0 in (0.3, 0.6, 1.0, 1.4, 2.0):
        for b0 in (0.05, 0.2, 1.0, 5.0):
            r = minimize(neg_LL, [a0, b0], method='L-BFGS-B',
                         bounds=[(0.01, 5), (0.001, 50)])
            if best is None or r.fun < best.fun:
                best = r
    alpha, beta = best.x
    return dict(alpha=alpha, beta=beta, LL=-best.fun,
                pct_certain=float(chose_certain.mean()),
                stored_alpha=stored_alpha)


# ----------------------------------------------------------------------
# 2. testing task -> bias, cond_bias, adjusted_bias, and X/R/Y for MI
# ----------------------------------------------------------------------
def testing_arrays(df):
    def c(name): return df[name].astype(str).str.strip().str.lower()
    mask = df['testing_trials.thisN'].notna() & c('key_resp_testing.keys').isin(['left', 'right'])
    t = df[mask]

    sc  = c('safe_color').dropna().iloc[0]
    d1c = c('dist1_color').dropna().iloc[0]; d2c = c('dist2_color').dropna().iloc[0]
    d1l = c('dist1_loc').dropna().iloc[0];   d2l = c('dist2_loc').dropna().iloc[0]
    safe_side   = d1l if sc == d1c else d2l
    risky_color = d2c if sc == d1c else d1c

    keys = c('key_resp_testing.keys')[mask].values
    lab  = np.where(keys == safe_side, 'safe', 'risky')          # what they chose
    chose_safe  = (lab == 'safe')
    chose_risky = (lab == 'risky')

    ea = c('distr')[mask].values                                  # true distributor 1/2
    true_color    = np.where(ea == '1', d1c, d2c)
    risky_correct = (true_color == risky_color)
    safe_correct  = ~risky_correct

    # X = composition code (Jake's encoding), R = choice, Y = true state
    shape_cols = ['shape1', 'shape2', 'shape3', 'shape4', 'shape5']
    def role(v): return int(str(v).strip().lower().replace('shape_', ''))
    roles = t[shape_cols].apply(lambda col: col.map(role)).values
    X_encoded = np.sum(np.array([1, 10, 100, 1000])[roles - 1], axis=1)
    R = (keys == 'right').astype(int)
    Y = (ea == '2').astype(int)

    return dict(chose_safe=chose_safe, chose_risky=chose_risky,
                risky_correct=risky_correct, safe_correct=safe_correct,
                X=X_encoded, R=R, Y=Y, n=len(t))


# ----------------------------------------------------------------------
# 3. MI via Jake's ndd function (cell 9 of his notebook)
# ----------------------------------------------------------------------
def mutual_inf_nsb(x, y, ks):
    ar = np.column_stack((x, y))
    return np.log2(np.e) * ndd.mutual_information(ar, ks)   # nats -> bits


# ----------------------------------------------------------------------
# per-subject driver
# ----------------------------------------------------------------------
def process_one(path):
    df = pd.read_csv(path, dtype=str, low_memory=False)
    # numeric coercion for the columns the lottery fit needs
    for col in ['certain_amount', 'gamble_amount']:
        df[col] = pd.to_numeric(df[col], errors='coerce')

    pid = os.path.basename(path).split('_test')[0]
    lot = fit_lottery(df)
    tt  = testing_arrays(df)

    I_XR = mutual_inf_nsb(tt['X'], tt['R'], [56, 2])
    I_RY = mutual_inf_nsb(tt['R'], tt['Y'], [2, 2])

    bias      = tt['chose_safe'].mean() - 0.5
    cond_bias = tt['chose_safe'][tt['risky_correct']].mean()
    if lot['alpha'] < 1:        # risk-averse
        adjusted_bias = cond_bias
    else:                       # risk-seeking
        adjusted_bias = tt['chose_risky'][tt['safe_correct']].mean()

    prolific = df['PROLIFIC_PID'].dropna().iloc[0] if 'PROLIFIC_PID' in df else ''
    return dict(participant_id=pid.zfill(6), prolific_id=prolific,
                n_test=tt['n'], pct_certain=round(lot['pct_certain'], 4),
                alpha=round(lot['alpha'], 4), beta=round(lot['beta'], 4),
                LL=round(lot['LL'], 2),
                I_XR=round(float(I_XR), 4), I_RY=round(float(I_RY), 4),
                bias=round(float(bias), 4), cond_bias=round(float(cond_bias), 4),
                adjusted_bias=round(float(adjusted_bias), 4))




def find_dataset(folder):
    """Accept an explicit folder, or auto-locate a 'Dataset' dir nearby."""
    if folder and os.path.isdir(folder):
        return folder
    for cand in ['Dataset', '../Dataset', '../../Dataset', './']:
        if os.path.isdir(cand) and glob.glob(os.path.join(cand, '*test*.csv')):
            return cand
    return folder or '.'


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('folder', nargs='?', default=None,
                    help="folder with raw <pid>_test_*.csv files "
                         "(optional; auto-finds ./Dataset or ../Dataset)")
    ap.add_argument('--out', default='Processed Dataset.csv')
    args = ap.parse_args()

    folder = find_dataset(args.folder)
    files = sorted(glob.glob(os.path.join(folder, '*test*.csv')))
    files = [f for f in files if not os.path.basename(f).startswith('~$')]
    if not files:
        sys.exit(f"No *test*.csv files found in {folder!r}. "
                 f"Pass the folder explicitly, e.g.  python3 process_subjects.py ../Dataset")
    print(f"reading from: {folder}")
    print(f"found {len(files)} subject files")

    rows = []
    for i, f in enumerate(files, 1):
        try:
            r = process_one(f)
            rows.append(r)
            print(f"  [{i:>2}/{len(files)}] {r['participant_id']}  "
                  f"a={r['alpha']:.2f} IXR={r['I_XR']:.3f} bias={r['bias']:+.3f}")
        except Exception as e:
            print(f"  [{i:>2}/{len(files)}] {os.path.basename(f)}  ERROR: {e}")

    out = pd.DataFrame(rows)
    out['included'] = out['I_XR'] >= 0.05            # engagement filter
    out.to_csv(args.out, index=False)
    print(f"\nwrote {args.out}  ({len(out)} subjects, {int(out['included'].sum())} included)")


if __name__ == '__main__':
    main()
