import random
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
import ndd
from embo import InformationBottleneck
import glob
import warnings
from scipy.optimize import curve_fit 
from collections import Counter
from scipy import stats
from scipy.optimize import minimize
from pandas.plotting import scatter_matrix
from scipy.optimize import minimize_scalar
import math

rng = np.random.default_rng()

def llr2probs_4shapes(llr,p1):
    
    # INPUT: array of llr for each of the 4 shapes, plus a parameter p1
    # OUTPUT: pdist1 is P(shapes|state 1), pdist2 is P(shapes|state 2)
    
    # p1 is the likelihood of shape 1 given state 1 (blue bar on the far left)
    pdist1 = np.zeros((4))
    pdist2 = np.zeros((4))

    lr = 10**llr

    pdist1[0] = p1
    pdist2[0] = lr[3]*p1
    pdist1[3] = pdist2[0]
    pdist2[3] = p1

    pdist1[1] = (1-(lr[3]+1)*p1) / (lr[2]+1)
    pdist2[1] = lr[2]*pdist1[1]
    pdist1[2] = pdist2[1]
    pdist2[2] = pdist1[1]

    return pdist1, pdist2


def llr2probs_4plus1shapes(llr,p1,p0):
    
    # scale p1 to avoid negative outputs 
    p1 = p1 * (1-p0)
    
    # INPUT: array of llr for each of the 5 shapes, plus parameters p1 & p0
    # OUTPUT: pdist1 is P(shapes|state 1), pdist2 is P(shapes|state 2)
    
    # p1 is the likelihood of shape 1 given state 1 (blue bar on the far left)
    # p0 is the likelihood of the shape with a llr=0 (so same for both states)
    pdist1 = np.zeros((5)) # shape likelihood distribution given state 1
    pdist2 = np.zeros((5)) # shape likelihood distribution given state 2
    
    lr = 10**llr

    pdist1[0] = p1
    pdist2[0] = lr[4]*p1
    pdist1[4] = pdist2[0]
    pdist2[4] = p1

    pdist1[1] = (1-p0-(lr[4]+1)*p1) / (lr[3]+1)
    pdist2[1] = lr[3]*pdist1[1]
    pdist1[3] = pdist2[1]
    pdist2[3] = pdist1[1]

    pdist1[2] = p0
    pdist2[2] = p0
    
    # plt.bar(np.arange(5),pdist1)
    # plt.bar(np.arange(5),-pdist2)

    return pdist1, pdist2


def key_to_array(key):
    # INPUT: sorted string of concatenated integers (e.g. "1112")
    # OUTPUT: scrambled array of integers (e.g. [1, 2, 1, 1])
    
    array = [int(digit) for digit in key]
    np.random.shuffle(array)
    return array


def encode_4shapes(arr, llr):
    sum = 0
    for shape in arr:
        if shape == 0:
            sum += llr[0]
        elif shape == 1:
            sum += llr[1]
        elif shape == 2:
            sum += llr[2]
        else:
            sum += llr[3]   
    return sum


def encode_5shapes(arr, llr):
    sum = 0
    for shape in arr:
        if shape == 0:
            sum += llr[0]
        elif shape == 1:
            sum += llr[1]
        elif shape == 2:
            sum += llr[2]
        elif shape == 3:
            sum += llr[3]
        else:
            sum += llr[4]   
    return sum


def process_4shapes(array_of_arrays, llr):
    
    # INPUT: shape combinations (shape_comb), array of llr for each of the 4 shapes
    # OUTPUT: predicted outcome (R) based on the specified llr, choice probabilities for state 1 and 2
    
    choice_prob_A_arr = []
    choice_prob_B_arr = []
    pred_arr = []

    for arr in array_of_arrays:
        llr_sum = encode_4shapes(arr, llr)
                
        if llr_sum > 0:
            pred = 1
        elif llr_sum < 0:
            pred = 2
        else:
            pred = random.choice([1, 2])

        post_1 = (10 ** llr_sum) / (1 + (10 ** llr_sum))
        post_2 = 1 - post_1
        
        choice_prob_A_arr.append(post_1)
        choice_prob_B_arr.append(post_2)
        pred_arr.append(pred)

    return np.array(pred_arr), np.array(choice_prob_A_arr), np.array(choice_prob_B_arr)


def process_5shapes(array_of_arrays, llr):
    
    # INPUT: shape combinations (shape_comb), array of llr for each of the 4 shapes
    # OUTPUT: predicted outcome (R) based on the specified llr, choice probabilities for state 1 and 2
    
    choice_prob_A_arr = []
    choice_prob_B_arr = []
    pred_arr = []

    for arr in array_of_arrays:
        llr_sum = encode_5shapes(arr, llr)
                
        if llr_sum > 0:
            pred = 1
        elif llr_sum < 0:
            pred = 2
        else:
            pred = random.choice([1, 2])

        post_1 = (10 ** llr_sum) / (1 + (10 ** llr_sum))
        post_2 = 1 - post_1
        
        choice_prob_A_arr.append(post_1)
        choice_prob_B_arr.append(post_2)
        pred_arr.append(pred)

    return np.array(pred_arr), np.array(choice_prob_A_arr), np.array(choice_prob_B_arr)

