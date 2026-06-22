"""
run_analysis.py
===============
Take the summary table and produce the regressions, correlations, and figures.

INPUT : wp_risk_table.csv  (from process_subjects.py)
OUTPUT: regression_results.csv, correlation_matrix.csv, and PNG figures.

Analyses (filtered to included subjects, I_XR >= 0.05):
  - 12 regressions: bias, cond_bias, and adjusted_bias, each on alpha, I_XR, both, both+interaction
  - zero-order correlation matrix of all measures
  - scatter figures for the meaningful relationships

RUN (anywhere; needs pandas/numpy/scipy/statsmodels/matplotlib):
    python3 run_analysis.py                        # uses 'Processed Dataset.csv'
    python3 run_analysis.py "Processed Dataset.csv"
    python3 run_analysis.py "Processed Dataset.csv" --outdir figures/
"""
import sys, os, argparse
import numpy as np
import pandas as pd
from scipy import stats
import statsmodels.api as sm
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt


def load(path):
    df = pd.read_csv(path)
    df = df[df['participant_id'].notna()].copy()
    # accept TRUE/True/1 in included
    df['included'] = df['included'].astype(str).str.upper().eq('TRUE')
    return df


def regressions(fil, outdir):
    fil = fil.copy()
    fil['axi'] = fil['alpha'] * fil['I_XR']
    rows = []
    def run(dv, X):
        m = sm.OLS(fil[dv], sm.add_constant(fil[X])).fit()
        d = {'DV': dv, 'model': ' + '.join(X), 'n': int(m.nobs),
             'R2': round(m.rsquared, 3), 'adjR2': round(m.rsquared_adj, 3)}
        for term in ['const', 'alpha', 'I_XR', 'axi']:
            d[f'b_{term}'] = round(m.params[term], 4) if term in m.params else ''
            d[f'p_{term}'] = round(m.pvalues[term], 4) if term in m.params else ''
        rows.append(d)
    for dv in ['bias', 'cond_bias', 'adjusted_bias']:
        if dv not in fil.columns:
            continue
        run(dv, ['alpha']); run(dv, ['I_XR'])
        run(dv, ['alpha', 'I_XR']); run(dv, ['alpha', 'I_XR', 'axi'])
    cols = ['DV','model','n','R2','adjR2','b_const','p_const',
            'b_alpha','p_alpha','b_I_XR','p_I_XR','b_axi','p_axi']
    res = pd.DataFrame(rows)[cols]
    res.to_csv(os.path.join(outdir, 'regression_results.csv'), index=False)
    print("\nREGRESSIONS (filtered n=%d)" % len(fil))
    print(res.to_string(index=False))
    return res


def correlations(fil, outdir):
    cols = [c for c in ['pct_certain','alpha','beta','LL','I_XR','I_RY',
                        'bias','cond_bias','adjusted_bias'] if c in fil.columns]
    C = fil[cols].corr()
    C.round(3).to_csv(os.path.join(outdir, 'correlation_matrix.csv'))
    fig, ax = plt.subplots(figsize=(8.5, 7))
    im = ax.imshow(C, cmap='RdBu_r', vmin=-1, vmax=1)
    ax.set_xticks(range(len(cols))); ax.set_yticks(range(len(cols)))
    ax.set_xticklabels(cols, rotation=45, ha='right'); ax.set_yticklabels(cols)
    for i in range(len(cols)):
        for j in range(len(cols)):
            r, p = stats.pearsonr(fil[cols[i]], fil[cols[j]])
            s = '***' if p < .001 else '**' if p < .01 else '*' if p < .05 else ''
            ax.text(j, i, f"{r:.2f}\n{s}", ha='center', va='center',
                    color='white' if abs(r) > 0.55 else 'black', fontsize=8)
    ax.set_title('Correlation matrix (filtered)\n* p<.05  ** p<.01  *** p<.001')
    fig.colorbar(im, label='Pearson r', shrink=0.8)
    plt.tight_layout(); plt.savefig(os.path.join(outdir, 'correlation_heatmap.png'), dpi=140)
    plt.close()


def scatters(fil, outdir):
    rows = ['bias', 'cond_bias', 'adjusted_bias']
    cols = ['alpha', 'I_XR', 'I_RY']
    rows = [r for r in rows if r in fil.columns]
    cols = [c for c in cols if c in fil.columns]
    fig, axes = plt.subplots(len(rows), len(cols),
                             figsize=(4.2*len(cols), 3.6*len(rows)))
    axes = np.atleast_2d(axes)
    for i, y in enumerate(rows):
        for j, x in enumerate(cols):
            ax = axes[i, j]
            r, p = stats.pearsonr(fil[x], fil[y])
            # flag the mechanical cell: adjusted_bias vs alpha (split is defined by alpha)
            mech = (y == 'adjusted_bias' and x == 'alpha')
            ax.scatter(fil[x], fil[y],
                       c='darkorange' if mech else 'steelblue',
                       edgecolor='k', s=38)
            b, a = np.polyfit(fil[x], fil[y], 1)
            xs = np.linspace(fil[x].min(), fil[x].max(), 50)
            ax.plot(xs, a + b*xs, 'k--', lw=1.1)
            if i == len(rows) - 1:
                ax.set_xlabel(x)
            if j == 0:
                ax.set_ylabel(y)
            note = '  (mechanical)' if mech else ''
            ax.set_title(f"r={r:+.2f}, p={'<.001' if p<.001 else f'{p:.3f}'}{note}",
                         fontsize=8.5)
    plt.tight_layout()
    plt.savefig(os.path.join(outdir, 'scatter_grid.png'), dpi=140)
    plt.close()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('table', nargs='?', default='Processed Dataset.csv',
                    help="summary table from process_subjects.py "
                         "(default: 'Processed Dataset.csv')")
    ap.add_argument('--outdir', default='.')
    args = ap.parse_args()
    if not os.path.exists(args.table):
        sys.exit(f"Table not found: {args.table!r}. "
                 f"Run process_subjects.py first, or pass the path explicitly.")
    os.makedirs(args.outdir, exist_ok=True)

    df = load(args.table)
    fil = df[df['included']].copy()
    print(f"total {len(df)} | included {len(fil)} | excluded {(~df['included']).sum()}")

    # carryover one-sample test on signed bias
    t, p = stats.ttest_1samp(fil['bias'], 0)
    print(f"carryover: mean bias = {fil['bias'].mean():+.4f}, t={t:.2f}, p={p:.5f}")

    regressions(fil, args.outdir)
    correlations(fil, args.outdir)
    scatters(fil, args.outdir)
    print(f"\nwrote regression_results.csv, correlation_matrix.csv, and PNGs to {args.outdir}/")


if __name__ == '__main__':
    main()