def encode_strategy_4shapes(array_of_arrays, mapped_arr):
    output_arr = []
    for arr in array_of_arrays:     
        output_arr.append(encode_4shapes(arr, mapped_arr))
    return np.array(output_arr)

def encode_strategy_5shapes(array_of_arrays, mapped_arr):
    output_arr = []
    for arr in array_of_arrays:     
        output_arr.append(encode_5shapes(arr, mapped_arr))
    return np.array(output_arr)

def process_shapes_sudden_death_4shapes(array_of_arrays, optimal_llr):
    choice_prob_A_arr = []
    choice_prob_B_arr = []
    pred_arr = []

    for arr in array_of_arrays:
        sum = 0
        # if there are any strong shapes, just encode the strong shapes 
        if np.any((arr == 0) | (arr == 3)):
            llr_sum = encode_4shapes(arr, [optimal_llr[0], 0, 0, optimal_llr[3]])
        # otherwise if there are no weak shapes, just encode the weak shapes
        else: 
            llr_sum = encode_4shapes(arr, optimal_llr)      
            
        if llr_sum > 0:
            pred = 1
        elif llr_sum < 0:
            pred = 2
        else:
            pred = random.choice([1, 2])

        post_1 = (10 ** llr_sum) / (1 + (10 ** llr_sum))
        post_2 = 1 - post_1
        
        choice_prob_A_arr.append(post_1)
        choice_prob_B_arr.append(post_2)
        pred_arr.append(pred)
    
    return np.array(pred_arr), np.array(choice_prob_A_arr), np.array(choice_prob_B_arr)   

def process_shapes_sudden_death_5shapes(array_of_arrays, optimal_llr):
    choice_prob_A_arr = []
    choice_prob_B_arr = []
    pred_arr = []

    for arr in array_of_arrays:
        sum = 0
        # if there are any strong shapes, just encode the strong shapes 
        if np.any((arr == 0) | (arr == 4)):
            llr_sum = encode_5shapes(arr, [optimal_llr[0], 0, 0, 0, optimal_llr[4]])
        # otherwise if there are no weak shapes, just encode the weak shapes
        else: 
            llr_sum = encode_5shapes(arr, optimal_llr)      
            
        if llr_sum > 0:
            pred = 1
        elif llr_sum < 0:
            pred = 2
        else:
            pred = random.choice([1, 2])

        post_1 = (10 ** llr_sum) / (1 + (10 ** llr_sum))
        post_2 = 1 - post_1
        
        choice_prob_A_arr.append(post_1)
        choice_prob_B_arr.append(post_2)
        pred_arr.append(pred)
    
    return np.array(pred_arr), np.array(choice_prob_A_arr), np.array(choice_prob_B_arr)   

def encode_sudden_death_4shapes(array_of_arrays):
    output_arr = []
    for arr in array_of_arrays:
        sum = 0
        # if there are any strong shapes, just encode the strong shapes 
        if np.any((arr == 0) | (arr == 3)):
            output_arr.append(encode_4shapes(arr, [1, 0, 0, 10]))
        # otherwise if there are no weak shapes, just encode the weak shapes
        else: 
            output_arr.append(encode_4shapes(arr, [0, 100, 1000, 0]))      
    return np.array(output_arr)      


def encode_sudden_death_5shapes(array_of_arrays):
    output_arr = []
    for arr in array_of_arrays:
        sum = 0
        # if there are any strong shapes, just encode the strong shapes 
        if np.any((arr == 0) | (arr == 4)):
            output_arr.append(encode_5shapes(arr, [1, 0, 0, 0, 10]))
        # otherwise if there are no weak shapes, just encode the weak shapes
        else: 
            output_arr.append(encode_5shapes(arr, [0, 100, 0, 1000, 0]))
    return np.array(output_arr)       
 

def softmax(beta, prob_dist1, prob_dist2):
    
    # INPUT: beta, posterior probabilities for state 1, state 2
    # OUTPUT: choice probability for state 1
    
    exp1 = np.exp(beta * prob_dist1)
    exp2 = np.exp(beta * prob_dist2)
    return exp1 / (exp1 + exp2)


def choice_sim(beta, prob_dist1, prob_dist2):
    
    # INPUT: beta, choice probabilities for state 1, choice probabilities for state 2
    # OUTPUT: simulated predicted outcome (R) associated with a given beta 
    
    prob_choices = softmax(beta, prob_dist1, prob_dist2)
    rand = rng.random(prob_dist1.shape[0])
    choices = rand >= prob_choices
    return choices.astype(int) + 1


def mutual_inf_nsb(x,y,ks):
  ar = np.column_stack((x,y))
  mi = ndd.mutual_information(ar,ks)
  return np.log2(np.e)*mi 



# when generating a finite # of trials that match the long run distribution, due to rounding we are
# sometimes are a few trials off; this function helps systematically impute/remove trials
# based on the probability of their occurrences 
 
def adjust_occurrences(occ_rounded, occ, n):
    # INPUTS: # occurrences (out of 150) for each shape combination, rounded and unrounded
    # OUTPUTS: adjusted # of occurrences for each shape combination to add to 150 in total 
    
    sum_occ = occ_rounded.sum()
    
    # if sum of rounded trials is less than 150, out of the shape combinations that have 0 occurrences
    # we add a trial for the combination with the highest probability until we get to 150
    if sum_occ < n:
        while occ_rounded.sum() < n:
            zero_indices = np.where(occ_rounded == 0)[0]
            if len(zero_indices) > 0:
                max_index = zero_indices[np.argmax(occ[zero_indices])]
                occ_rounded[max_index] = 1
                
    # if sum of rounded trials is greater than 150, out of the shape combinations that have at least 1
    # occurrence, we subtract a trial for the combination with the lowest probability until we get to 150
    elif sum_occ > n:
        while occ_rounded.sum() > n:
            one_indices = np.where(occ_rounded >= 1)[0]
            if len(one_indices) > 0:
                max_index = one_indices[np.argmax(occ[one_indices])]
                occ_rounded[max_index] -= 1
                
    return occ_rounded


def get_trials_4s4(pdist1, pdist2, n):
    # INPUT: posterior probabilities of shapes given state 1, state 2
    # OUTPUT: 150 trials of shape combinations for state 1, state 2 
    
    # first create dictionaries for state 1 and state 2, where key is a possible unique shape combination
    # and value is its probability of occurring in the long run
    dict_A = {}
    dict_B = {}
    for i in range(4):
        for j in range(4):
            for k in range(4):
                for z in range(4):
                    concat_arr = [i, j, k, z]
                    prob_product_A = pdist1[i] * pdist1[j] * pdist1[k] * pdist1[z]
                    prob_product_B = pdist2[i] * pdist2[j] * pdist2[k] * pdist2[z]
                    
                    sorted_arr = sorted(concat_arr)
                    string = ''.join(str(x) for x in sorted_arr)
                    
                    if string not in dict_A:
                        dict_A[string] = prob_product_A
                    else: 
                        dict_A[string] += prob_product_A
                        
                    if string not in dict_B:
                        dict_B[string] = prob_product_B
                    else: 
                        dict_B[string] += prob_product_B
    
    keys = np.array(list(dict_A.keys()))
    
    dist_A_prob = np.array(list(dict_A.values()))
    dist_B_prob = np.array(list(dict_B.values()))

    # find how many trials of each unique shape combination would show up in 150 trials for state 1
    # and 150 trials for state 2, for a total of 300 trials matched as close as possible to long run
    dist_A_occ = dist_A_prob * n
    dist_B_occ = dist_B_prob * n
    
    dist_A_occ_rounded = np.round(dist_A_occ).astype(int)
    dist_B_occ_rounded = np.round(dist_B_occ).astype(int)
    
    dist_A_occ_rounded = adjust_occurrences(dist_A_occ_rounded, dist_A_occ, n)
    dist_B_occ_rounded = adjust_occurrences(dist_B_occ_rounded, dist_B_occ, n)
  
    # create trials for state 1, followed by state 2 
    shape_comb_A = np.concatenate([np.tile(key_to_array(key), (count, 1)) for key, count in zip(keys, dist_A_occ_rounded)])
    shape_comb_B = np.concatenate([np.tile(key_to_array(key), (count, 1)) for key, count in zip(keys, dist_B_occ_rounded)])

    return np.vstack((shape_comb_A, shape_comb_B))


def get_trials_4s5(pdist1, pdist2, n):
    # INPUT: posterior probabilities of shapes given state 1, state 2
    # OUTPUT: 150 trials of shape combinations for state 1, state 2 
    
    # first create dictionaries for state 1 and state 2, where key is a possible unique shape combination
    # and value is its probability of occurring in the long run
    dict_A = {}
    dict_B = {}
    for i in range(4):
        for j in range(4):
            for k in range(4):
                for z in range(4):
                    for t in range(4):
                        concat_arr = [i, j, k, z, t]
                        prob_product_A = pdist1[i] * pdist1[j] * pdist1[k] * pdist1[z] * pdist1[t]
                        prob_product_B = pdist2[i] * pdist2[j] * pdist2[k] * pdist2[z] * pdist2[t]
                        
                        sorted_arr = sorted(concat_arr)
                        string = ''.join(str(x) for x in sorted_arr)
                        
                        if string not in dict_A:
                            dict_A[string] = prob_product_A
                        else: 
                            dict_A[string] += prob_product_A
                            
                        if string not in dict_B:
                            dict_B[string] = prob_product_B
                        else: 
                            dict_B[string] += prob_product_B
    
    keys = np.array(list(dict_A.keys()))
    
    dist_A_prob = np.array(list(dict_A.values()))
    dist_B_prob = np.array(list(dict_B.values()))

    # find how many trials of each unique shape combination would show up in 150 trials for state 1
    # and 150 trials for state 2, for a total of 300 trials matched as close as possible to long run
    dist_A_occ = dist_A_prob * n
    dist_B_occ = dist_B_prob * n
    
    dist_A_occ_rounded = np.round(dist_A_occ).astype(int)
    dist_B_occ_rounded = np.round(dist_B_occ).astype(int)
    
    dist_A_occ_rounded = adjust_occurrences(dist_A_occ_rounded, dist_A_occ, n)
    dist_B_occ_rounded = adjust_occurrences(dist_B_occ_rounded, dist_B_occ, n)
  
    # create trials for state 1, followed by state 2 
    shape_comb_A = np.concatenate([np.tile(key_to_array(key), (count, 1)) for key, count in zip(keys, dist_A_occ_rounded)])
    shape_comb_B = np.concatenate([np.tile(key_to_array(key), (count, 1)) for key, count in zip(keys, dist_B_occ_rounded)])

    return np.vstack((shape_comb_A, shape_comb_B))



def get_trials_5s4(pdist1, pdist2, n):
    # INPUT: posterior probabilities of shapes given state 1, state 2
    # OUTPUT: 150 trials of shape combinations for state 1, state 2 
    
    # first create dictionaries for state 1 and state 2, where key is a possible unique shape combination
    # and value is its probability of occurring in the long run
    dict_A = {}
    dict_B = {}
    for i in range(5):
        for j in range(5):
            for k in range(5):
                for z in range(5):
                    concat_arr = [i, j, k, z]
                    prob_product_A = pdist1[i] * pdist1[j] * pdist1[k] * pdist1[z]
                    prob_product_B = pdist2[i] * pdist2[j] * pdist2[k] * pdist2[z]
                    
                    sorted_arr = sorted(concat_arr)
                    string = ''.join(str(x) for x in sorted_arr)
                    
                    if string not in dict_A:
                        dict_A[string] = prob_product_A
                    else: 
                        dict_A[string] += prob_product_A
                        
                    if string not in dict_B:
                        dict_B[string] = prob_product_B
                    else: 
                        dict_B[string] += prob_product_B
    
    keys = np.array(list(dict_A.keys()))
    
    dist_A_prob = np.array(list(dict_A.values()))
    dist_B_prob = np.array(list(dict_B.values()))

    # find how many trials of each unique shape combination would show up in 150 trials for state 1
    # and 150 trials for state 2, for a total of 300 trials matched as close as possible to long run
    dist_A_occ = dist_A_prob * n
    dist_B_occ = dist_B_prob * n
    
    dist_A_occ_rounded = np.round(dist_A_occ).astype(int)
    dist_B_occ_rounded = np.round(dist_B_occ).astype(int)
    
    dist_A_occ_rounded = adjust_occurrences(dist_A_occ_rounded, dist_A_occ, n)
    dist_B_occ_rounded = adjust_occurrences(dist_B_occ_rounded, dist_B_occ, n)
  
    # create trials for state 1, followed by state 2 
    shape_comb_A = np.concatenate([np.tile(key_to_array(key), (count, 1)) for key, count in zip(keys, dist_A_occ_rounded)])
    shape_comb_B = np.concatenate([np.tile(key_to_array(key), (count, 1)) for key, count in zip(keys, dist_B_occ_rounded)])

    return np.vstack((shape_comb_A, shape_comb_B))

def get_trials_5s5(pdist1, pdist2, n):
    # INPUT: posterior probabilities of shapes given state 1, state 2
    # OUTPUT: 150 trials of shape combinations for state 1, state 2 
    
    # first create dictionaries for state 1 and state 2, where key is a possible unique shape combination
    # and value is its probability of occurring in the long run
    dict_A = {}
    dict_B = {}
    for i in range(5):
        for j in range(5):
            for k in range(5):
                for z in range(5):
                    for t in range(5):
                        concat_arr = [i, j, k, z, t]
                        prob_product_A = pdist1[i] * pdist1[j] * pdist1[k] * pdist1[z] * pdist1[t]
                        prob_product_B = pdist2[i] * pdist2[j] * pdist2[k] * pdist2[z] * pdist2[t]
                        
                        sorted_arr = sorted(concat_arr)
                        string = ''.join(str(x) for x in sorted_arr)
                        
                        if string not in dict_A:
                            dict_A[string] = prob_product_A
                        else: 
                            dict_A[string] += prob_product_A
                            
                        if string not in dict_B:
                            dict_B[string] = prob_product_B
                        else: 
                            dict_B[string] += prob_product_B
    
    keys = np.array(list(dict_A.keys()))
    
    dist_A_prob = np.array(list(dict_A.values()))
    dist_B_prob = np.array(list(dict_B.values()))

    # find how many trials of each unique shape combination would show up in 150 trials for state 1
    # and 150 trials for state 2, for a total of 300 trials matched as close as possible to long run
    dist_A_occ = dist_A_prob * n
    dist_B_occ = dist_B_prob * n
    
    dist_A_occ_rounded = np.round(dist_A_occ).astype(int)
    dist_B_occ_rounded = np.round(dist_B_occ).astype(int)
    
    dist_A_occ_rounded = adjust_occurrences(dist_A_occ_rounded, dist_A_occ, n)
    dist_B_occ_rounded = adjust_occurrences(dist_B_occ_rounded, dist_B_occ, n)
  
    # create trials for state 1, followed by state 2 
    shape_comb_A = np.concatenate([np.tile(key_to_array(key), (count, 1)) for key, count in zip(keys, dist_A_occ_rounded)])
    shape_comb_B = np.concatenate([np.tile(key_to_array(key), (count, 1)) for key, count in zip(keys, dist_B_occ_rounded)])

    return np.vstack((shape_comb_A, shape_comb_B))

def gen_N_trials_count(llr,pdist1,pdist2,num_shapes,num_trials):

    shape_inds = range(len(llr))
    sum_LLRs = []
    trials = []

    for ii in range(int(num_trials/2)):
        rng = np.random.default_rng()
        trial_shapes = rng.choice(shape_inds,num_shapes,p=pdist1,shuffle=False)
        trials.append(trial_shapes)
        # print(type(trial_shapes))
        sum_LLR = np.round(np.sum(llr[trial_shapes]),decimals=1)
        sum_LLRs.append(sum_LLR)

    for ii in range(int(num_trials/2)):
        rng = np.random.default_rng()
        trial_shapes = rng.choice(shape_inds,num_shapes,p=pdist2,shuffle=False)
        trials.append(trial_shapes)
        sum_LLR = np.round(np.sum(llr[trial_shapes]),decimals=1)
        sum_LLRs.append(sum_LLR)

    return np.array(trials), np.array(sum_LLRs)

def gen_N_trials(llr,pdist1,pdist2,num_trials,num_shapes):
    rng = np.random.default_rng()
    shape_inds = range(len(llr))
    trial_arrays = []
    
    # state 1, so half of the number of trials
    for ii in range(int(num_trials/2)):
        trial_shapes = rng.choice(shape_inds,num_shapes,p=pdist1,shuffle=False)
        trial_arrays.append(trial_shapes)

    # state 2
    for ii in range(int(num_trials/2)):
        trial_shapes = rng.choice(shape_inds,num_shapes,p=pdist2,shuffle=False)
        trial_arrays.append(trial_shapes)
        
    return trial_arrays

def sim_sum_LLRs(llr,pdist1,pdist2,num_shapes,num_trials):
    # INPUT
    # llr: list of log-likelihood ratio values, usually should go from smallest to largest. Should include 0 shape if applicable
    # pdist1: probability distirbution of shapes in state 1
    # pdist2: probability distribution of shapes in state 2
    # num_shapes: number of shapes in each trial (we have only been doing 4 so far, but we could look at this too)
    # num_trials: number of trials to simulate to get distribution of cumulative LLRs
    #
    # OUTPUT
    # sumLLR_values: unique values of cumulative LLR that occur
    # sumLLR_counts: counts of each value

    sumLLR_values = []
    sumLLR_counts = []

    sumLLR_dict = {}

    shape_inds = range(len(llr))

    # state 1, so half of the number of trials
    for ii in range(int(num_trials/2)):
        rng = np.random.default_rng()
        trial_shapes = rng.choice(shape_inds,num_shapes,p=pdist1,shuffle=False)
        # print(type(trial_shapes))
        sum_LLR = np.round(np.sum(llr[trial_shapes]),decimals=2)
        if sum_LLR == 0:
            sum_LLR = 0.0
        if str(sum_LLR) not in sumLLR_dict.keys():
            sumLLR_dict[str(sum_LLR)] = 1
        else:
            sumLLR_dict[str(sum_LLR)] += 1

    # state 2
    for ii in range(int(num_trials/2)):
        rng = np.random.default_rng()
        trial_shapes = rng.choice(shape_inds,num_shapes,p=pdist2,shuffle=False)
        sum_LLR = np.round(np.sum(llr[trial_shapes]),decimals=2)
        if sum_LLR == 0:
            sum_LLR = 0.0
        if str(sum_LLR) not in sumLLR_dict.keys():
            sumLLR_dict[str(sum_LLR)] = 1
        else:
            sumLLR_dict[str(sum_LLR)] += 1

    # return sumLLR_dict
    values = np.array([key for key in sumLLR_dict.keys()],dtype=float)
    counts = np.array([value for value in sumLLR_dict.values()],dtype=int)
    
    sort_inds = np.argsort(values)

    sumLLR_values = values[sort_inds]
    sumLLR_counts = counts[sort_inds]

    return sumLLR_values, sumLLR_counts



def acc_to_Iy(acc):
    return 1 + acc*np.log2(acc) + (1-acc)*np.log2(1-acc)

def Iy_to_acc(Iy):
    # converts a value of I(R;Y) (along the bound) to its corresponding accuracy
    # returns the accuracy
    def loss(acc,Iy):
        Ihat = acc_to_Iy(acc)
        return (Iy - Ihat)**2
    
    res = minimize_scalar(loss,bounds=(0.5,1),method='bounded',args=(Iy))
    return res.x

def Iy_to_alpha(Iy):
    # converts a value of I(R;Y) (along the bound) to its corresponding alpha*
    # alpha* = log2(accuracy / (1-accuracy))        (for the case with two latent states and symmetric generative conditions)
    acc = Iy_to_acc(Iy)
    return np.log2(acc/(1-acc))

def get_betastar(Ix,Ix_bound,Iy_bound,beta_bound):
    # finds beta*, the inverse temperature in the softmax, that corresponds to 
    # an input value of I(X;R) along the bound
    beta = np.interp(Ix, Ix_bound, beta_bound)
    Iy = np.interp(Ix, Ix_bound, Iy_bound)
    alphastar = Iy_to_alpha(Iy)
    betastar = beta* alphastar
    return betastar

def find_area(x_arr, y_arr):
    area = 0.0
    for i in range(len(x_arr) - 1):
        area += 0.5 * (x_arr[i+1] - x_arr[i]) * (y_arr[i] + y_arr[i+1])
    return area


Y = np.array([1] * 150 + [2] * 150)

def calc_prop_4shape(shape_comb):
    
    X_1 = encode_strategy_4shapes(shape_comb, [1, 10, 100, 1000])
    I_x_1,I_y_1,H_m_1,β_1 = InformationBottleneck(X_1,Y,minsize=True,processes=8,maxbeta=200,numbeta=2000).get_bottleneck()
    
    X_2 = encode_strategy_4shapes(shape_comb, [1, 1, 10, 10])
    I_x_2,I_y_2,H_m_2,β_2 = InformationBottleneck(X_2,Y,minsize=True,processes=8,maxbeta=200,numbeta=2000).get_bottleneck()
    
    X_3 = encode_sudden_death_4shapes(shape_comb)
    I_x_3,I_y_3,H_m_3,β_3 = InformationBottleneck(X_3,Y,minsize=True,processes=8,maxbeta=200,numbeta=2000).get_bottleneck()
    
    threshold = min(np.max(I_x_1), np.max(I_x_2), np.max(I_x_3))
    
    mask_1 = I_x_1 < threshold
    I_x_1 = I_x_1[mask_1]
    I_y_1 = I_y_1[mask_1]
    
    mask_2 = I_x_2 < threshold
    I_x_2 = I_x_2[mask_2]
    I_y_2 = I_y_2[mask_2]   
    
    mask_3 = I_x_3 < threshold
    I_x_3 = I_x_3[mask_3]
    I_y_3 = I_y_3[mask_3]   
    
    area_optimal = find_area(I_x_1, I_y_1)
    area_equal_weights = find_area(I_x_2, I_y_2)
    area_sudden_death = find_area(I_x_3, I_y_3)
    
    ratio_1 = area_equal_weights / area_optimal
    ratio_2 = area_sudden_death / area_optimal
    
    return max(ratio_1, ratio_2), threshold



# find the the proportion of area under the IB bound computed using the encoding of a heuristic to the area under IB bound
# computed using the optimal encoding, return max of the two proportions using the equal weights and the sudden death heuristics
def calc_prop_5shape(shape_comb):
    
    X_1 = encode_strategy_5shapes(shape_comb, [1, 10, 0, 100, 1000])
    I_x_1,I_y_1,H_m_1,β_1 = InformationBottleneck(X_1,Y,minsize=True,processes=8,maxbeta=200,numbeta=2000).get_bottleneck()
    
    X_2 = encode_strategy_5shapes(shape_comb, [1, 1, 0, 10, 10])
    I_x_2,I_y_2,H_m_2,β_2 = InformationBottleneck(X_2,Y,minsize=True,processes=8,maxbeta=200,numbeta=2000).get_bottleneck()
    
    X_3 = encode_sudden_death_5shapes(shape_comb)
    I_x_3,I_y_3,H_m_3,β_3 = InformationBottleneck(X_3,Y,minsize=True,processes=8,maxbeta=200,numbeta=2000).get_bottleneck()
    
    threshold = min(np.max(I_x_1), np.max(I_x_2), np.max(I_x_3))
    
    mask_1 = I_x_1 < threshold
    I_x_1 = I_x_1[mask_1]
    I_y_1 = I_y_1[mask_1]
    
    mask_2 = I_x_2 < threshold
    I_x_2 = I_x_2[mask_2]
    I_y_2 = I_y_2[mask_2]   
    
    mask_3 = I_x_3 < threshold
    I_x_3 = I_x_3[mask_3]
    I_y_3 = I_y_3[mask_3]   
    
    area_optimal = find_area(I_x_1, I_y_1)
    area_equal_weights = find_area(I_x_2, I_y_2)
    area_sudden_death = find_area(I_x_3, I_y_3)
    
    ratio_1 = area_equal_weights / area_optimal
    ratio_2 = area_sudden_death / area_optimal
    
    return max(ratio_1, ratio_2), threshold

R_num = 2 
Y_num = 2 
num_sim = 100

def dist_to_heuristic_4shapes(shape_comb, X_num, I_x, mapping_1, mapping_2, llr_1, llr_2):
    
    X_1 = encode_strategy_4shapes(shape_comb, mapping_1)
    I_x_1,I_y_1,H_m_1,β_1 = InformationBottleneck(X_1,Y,minsize=True,processes=8,maxbeta=200,numbeta=2000).get_bottleneck()
    
    X_2 = encode_strategy_4shapes(shape_comb, mapping_2)
    I_x_2,I_y_2,H_m_2,β_2 = InformationBottleneck(X_2,Y,minsize=True,processes=8,maxbeta=200,numbeta=2000).get_bottleneck()

    betastar_1 = get_betastar(I_x,I_x_1,I_y_1,β_1)
    betastar_2 = get_betastar(I_x,I_x_2,I_y_2,β_2) 
    
    _, post_A_1, post_B_1 = process_4shapes(shape_comb, llr_1)
    _, post_A_2, post_B_2 = process_4shapes(shape_comb, llr_2)
    
    x_1_vals = []
    y_1_vals = []
    x_2_vals = []
    y_2_vals = []
    
    for _ in range(num_sim):
        R_1 = choice_sim(betastar_1, post_A_1, post_B_1)
        x_1 = mutual_inf_nsb(X_1, R_1, [X_num, R_num])
        y_1 = mutual_inf_nsb(R_1, Y, [R_num, Y_num])
        x_1_vals.append(x_1)
        y_1_vals.append(y_1)
        
        R_2 = choice_sim(betastar_2, post_A_2, post_B_2)
        x_2 = mutual_inf_nsb(X_1, R_2, [X_num, R_num])
        y_2 = mutual_inf_nsb(R_2, Y, [R_num, Y_num])
        x_2_vals.append(x_2)
        y_2_vals.append(y_2)
    
    center_A = np.array([np.mean(x_1_vals), np.mean(y_1_vals)])
    center_B = np.array([np.mean(x_2_vals), np.mean(y_2_vals)])

    var_A_x = np.var(x_1_vals, ddof=1) 
    var_A_y = np.var(y_1_vals, ddof=1)
    var_B_x = np.var(x_2_vals, ddof=1)
    var_B_y = np.var(y_2_vals, ddof=1)
    
    shared_var = (var_A_x + var_A_y + var_B_x + var_B_y) / 4
    shared_std = np.sqrt(shared_var)
    
    distance = np.linalg.norm(center_A - center_B)
    stand_score = distance / shared_std
    
    return stand_score


def dist_to_heuristic_5shapes(shape_comb, X_num, I_x, mapping_1, mapping_2, llr_1, llr_2):
    
    X_1 = encode_strategy_5shapes(shape_comb, mapping_1)
    I_x_1,I_y_1,H_m_1,β_1 = InformationBottleneck(X_1,Y,minsize=True,processes=8,maxbeta=200,numbeta=2000).get_bottleneck()
    
    X_2 = encode_strategy_5shapes(shape_comb, mapping_2)
    I_x_2,I_y_2,H_m_2,β_2 = InformationBottleneck(X_2,Y,minsize=True,processes=8,maxbeta=200,numbeta=2000).get_bottleneck()

    betastar_1 = get_betastar(I_x,I_x_1,I_y_1,β_1)
    betastar_2 = get_betastar(I_x,I_x_2,I_y_2,β_2) 
    
    _, post_A_1, post_B_1 = process_5shapes(shape_comb, llr_1)
    _, post_A_2, post_B_2 = process_5shapes(shape_comb, llr_2)
    
    x_1_vals = []
    y_1_vals = []
    x_2_vals = []
    y_2_vals = []
    
    for _ in range(num_sim):
        R_1 = choice_sim(betastar_1, post_A_1, post_B_1)
        x_1 = mutual_inf_nsb(X_1, R_1, [X_num, R_num])
        y_1 = mutual_inf_nsb(R_1, Y, [R_num, Y_num])
        x_1_vals.append(x_1)
        y_1_vals.append(y_1)
        
        R_2 = choice_sim(betastar_2, post_A_2, post_B_2)
        x_2 = mutual_inf_nsb(X_1, R_2, [X_num, R_num])
        y_2 = mutual_inf_nsb(R_2, Y, [R_num, Y_num])
        x_2_vals.append(x_2)
        y_2_vals.append(y_2)
    
    center_A = np.array([np.mean(x_1_vals), np.mean(y_1_vals)])
    center_B = np.array([np.mean(x_2_vals), np.mean(y_2_vals)])

    var_A_x = np.var(x_1_vals, ddof=1) 
    var_A_y = np.var(y_1_vals, ddof=1)
    var_B_x = np.var(x_2_vals, ddof=1)
    var_B_y = np.var(y_2_vals, ddof=1)
    
    shared_var = (var_A_x + var_A_y + var_B_x + var_B_y) / 4
    shared_std = np.sqrt(shared_var)
    
    distance = np.linalg.norm(center_A - center_B)
    stand_score = distance / shared_std
    
    return stand_score

def dist_to_sudden_death_4shapes(shape_comb, X_num, I_x, mapping_1, llr_1):
    
    X_1 = encode_strategy_4shapes(shape_comb, mapping_1)
    I_x_1,I_y_1,H_m_1,β_1 = InformationBottleneck(X_1,Y,minsize=True,processes=8,maxbeta=200,numbeta=2000).get_bottleneck()
    
    X_2 = encode_sudden_death_4shapes(shape_comb)
    I_x_2,I_y_2,H_m_2,β_2 = InformationBottleneck(X_2,Y,minsize=True,processes=8,maxbeta=200,numbeta=2000).get_bottleneck()

    betastar_1 = get_betastar(I_x,I_x_1,I_y_1,β_1)
    betastar_2 = get_betastar(I_x,I_x_2,I_y_2,β_2)
    
    _, post_A_1, post_B_1 = process_4shapes(shape_comb, llr_1)
    _, post_A_2, post_B_2 = process_shapes_sudden_death_4shapes(shape_comb, llr_1)
    
    x_1_vals = []
    y_1_vals = []
    x_2_vals = []
    y_2_vals = []
    
    for _ in range(num_sim):
        R_1 = choice_sim(betastar_1, post_A_1, post_B_1)
        x_1 = mutual_inf_nsb(X_1, R_1, [X_num, R_num])
        y_1 = mutual_inf_nsb(R_1, Y, [R_num, Y_num])
        x_1_vals.append(x_1)
        y_1_vals.append(y_1)
        
        R_2 = choice_sim(betastar_2, post_A_2, post_B_2)
        x_2 = mutual_inf_nsb(X_1, R_2, [X_num, R_num])
        y_2 = mutual_inf_nsb(R_2, Y, [R_num, Y_num])
        x_2_vals.append(x_2)
        y_2_vals.append(y_2)
    
    center_A = np.array([np.mean(x_1_vals), np.mean(y_1_vals)])
    center_B = np.array([np.mean(x_2_vals), np.mean(y_2_vals)])
    
    var_A_x = np.var(x_1_vals, ddof=1) 
    var_A_y = np.var(y_1_vals, ddof=1)
    var_B_x = np.var(x_2_vals, ddof=1)
    var_B_y = np.var(y_2_vals, ddof=1)
    
    shared_var = (var_A_x + var_A_y + var_B_x + var_B_y) / 4
    shared_std = np.sqrt(shared_var)
    
    distance = np.linalg.norm(center_A - center_B)
    stand_score = distance / shared_std
    
    return stand_score
    
def dist_to_sudden_death_5shapes(shape_comb, X_num, I_x, mapping_1, llr_1):
    
    X_1 = encode_strategy_5shapes(shape_comb, mapping_1)
    I_x_1,I_y_1,H_m_1,β_1 = InformationBottleneck(X_1,Y,minsize=True,processes=8,maxbeta=200,numbeta=2000).get_bottleneck()
    
    X_2 = encode_sudden_death_5shapes(shape_comb)
    I_x_2,I_y_2,H_m_2,β_2 = InformationBottleneck(X_2,Y,minsize=True,processes=8,maxbeta=200,numbeta=2000).get_bottleneck()

    betastar_1 = get_betastar(I_x,I_x_1,I_y_1,β_1)
    betastar_2 = get_betastar(I_x,I_x_2,I_y_2,β_2)
    
    _, post_A_1, post_B_1 = process_5shapes(shape_comb, llr_1)
    _, post_A_2, post_B_2 = process_shapes_sudden_death_5shapes(shape_comb, llr_1)
    
    x_1_vals = []
    y_1_vals = []
    x_2_vals = []
    y_2_vals = []
    
    for _ in range(num_sim):
        R_1 = choice_sim(betastar_1, post_A_1, post_B_1)
        x_1 = mutual_inf_nsb(X_1, R_1, [X_num, R_num])
        y_1 = mutual_inf_nsb(R_1, Y, [R_num, Y_num])
        x_1_vals.append(x_1)
        y_1_vals.append(y_1)
        
        R_2 = choice_sim(betastar_2, post_A_2, post_B_2)
        x_2 = mutual_inf_nsb(X_1, R_2, [X_num, R_num])
        y_2 = mutual_inf_nsb(R_2, Y, [R_num, Y_num])
        x_2_vals.append(x_2)
        y_2_vals.append(y_2)
    
    center_A = np.array([np.mean(x_1_vals), np.mean(y_1_vals)])
    center_B = np.array([np.mean(x_2_vals), np.mean(y_2_vals)])
    
    var_A_x = np.var(x_1_vals, ddof=1) 
    var_A_y = np.var(y_1_vals, ddof=1)
    var_B_x = np.var(x_2_vals, ddof=1)
    var_B_y = np.var(y_2_vals, ddof=1)
    
    shared_var = (var_A_x + var_A_y + var_B_x + var_B_y) / 4
    shared_std = np.sqrt(shared_var)
    
    distance = np.linalg.norm(center_A - center_B)
    stand_score = distance / shared_std
    
    return stand_score

def shape_to_index(shape):
    return int(shape.split('_')[1]) - 1


def intersect_bool(ifut_low, ifut_high, ipast_og, I_x, I_y):
    y = np.interp(ipast_og, I_x, I_y) 
    return ifut_low <= y <= ifut_high


def calculate_dist(y, x):
    theta = math.degrees(math.atan2(y, x))
    relative_angle = theta - 45
    return math.cos(math.radians(relative_angle))