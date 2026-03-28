#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
This experiment was created using PsychoPy3 Experiment Builder (v2025.2.4),
    on March 09, 2026, at 04:27
If you publish work using this script the most relevant publication is:

    Peirce J, Gray JR, Simpson S, MacAskill M, Höchenberger R, Sogo H, Kastman E, Lindeløv JK. (2019) 
        PsychoPy2: Experiments in behavior made easy Behav Res 51: 195. 
        https://doi.org/10.3758/s13428-018-01193-y

"""

# --- Import packages ---
from psychopy import locale_setup
from psychopy import prefs
from psychopy import plugins
plugins.activatePlugins()
from psychopy import sound, gui, visual, core, data, event, logging, clock, colors, layout, hardware
from psychopy.tools import environmenttools
from psychopy.constants import (
    NOT_STARTED, STARTED, PLAYING, PAUSED, STOPPED, STOPPING, FINISHED, PRESSED, 
    RELEASED, FOREVER, priority
)

import numpy as np  # whole numpy lib is available, prepend 'np.'
from numpy import (sin, cos, tan, log, log10, pi, average,
                   sqrt, std, deg2rad, rad2deg, linspace, asarray)
from numpy.random import random, randint, normal, shuffle, choice as randchoice
import os  # handy system and path functions
import sys  # to get file system encoding

import psychopy.iohub as io
from psychopy.hardware import keyboard

# Run 'Before Experiment' code from code_10
risk_choices = []
risk_certain = []
risk_gamble = []
risk_certain_left = []
risk_opac = 0
x_pos_risk_response = 0
# Run 'Before Experiment' code from assignment
shapes = ["triangle", "circle", "pentagon", "square"]
selected_shapes = []

while len(selected_shapes) < 4:
    random_index = int(random() * len(shapes))
    selected_shape = shapes[random_index]
    if selected_shape not in selected_shapes:
        selected_shapes.append(selected_shape)

shape_1, shape_2, shape_3, shape_4 = selected_shapes

shape_dict = {
"shape_1": shape_1,
"shape_2": shape_2,
"shape_3": shape_3,
"shape_4": shape_4
}

locations = ["left", "right"]
selected_locations = []

while len(selected_locations) < 2:
    random_index = int(random() * len(locations))
    selected_location = locations[random_index]
    if selected_location not in selected_locations:
        selected_locations.append(selected_location)

distr_1, distr_2 = selected_locations

location_dict = {
    1: distr_1,
    2: distr_2
}

colors = ["purple", "green"]
selected_colors = []

while len(selected_colors) < 2:
    random_index = int(random() * len(colors))
    selected_color = colors[random_index]
    if selected_color not in selected_colors:
        selected_colors.append(selected_color)

distr_1_color, distr_2_color = selected_colors

color_dict = {
    1: distr_1_color,
    2: distr_2_color
}
# Run 'Before Experiment' code from opac_assignment
opac_left = 0
opac_right = 0
# --- Setup global variables (available in all functions) ---
# create a device manager to handle hardware (keyboards, mice, mirophones, speakers, etc.)
deviceManager = hardware.DeviceManager()
# ensure that relative paths start from the same directory as this script
_thisDir = os.path.dirname(os.path.abspath(__file__))
# store info about the experiment session
psychopyVersion = '2025.2.4'
expName = 'test'  # from the Builder filename that created this script
expVersion = ''
# a list of functions to run when the experiment ends (starts off blank)
runAtExit = []
# information about this experiment
expInfo = {
    'participant': f"{randint(0, 999999):06.0f}",
    'session': '001',
    'date|hid': data.getDateStr(),
    'expName|hid': expName,
    'expVersion|hid': expVersion,
    'psychopyVersion|hid': psychopyVersion,
}

# --- Define some variables which will change depending on pilot mode ---
'''
To run in pilot mode, either use the run/pilot toggle in Builder, Coder and Runner, 
or run the experiment with `--pilot` as an argument. To change what pilot 
#mode does, check out the 'Pilot mode' tab in preferences.
'''
# work out from system args whether we are running in pilot mode
PILOTING = core.setPilotModeFromArgs()
# start off with values from experiment settings
_fullScr = True
_winSize = [1512, 982]
# if in pilot mode, apply overrides according to preferences
if PILOTING:
    # force windowed mode
    if prefs.piloting['forceWindowed']:
        _fullScr = False
        # set window size
        _winSize = prefs.piloting['forcedWindowSize']
    # replace default participant ID
    if prefs.piloting['replaceParticipantID']:
        expInfo['participant'] = 'pilot'

def showExpInfoDlg(expInfo):
    """
    Show participant info dialog.
    Parameters
    ==========
    expInfo : dict
        Information about this experiment.
    
    Returns
    ==========
    dict
        Information about this experiment.
    """
    # show participant info dialog
    dlg = gui.DlgFromDict(
        dictionary=expInfo, sortKeys=False, title=expName, alwaysOnTop=True
    )
    if dlg.OK == False:
        core.quit()  # user pressed cancel
    # return expInfo
    return expInfo


def setupData(expInfo, dataDir=None):
    """
    Make an ExperimentHandler to handle trials and saving.
    
    Parameters
    ==========
    expInfo : dict
        Information about this experiment, created by the `setupExpInfo` function.
    dataDir : Path, str or None
        Folder to save the data to, leave as None to create a folder in the current directory.    
    Returns
    ==========
    psychopy.data.ExperimentHandler
        Handler object for this experiment, contains the data to save and information about 
        where to save it to.
    """
    # remove dialog-specific syntax from expInfo
    for key, val in expInfo.copy().items():
        newKey, _ = data.utils.parsePipeSyntax(key)
        expInfo[newKey] = expInfo.pop(key)
    
    # data file name stem = absolute path + name; later add .psyexp, .csv, .log, etc
    if dataDir is None:
        dataDir = _thisDir
    filename = u'data/%s_%s_%s' % (expInfo['participant'], expName, expInfo['date'])
    # make sure filename is relative to dataDir
    if os.path.isabs(filename):
        dataDir = os.path.commonprefix([dataDir, filename])
        filename = os.path.relpath(filename, dataDir)
    
    # an ExperimentHandler isn't essential but helps with data saving
    thisExp = data.ExperimentHandler(
        name=expName, version=expVersion,
        extraInfo=expInfo, runtimeInfo=None,
        originPath='C:\\Users\\qiuta\\Documents\\Kable Lab\\ValueIB\\psychopy\\test_lastrun.py',
        savePickle=True, saveWideText=True,
        dataFileName=dataDir + os.sep + filename, sortColumns='time'
    )
    thisExp.setPriority('thisRow.t', priority.CRITICAL)
    thisExp.setPriority('expName', priority.LOW)
    # return experiment handler
    return thisExp


def setupLogging(filename):
    """
    Setup a log file and tell it what level to log at.
    
    Parameters
    ==========
    filename : str or pathlib.Path
        Filename to save log file and data files as, doesn't need an extension.
    
    Returns
    ==========
    psychopy.logging.LogFile
        Text stream to receive inputs from the logging system.
    """
    # set how much information should be printed to the console / app
    if PILOTING:
        logging.console.setLevel(
            prefs.piloting['pilotConsoleLoggingLevel']
        )
    else:
        logging.console.setLevel('warning')
    # save a log file for detail verbose info
    logFile = logging.LogFile(filename+'.log')
    if PILOTING:
        logFile.setLevel(
            prefs.piloting['pilotLoggingLevel']
        )
    else:
        logFile.setLevel(
            logging.getLevel('exp')
        )
    
    return logFile


def setupWindow(expInfo=None, win=None):
    """
    Setup the Window
    
    Parameters
    ==========
    expInfo : dict
        Information about this experiment, created by the `setupExpInfo` function.
    win : psychopy.visual.Window
        Window to setup - leave as None to create a new window.
    
    Returns
    ==========
    psychopy.visual.Window
        Window in which to run this experiment.
    """
    if PILOTING:
        logging.debug('Fullscreen settings ignored as running in pilot mode.')
    
    if win is None:
        # if not given a window to setup, make one
        win = visual.Window(
            size=_winSize, fullscr=_fullScr, screen=0,
            winType='pyglet', allowGUI=False, allowStencil=False,
            monitor='testMonitor', color=[0,0,0], colorSpace='rgb',
            backgroundImage='', backgroundFit='none',
            blendMode='avg', useFBO=True,
            units='height',
            checkTiming=False  # we're going to do this ourselves in a moment
        )
    else:
        # if we have a window, just set the attributes which are safe to set
        win.color = [0,0,0]
        win.colorSpace = 'rgb'
        win.backgroundImage = ''
        win.backgroundFit = 'none'
        win.units = 'height'
    if expInfo is not None:
        # get/measure frame rate if not already in expInfo
        if win._monitorFrameRate is None:
            win._monitorFrameRate = win.getActualFrameRate(infoMsg='Attempting to measure frame rate of screen, please wait...')
        expInfo['frameRate'] = win._monitorFrameRate
    win.hideMessage()
    if PILOTING:
        # show a visual indicator if we're in piloting mode
        if prefs.piloting['showPilotingIndicator']:
            win.showPilotingIndicator()
        # always show the mouse in piloting mode
        if prefs.piloting['forceMouseVisible']:
            win.mouseVisible = True
    
    return win


def setupDevices(expInfo, thisExp, win):
    """
    Setup whatever devices are available (mouse, keyboard, speaker, eyetracker, etc.) and add them to 
    the device manager (deviceManager)
    
    Parameters
    ==========
    expInfo : dict
        Information about this experiment, created by the `setupExpInfo` function.
    thisExp : psychopy.data.ExperimentHandler
        Handler object for this experiment, contains the data to save and information about 
        where to save it to.
    win : psychopy.visual.Window
        Window in which to run this experiment.
    Returns
    ==========
    bool
        True if completed successfully.
    """
    # --- Setup input devices ---
    ioConfig = {}
    
    # Setup iohub keyboard
    ioConfig['Keyboard'] = dict(use_keymap='psychopy')
    
    # Setup iohub experiment
    ioConfig['Experiment'] = dict(filename=thisExp.dataFileName)
    
    # Start ioHub server
    ioServer = io.launchHubServer(window=win, **ioConfig)
    
    # store ioServer object in the device manager
    deviceManager.ioServer = ioServer
    
    # create a default keyboard (e.g. to check for escape)
    if deviceManager.getDevice('defaultKeyboard') is None:
        deviceManager.addDevice(
            deviceClass='keyboard', deviceName='defaultKeyboard', backend='iohub'
        )
    # return True if completed successfully
    return True

def pauseExperiment(thisExp, win=None, timers=[], currentRoutine=None):
    """
    Pause this experiment, preventing the flow from advancing to the next routine until resumed.
    
    Parameters
    ==========
    thisExp : psychopy.data.ExperimentHandler
        Handler object for this experiment, contains the data to save and information about 
        where to save it to.
    win : psychopy.visual.Window
        Window for this experiment.
    timers : list, tuple
        List of timers to reset once pausing is finished.
    currentRoutine : psychopy.data.Routine
        Current Routine we are in at time of pausing, if any. This object tells PsychoPy what Components to pause/play/dispatch.
    """
    # if we are not paused, do nothing
    if thisExp.status != PAUSED:
        return
    
    # start a timer to figure out how long we're paused for
    pauseTimer = core.Clock()
    # pause any playback components
    if currentRoutine is not None:
        for comp in currentRoutine.getPlaybackComponents():
            comp.pause()
    # make sure we have a keyboard
    defaultKeyboard = deviceManager.getDevice('defaultKeyboard')
    if defaultKeyboard is None:
        defaultKeyboard = deviceManager.addKeyboard(
            deviceClass='keyboard',
            deviceName='defaultKeyboard',
            backend='ioHub',
        )
    # run a while loop while we wait to unpause
    while thisExp.status == PAUSED:
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=['escape']):
            endExperiment(thisExp, win=win)
        # dispatch messages on response components
        if currentRoutine is not None:
            for comp in currentRoutine.getDispatchComponents():
                comp.device.dispatchMessages()
        # sleep 1ms so other threads can execute
        clock.time.sleep(0.001)
    # if stop was requested while paused, quit
    if thisExp.status == FINISHED:
        endExperiment(thisExp, win=win)
    # resume any playback components
    if currentRoutine is not None:
        for comp in currentRoutine.getPlaybackComponents():
            comp.play()
    # reset any timers
    for timer in timers:
        timer.addTime(-pauseTimer.getTime())


def run(expInfo, thisExp, win, globalClock=None, thisSession=None):
    """
    Run the experiment flow.
    
    Parameters
    ==========
    expInfo : dict
        Information about this experiment, created by the `setupExpInfo` function.
    thisExp : psychopy.data.ExperimentHandler
        Handler object for this experiment, contains the data to save and information about 
        where to save it to.
    psychopy.visual.Window
        Window in which to run this experiment.
    globalClock : psychopy.core.clock.Clock or None
        Clock to get global time from - supply None to make a new one.
    thisSession : psychopy.session.Session or None
        Handle of the Session object this experiment is being run from, if any.
    """
    # mark experiment as started
    thisExp.status = STARTED
    # update experiment info
    expInfo['date'] = data.getDateStr()
    expInfo['expName'] = expName
    expInfo['expVersion'] = expVersion
    expInfo['psychopyVersion'] = psychopyVersion
    # make sure window is set to foreground to prevent losing focus
    win.winHandle.activate()
    # make sure variables created by exec are available globally
    exec = environmenttools.setExecEnvironment(globals())
    # get device handles from dict of input devices
    ioServer = deviceManager.ioServer
    # get/create a default keyboard (e.g. to check for escape)
    defaultKeyboard = deviceManager.getDevice('defaultKeyboard')
    if defaultKeyboard is None:
        deviceManager.addDevice(
            deviceClass='keyboard', deviceName='defaultKeyboard', backend='ioHub'
        )
    eyetracker = deviceManager.getDevice('eyetracker')
    # make sure we're running in the directory for this experiment
    os.chdir(_thisDir)
    # get filename from ExperimentHandler for convenience
    filename = thisExp.dataFileName
    frameTolerance = 0.001  # how close to onset before 'same' frame
    endExpNow = False  # flag for 'escape' or other condition => quit the exp
    # get frame duration from frame rate in expInfo
    if 'frameRate' in expInfo and expInfo['frameRate'] is not None:
        frameDur = 1.0 / round(expInfo['frameRate'])
    else:
        frameDur = 1.0 / 60.0  # could not measure, so guess
    
    # Start Code - component code to be run after the window creation
    
    # --- Initialize components for Routine "risk_attitude_task_instruction" ---
    text_2 = visual.TextStim(win=win, name='text_2',
        text='You will complete a task that involves making 60 decisions about money.\n\n\nEach question will ask you to decide which of two options you would prefer to receive. One option will be an amount of money that you would definitely receive, and the other will be an amount of money that you would have a 50% chance to receive.\n\nFor example, you might be asked:\n\nI would rather have:\n\n$21 for sure                                               $29 with a 50% chance     \n \nPress the left or right arrow key to select the option you prefer. The amounts will be different for each question, and the 50/50 gamble and certain amount may switch sides, so look at each option carefully.\n \nThere are no right or wrong answers in this experiment. You only need to respond according to which options you would prefer.\n \nAlthough you will not actually be receiving any of these amounts, please look at each option carefully and choose as if one of the choices would be randomly selected and paid out.\n\nPress SPACE BAR to continue',
        font='Arial',
        pos=(0, 0), draggable=False, height=0.03, wrapWidth=1.2, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    key_resp_4 = keyboard.Keyboard(deviceName='defaultKeyboard')
    
    # --- Initialize components for Routine "risk_task" ---
    key_resp_17 = keyboard.Keyboard(deviceName='defaultKeyboard')
    Header = visual.TextStim(win=win, name='Header',
        text='I would rather have:',
        font='Arial',
        pos=(0, 0.25), draggable=False, height=0.05, wrapWidth=None, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-2.0);
    Left_Option = visual.TextStim(win=win, name='Left_Option',
        text='',
        font='Arial',
        pos=(-0.35, 0), draggable=False, height=0.06, wrapWidth=0.4, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-3.0);
    text_4 = visual.TextStim(win=win, name='text_4',
        text='',
        font='Arial',
        pos=(0.35, 0), draggable=False, height=0.06, wrapWidth=0.4, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-4.0);
    Instructions = visual.TextStim(win=win, name='Instructions',
        text='Press the LEFT arrow key to choose the left option, or the RIGHT arrow key to choose the right option.',
        font='Arial',
        pos=(0, -0.3), draggable=False, height=0.04, wrapWidth=None, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-5.0);
    Response_Indicator = visual.ShapeStim(
        win=win, name='Response_Indicator',
        size=(0.05, 0.05), vertices='triangle',
        ori=0.0, pos=[0,0], draggable=False, anchor='center',
        lineWidth=1.0,
        colorSpace='rgb', lineColor='white', fillColor='white',
        opacity=1.0, depth=-6.0, interpolate=True)
    
    # --- Initialize components for Routine "risk_to_main_bridge" ---
    text_risk_bridge = visual.TextStim(win=win, name='text_risk_bridge',
        text='Now we will move on to the main experiment.\n\nPress SPACE to continue.',
        font='Arial',
        pos=(0, 0), draggable=False, height=0.05, wrapWidth=1.2, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    key_resp_bridge = keyboard.Keyboard(deviceName='defaultKeyboard')
    
    # --- Initialize components for Routine "screening" ---
    text_screening = visual.TextStim(win=win, name='text_screening',
        text='Calculating your results, please wait...',
        font='Arial',
        pos=(0, 0), draggable=False, height=0.05, wrapWidth=None, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-1.0);
    
    # --- Initialize components for Routine "screen_out" ---
    text_12 = visual.TextStim(win=win, name='text_12',
        text='Thank you for your time. You will now be redirected.',
        font='Arial',
        pos=(0, 0), draggable=False, height=0.05, wrapWidth=None, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-1.0);
    
    # --- Initialize components for Routine "Intro" ---
    # Run 'Begin Experiment' code from shape_assignment_store
    thisExp.addData('shape_1_assignment', shape_dict['shape_1'])
    thisExp.addData('shape_2_assignment', shape_dict['shape_2'])
    thisExp.addData('shape_3_assignment', shape_dict['shape_3'])
    thisExp.addData('shape_4_assignment', shape_dict['shape_4'])
    thisExp.addData('dist1_loc', location_dict[1])
    thisExp.addData('dist2_loc', location_dict[2])
    thisExp.addData('dist1_color', color_dict[1])
    thisExp.addData('dist2_color', color_dict[2])
    # Run 'Begin Experiment' code from match_distr_color
    reverse_dict = {}
    for key, value in location_dict.items():
        reverse_dict[value] = key
        
    left_distr = reverse_dict['left']
    right_distr = reverse_dict['right']
    text_intro = visual.TextStim(win=win, name='text_intro',
        text='Please do NOT exit full screen for the duration of the experiment.\n\nImagine that you are a tarot card reader. Every day there is a race between two horses, one green and one purple. Every morning you predict the outcome of the race before placing a bet.\n \nPlease look at each option and choose carefully as one of the choices would be randomly selected and paid out.\n\nPress space key to continue.',
        font='Open Sans',
        pos=(0, 0), draggable=False, height=0.04, wrapWidth=1.6, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-3.0);
    key_resp_intro = keyboard.Keyboard(deviceName='defaultKeyboard')
    # Run 'Begin Experiment' code from toggle_mode
    # 0 for pilot, 1 for full experiment
    mode = 1
    trial_length = 2.0
    
    if mode == 0:
        train_path = "mini/ew_mini.xlsx"
        test_path = "mini/ew_mini.xlsx"
        pre_test_path = "mini/ew_mini.xlsx"
        pre_test_num = 10
        test_num = 10
        num_total = 20
    else:
        train_path = "actual/train_original.xlsx"
        test_path = "actual/600_test_original.xlsx"
        test_num = 600
        num_total = 700
    # Run 'Begin Experiment' code from shape_placement
    place1 = [0, 0.2]
    place2 = [0.19, 0.06]
    place3 = [0.12, -0.16]
    place4 = [-0.12, -0.16]
    place5 = [-0.19, 0.06]
    size = [0.16, 0.2]
    
    # --- Initialize components for Routine "Intro_2" ---
    text_intro_2 = visual.TextStim(win=win, name='text_intro_2',
        text='You have 4 tarot cards that will help you predict the outcome of the race. Press space to continue.',
        font='Open Sans',
        pos=(0, 0.15), draggable=False, height=0.04, wrapWidth=None, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    horse_left_2 = visual.ImageStim(
        win=win,
        name='horse_left_2', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(-0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-1.0)
    horse_right_2 = visual.ImageStim(
        win=win,
        name='horse_right_2', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-2.0)
    shape1_img_intro = visual.ImageStim(
        win=win,
        name='shape1_img_intro', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=(0.2, 0.25),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-3.0)
    shape2_img_intro = visual.ImageStim(
        win=win,
        name='shape2_img_intro', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=(0.2, 0.25),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-4.0)
    shape3_img_intro = visual.ImageStim(
        win=win,
        name='shape3_img_intro', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=(0.2, 0.25),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-5.0)
    shape4_img_intro = visual.ImageStim(
        win=win,
        name='shape4_img_intro', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=(0.2, 0.25),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-6.0)
    key_resp_intro_2 = keyboard.Keyboard(deviceName='defaultKeyboard')
    # Run 'Begin Experiment' code from opac_assignment
    if location_dict[1]  == "left":
        x_loc_shape_1 = 0.6
        x_loc_shape_2 = 0.2
        x_loc_shape_3 = -0.2
        x_loc_shape_4 = -0.6
    else:
        x_loc_shape_1 = -0.6
        x_loc_shape_2 = -0.2
        x_loc_shape_3 = 0.2
        x_loc_shape_4 = 0.6
    
    
    # --- Initialize components for Routine "Intro_dist1" ---
    horse_left_15 = visual.ImageStim(
        win=win,
        name='horse_left_15', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(-0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=1.0,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-1.0)
    key_resp_intro_6 = keyboard.Keyboard(deviceName='defaultKeyboard')
    text_intro_14 = visual.TextStim(win=win, name='text_intro_14',
        text='',
        font='Open Sans',
        pos=(0, 0.15), draggable=False, height=0.04, wrapWidth=None, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-3.0);
    horse_right_16 = visual.ImageStim(
        win=win,
        name='horse_right_16', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=1.0,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-4.0)
    shape3_img_intro_new = visual.ImageStim(
        win=win,
        name='shape3_img_intro_new', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=(0.2, 0.25),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-5.0)
    shape4_img_intro_new = visual.ImageStim(
        win=win,
        name='shape4_img_intro_new', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=(0.2, 0.25),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-6.0)
    
    # --- Initialize components for Routine "Intro_dist2" ---
    horse_right_15 = visual.ImageStim(
        win=win,
        name='horse_right_15', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=1.0,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-1.0)
    key_resp_intro_7 = keyboard.Keyboard(deviceName='defaultKeyboard')
    text_intro_15 = visual.TextStim(win=win, name='text_intro_15',
        text='',
        font='Open Sans',
        pos=(0, 0.15), draggable=False, height=0.04, wrapWidth=None, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-3.0);
    horse_left_16 = visual.ImageStim(
        win=win,
        name='horse_left_16', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(-0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=1.0,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-4.0)
    shape1_img_intro_new = visual.ImageStim(
        win=win,
        name='shape1_img_intro_new', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=(0.2, 0.25),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-5.0)
    shape2_img_intro_new = visual.ImageStim(
        win=win,
        name='shape2_img_intro_new', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=(0.2, 0.25),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-6.0)
    
    # --- Initialize components for Routine "Intro_4" ---
    text_intro_5 = visual.TextStim(win=win, name='text_intro_5',
        text='On each trial you will see 5 cards shown, and you will predict which horse will win the race by pressing the left or right arrow key. ',
        font='Open Sans',
        pos=(0, 0.4), draggable=False, height=0.04, wrapWidth=None, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    horse_left_10 = visual.ImageStim(
        win=win,
        name='horse_left_10', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(-0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-1.0)
    horse_right_10 = visual.ImageStim(
        win=win,
        name='horse_right_10', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-2.0)
    key_resp_demo = keyboard.Keyboard(deviceName='defaultKeyboard')
    shape1_img_demo = visual.ImageStim(
        win=win,
        name='shape1_img_demo', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-4.0)
    shape2_img_demo = visual.ImageStim(
        win=win,
        name='shape2_img_demo', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-5.0)
    shape3_img_demo = visual.ImageStim(
        win=win,
        name='shape3_img_demo', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-6.0)
    shape4_img_demo = visual.ImageStim(
        win=win,
        name='shape4_img_demo', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-7.0)
    shape5_img_demo = visual.ImageStim(
        win=win,
        name='shape5_img_demo', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-8.0)
    text_intro_7 = visual.TextStim(win=win, name='text_intro_7',
        text='Press the left or right arrow key to make a prediction.',
        font='Open Sans',
        pos=(0, -0.4), draggable=False, height=0.04, wrapWidth=None, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-10.0);
    
    # --- Initialize components for Routine "Intro_5" ---
    horse_left_11 = visual.ImageStim(
        win=win,
        name='horse_left_11', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(-0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=0.0)
    horse_right_11 = visual.ImageStim(
        win=win,
        name='horse_right_11', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-1.0)
    shape1_img_demo_2 = visual.ImageStim(
        win=win,
        name='shape1_img_demo_2', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-2.0)
    shape2_img_demo_2 = visual.ImageStim(
        win=win,
        name='shape2_img_demo_2', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-3.0)
    shape3_img_demo_2 = visual.ImageStim(
        win=win,
        name='shape3_img_demo_2', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-4.0)
    shape4_img_demo_2 = visual.ImageStim(
        win=win,
        name='shape4_img_demo_2', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-5.0)
    shape5_img_demo_2 = visual.ImageStim(
        win=win,
        name='shape5_img_demo_2', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-6.0)
    response_indicator_5 = visual.ShapeStim(
        win=win, name='response_indicator_5',
        size=(0.05, 0.05), vertices='triangle',
        ori=0.0, pos=[0,0], draggable=False, anchor='center',
        lineWidth=1.0,
        colorSpace='rgb', lineColor='white', fillColor='white',
        opacity=1.0, depth=-7.0, interpolate=True)
    text_intro_6 = visual.TextStim(win=win, name='text_intro_6',
        text='After you made your choice, you will see a triangle appear under the horse that you predicted would win the race.',
        font='Open Sans',
        pos=(0, 0.4), draggable=False, height=0.04, wrapWidth=None, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-8.0);
    key_resp = keyboard.Keyboard(deviceName='defaultKeyboard')
    text_intro_13 = visual.TextStim(win=win, name='text_intro_13',
        text='Press space to continue.',
        font='Open Sans',
        pos=(0, -0.4), draggable=False, height=0.04, wrapWidth=None, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-10.0);
    
    # --- Initialize components for Routine "Intro_8" ---
    horse_left_40 = visual.ImageStim(
        win=win,
        name='horse_left_40', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(-0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=0.0)
    horse_right_40 = visual.ImageStim(
        win=win,
        name='horse_right_40', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-1.0)
    shape1_img_demo_10 = visual.ImageStim(
        win=win,
        name='shape1_img_demo_10', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-2.0)
    shape2_img_demo_10 = visual.ImageStim(
        win=win,
        name='shape2_img_demo_10', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-3.0)
    shape3_img_demo_10 = visual.ImageStim(
        win=win,
        name='shape3_img_demo_10', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-4.0)
    shape4_img_demo_10 = visual.ImageStim(
        win=win,
        name='shape4_img_demo_10', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-5.0)
    shape5_img_demo_10 = visual.ImageStim(
        win=win,
        name='shape5_img_demo_10', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-6.0)
    text_intro_12 = visual.TextStim(win=win, name='text_intro_12',
        text='',
        font='Open Sans',
        pos=(0, 0.4), draggable=False, height=0.04, wrapWidth=1.2, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-7.0);
    text_intro_24 = visual.TextStim(win=win, name='text_intro_24',
        text='Press space to continue.\n',
        font='Open Sans',
        pos=(0, -0.4), draggable=False, height=0.04, wrapWidth=None, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-8.0);
    key_resp_13 = keyboard.Keyboard(deviceName='defaultKeyboard')
    response_indicator_19 = visual.ShapeStim(
        win=win, name='response_indicator_19',
        size=(0.05, 0.05), vertices='triangle',
        ori=0.0, pos=[0,0], draggable=False, anchor='center',
        lineWidth=1.0,
        colorSpace='rgb', lineColor='white', fillColor='white',
        opacity=1.0, depth=-10.0, interpolate=True)
    
    # --- Initialize components for Routine "Intro_9" ---
    horse_left_42 = visual.ImageStim(
        win=win,
        name='horse_left_42', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(-0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=0.0)
    horse_right_42 = visual.ImageStim(
        win=win,
        name='horse_right_42', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-1.0)
    shape1_img_demo_12 = visual.ImageStim(
        win=win,
        name='shape1_img_demo_12', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-2.0)
    shape2_img_demo_12 = visual.ImageStim(
        win=win,
        name='shape2_img_demo_12', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-3.0)
    shape3_img_demo_12 = visual.ImageStim(
        win=win,
        name='shape3_img_demo_12', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-4.0)
    shape4_img_demo_12 = visual.ImageStim(
        win=win,
        name='shape4_img_demo_12', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-5.0)
    shape5_img_demo_12 = visual.ImageStim(
        win=win,
        name='shape5_img_demo_12', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-6.0)
    text_intro_17 = visual.TextStim(win=win, name='text_intro_17',
        text='',
        font='Open Sans',
        pos=(0, 0.4), draggable=False, height=0.04, wrapWidth=0.9, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-7.0);
    text_intro_41 = visual.TextStim(win=win, name='text_intro_41',
        text='As this example illustrates, the best way to make your prediction is to compare the strength of the cards for one horse against the strength of the cards for the other horse. Press space to continue.',
        font='Open Sans',
        pos=(0, -0.4), draggable=False, height=0.04, wrapWidth=None, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-8.0);
    key_resp_15 = keyboard.Keyboard(deviceName='defaultKeyboard')
    
    # --- Initialize components for Routine "reminder_1" ---
    horse_left_18 = visual.ImageStim(
        win=win,
        name='horse_left_18', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(-0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=1.0,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-1.0)
    key_resp_intro_8 = keyboard.Keyboard(deviceName='defaultKeyboard')
    text_intro_18 = visual.TextStim(win=win, name='text_intro_18',
        text='',
        font='Open Sans',
        pos=(0, 0.15), draggable=False, height=0.04, wrapWidth=None, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-3.0);
    horse_right_18 = visual.ImageStim(
        win=win,
        name='horse_right_18', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=1.0,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-4.0)
    shape_3_img_intro_3_new = visual.ImageStim(
        win=win,
        name='shape_3_img_intro_3_new', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=(0.2, 0.25),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-5.0)
    shape4_img_intro_3_new = visual.ImageStim(
        win=win,
        name='shape4_img_intro_3_new', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=(0.2, 0.25),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-6.0)
    
    # --- Initialize components for Routine "reminder_2" ---
    horse_right_19 = visual.ImageStim(
        win=win,
        name='horse_right_19', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=1.0,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-1.0)
    key_resp_intro_9 = keyboard.Keyboard(deviceName='defaultKeyboard')
    text_intro_19 = visual.TextStim(win=win, name='text_intro_19',
        text='',
        font='Open Sans',
        pos=(0, 0.15), draggable=False, height=0.04, wrapWidth=None, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-3.0);
    horse_left_19 = visual.ImageStim(
        win=win,
        name='horse_left_19', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(-0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=1.0,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-4.0)
    shape1_img_intro_3_new = visual.ImageStim(
        win=win,
        name='shape1_img_intro_3_new', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=(0.2, 0.25),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-5.0)
    shape2_img_intro_3_new = visual.ImageStim(
        win=win,
        name='shape2_img_intro_3_new', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=(0.2, 0.25),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-6.0)
    
    # --- Initialize components for Routine "Intro_10" ---
    text_intro_30 = visual.TextStim(win=win, name='text_intro_30',
        text='We will now complete 100 training trials as Part 1 of the two-part training. In these trials, you have unlimited time to view the cards and you get feedback after each trial. \n\nAs shown before, press the left/right keys to indicate your choice and press space to proceed to the next trial. \n\nPress space to start the training trials.',
        font='Open Sans',
        pos=(0, 0), draggable=False, height=0.03, wrapWidth=None, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    key_resp_intro_20 = keyboard.Keyboard(deviceName='defaultKeyboard')
    # Run 'Begin Experiment' code from code_2
    num_accurate = 0
    counter = 0
    length_bar = 1.05
    reward = 0
    text_pos = 0.605
    num_completed = 0
    x_pos_medal_test = 0
    x_pos_response_test = 0
    repeatTrials = 1
    repeatRows = []
    repeatIndices = [i for i in range(0, test_num)]
    myCount = 0
    msg = ''
    
    # --- Initialize components for Routine "training_trial" ---
    text_intro_42 = visual.TextStim(win=win, name='text_intro_42',
        text='Press left or right to make a prediction. ',
        font='Open Sans',
        pos=(0, 0.4), draggable=False, height=0.04, wrapWidth=0.9, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    key_resp_train = keyboard.Keyboard(deviceName='defaultKeyboard')
    shape1_img_train = visual.ImageStim(
        win=win,
        name='shape1_img_train', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(place1[0], place1[1]), draggable=False, size=(size[0], size[1]),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-2.0)
    shape2_img_train = visual.ImageStim(
        win=win,
        name='shape2_img_train', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(place2[0], place2[1]), draggable=False, size=(size[0], size[1]),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-3.0)
    shape3_img_train = visual.ImageStim(
        win=win,
        name='shape3_img_train', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(place3[0], place3[1]), draggable=False, size=(size[0], size[1]),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-4.0)
    shape4_img_train = visual.ImageStim(
        win=win,
        name='shape4_img_train', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(place4[0], place4[1]), draggable=False, size=(size[0], size[1]),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-5.0)
    shape5_img_train = visual.ImageStim(
        win=win,
        name='shape5_img_train', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(place5[0], place5[1]), draggable=False, size=(size[0], size[1]),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-6.0)
    NumTrialRemaining_train = visual.TextStim(win=win, name='NumTrialRemaining_train',
        text='',
        font='Open Sans',
        pos=(0, -0.4), draggable=False, height=0.04, wrapWidth=None, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-7.0);
    horse_left_4 = visual.ImageStim(
        win=win,
        name='horse_left_4', 
        image='task/stimuli/horses/' + color_dict[left_distr] + '.png', mask=None, anchor='center',
        ori=0.0, pos=(-0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-9.0)
    horse_right_4 = visual.ImageStim(
        win=win,
        name='horse_right_4', 
        image='task/stimuli/horses/' + color_dict[right_distr] + '.png', mask=None, anchor='center',
        ori=0.0, pos=(0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-10.0)
    # Run 'Begin Experiment' code from place_assignment
    x_pos_medal = 0
    x_pos_response = 0
    
    # --- Initialize components for Routine "training_trial_response" ---
    text_intro_43 = visual.TextStim(win=win, name='text_intro_43',
        text='Press left or right to make a prediction. ',
        font='Open Sans',
        pos=(0, 0.4), draggable=False, height=0.04, wrapWidth=0.9, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    # Run 'Begin Experiment' code from code_train_feedback_3
    msg=' '
    opac= 0
    shape1_img_train_2 = visual.ImageStim(
        win=win,
        name='shape1_img_train_2', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(place1[0], place1[1]), draggable=False, size=(size[0], size[1]),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-2.0)
    shape2_img_train_2 = visual.ImageStim(
        win=win,
        name='shape2_img_train_2', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(place2[0], place2[1]), draggable=False, size=(size[0], size[1]),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-3.0)
    shape3_img_train_2 = visual.ImageStim(
        win=win,
        name='shape3_img_train_2', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(place3[0], place3[1]), draggable=False, size=(size[0], size[1]),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-4.0)
    shape4_img_train_2 = visual.ImageStim(
        win=win,
        name='shape4_img_train_2', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(place4[0], place4[1]), draggable=False, size=(size[0], size[1]),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-5.0)
    shape5_img_train_2 = visual.ImageStim(
        win=win,
        name='shape5_img_train_2', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(place5[0], place5[1]), draggable=False, size=(size[0], size[1]),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-6.0)
    NumTrialRemaining_train_2 = visual.TextStim(win=win, name='NumTrialRemaining_train_2',
        text='',
        font='Open Sans',
        pos=(0, -0.4), draggable=False, height=0.04, wrapWidth=None, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-7.0);
    horse_left_5 = visual.ImageStim(
        win=win,
        name='horse_left_5', 
        image='task/stimuli/horses/' + color_dict[left_distr] + '.png', mask=None, anchor='center',
        ori=0.0, pos=(-0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-8.0)
    horse_right_5 = visual.ImageStim(
        win=win,
        name='horse_right_5', 
        image='task/stimuli/horses/' + color_dict[right_distr] + '.png', mask=None, anchor='center',
        ori=0.0, pos=(0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-9.0)
    response_indicator = visual.ShapeStim(
        win=win, name='response_indicator',
        size=(0.05, 0.05), vertices='triangle',
        ori=0.0, pos=[0,0], draggable=False, anchor='center',
        lineWidth=1.0,
        colorSpace='rgb', lineColor='white', fillColor='white',
        opacity=1.0, depth=-10.0, interpolate=True)
    
    # --- Initialize components for Routine "training_feedback_2" ---
    # Run 'Begin Experiment' code from code_testfeedback
    msg=''
    key_resp_train_feedback_2 = keyboard.Keyboard(deviceName='defaultKeyboard')
    text_feedback_train_2 = visual.TextStim(win=win, name='text_feedback_train_2',
        text='',
        font='Open Sans',
        pos=(0, 0), draggable=False, height=0.04, wrapWidth=None, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-2.0);
    NumTrialRemaining_trainfeedback_2 = visual.TextStim(win=win, name='NumTrialRemaining_trainfeedback_2',
        text='',
        font='Open Sans',
        pos=(0, -0.4), draggable=False, height=0.04, wrapWidth=None, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-3.0);
    horse_left_14 = visual.ImageStim(
        win=win,
        name='horse_left_14', 
        image='task/stimuli/horses/' + color_dict[left_distr] + '.png', mask=None, anchor='center',
        ori=0.0, pos=(-0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-4.0)
    horse_right_14 = visual.ImageStim(
        win=win,
        name='horse_right_14', 
        image='task/stimuli/horses/' + color_dict[right_distr] + '.png', mask=None, anchor='center',
        ori=0.0, pos=(0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-5.0)
    medal_3 = visual.ImageStim(
        win=win,
        name='medal_3', 
        image='task/stimuli/medal/medal.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=(0.25, 0.25),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-6.0)
    response_indicator_8 = visual.ShapeStim(
        win=win, name='response_indicator_8',
        size=(0.05, 0.05), vertices='triangle',
        ori=0.0, pos=[0,0], draggable=False, anchor='center',
        lineWidth=1.0,
        colorSpace='rgb', lineColor='white', fillColor='white',
        opacity=1.0, depth=-7.0, interpolate=True)
    text_intro_44 = visual.TextStim(win=win, name='text_intro_44',
        text='Press space to proceed to the next trial. ',
        font='Open Sans',
        pos=(0, 0.4), draggable=False, height=0.04, wrapWidth=0.9, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-8.0);
    
    # --- Initialize components for Routine "bonus_practice_intro" ---
    text_bonus_practice = visual.TextStim(win=win, name='text_bonus_practice',
        text='You will now complete 25 training trials for Part 2, so you can practice making choices with this payout structure in mind.\n\nAfter each prediction, you will see what your bonus payment would have been had that trial been the one selected in the real experiment.\n\nPress space to begin.',
        font='Arial',
        pos=(0, 0), draggable=False, height=0.04, wrapWidth=1.2, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    key_resp_bonus_practice = keyboard.Keyboard(deviceName='defaultKeyboard')
    
    # --- Initialize components for Routine "transition_msg1" ---
    text_tra_top = visual.TextStim(win=win, name='text_tra_top',
        text='Great job completing Part 1 of the two-part training!\n\nIn the real experiment, you will make 600 predictions.',
        font='Arial',
        pos=(0, 0.32), draggable=False, height=0.03, wrapWidth=1.2, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    text_tra_bold = visual.TextStim(win=win, name='text_tra_bold',
        text='We will randomly select one of these predictions and give you a bonus payment based on the choice you made.\n\nIf you selected the green horse, you will receive $5 regardless of which horse actually won. If you selected the purple horse, you will receive $10 if the purple horse won. However, you will receive $0 if the green horse won.',
        font='Arial',
        bold=True,
        pos=(0, 0.02), draggable=False, height=0.03, wrapWidth=1.2, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-0.1);
    text_tra_bottom = visual.TextStim(win=win, name='text_tra_bottom',
        text='In other words, choosing the green horse is a safe bet to win $5, while choosing the purple horse is a risky bet to win $10 or nothing. By using the shape cards, you can determine how likely you are to receive $10 if you choose the purple horse.\n\nPress space to continue.',
        font='Arial',
        pos=(0, -0.32), draggable=False, height=0.03, wrapWidth=1.2, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-0.2);
    key = keyboard.Keyboard(deviceName='defaultKeyboard')
    
    # --- Initialize components for Routine "pretesting_trial" ---
    shape1_img_test_12 = visual.ImageStim(
        win=win,
        name='shape1_img_test_12', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=0.0)
    shape2_img_test_12 = visual.ImageStim(
        win=win,
        name='shape2_img_test_12', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-1.0)
    shape3_img_test_12 = visual.ImageStim(
        win=win,
        name='shape3_img_test_12', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-2.0)
    shape4_img_test_12 = visual.ImageStim(
        win=win,
        name='shape4_img_test_12', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-3.0)
    shape5_img_test_12 = visual.ImageStim(
        win=win,
        name='shape5_img_test_12', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-4.0)
    NumTrialRemaining_test_12 = visual.TextStim(win=win, name='NumTrialRemaining_test_12',
        text='',
        font='Open Sans',
        pos=(0, -0.4), draggable=False, height=0.04, wrapWidth=None, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-5.0);
    # Run 'Begin Experiment' code from code_16
    testing_keys = []
    testing_corr = []
    
    pretesting_keys = []
    pretesting_corr = []
    horse_left = visual.ImageStim(
        win=win,
        name='horse_left', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(-0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-7.0)
    horse_right = visual.ImageStim(
        win=win,
        name='horse_right', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-8.0)
    key_resp_pretesting = keyboard.Keyboard(deviceName='defaultKeyboard')
    text_intro1111_2 = visual.TextStim(win=win, name='text_intro1111_2',
        text='Press left or right to make a prediction. ',
        font='Open Sans',
        pos=(0, 0.4), draggable=False, height=0.04, wrapWidth=0.9, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-10.0);
    
    # --- Initialize components for Routine "pretesting_trial_response" ---
    shape1_img_test_13 = visual.ImageStim(
        win=win,
        name='shape1_img_test_13', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=0.0)
    shape2_img_test_13 = visual.ImageStim(
        win=win,
        name='shape2_img_test_13', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-1.0)
    shape3_img_test_13 = visual.ImageStim(
        win=win,
        name='shape3_img_test_13', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-2.0)
    shape4_img_test_13 = visual.ImageStim(
        win=win,
        name='shape4_img_test_13', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-3.0)
    shape5_img_test_13 = visual.ImageStim(
        win=win,
        name='shape5_img_test_13', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-4.0)
    horse_left_46 = visual.ImageStim(
        win=win,
        name='horse_left_46', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(-0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-5.0)
    horse_right_46 = visual.ImageStim(
        win=win,
        name='horse_right_46', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-6.0)
    response_indicator_21 = visual.ShapeStim(
        win=win, name='response_indicator_21',
        size=(0.05, 0.05), vertices='triangle',
        ori=0.0, pos=[0,0], draggable=False, anchor='center',
        lineWidth=1.0,
        colorSpace='rgb', lineColor='white', fillColor='white',
        opacity=1.0, depth=-7.0, interpolate=True)
    NumTrialRemaining_test_13 = visual.TextStim(win=win, name='NumTrialRemaining_test_13',
        text='',
        font='Open Sans',
        pos=(0, -0.4), draggable=False, height=0.04, wrapWidth=None, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-8.0);
    text_intro111_2 = visual.TextStim(win=win, name='text_intro111_2',
        text='Press left or right to make a prediction. ',
        font='Open Sans',
        pos=(0, 0.4), draggable=False, height=0.04, wrapWidth=0.9, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-9.0);
    # Run 'Begin Experiment' code from codetrainfeedback_2
    msg=' '
    opac= 0
    
    # --- Initialize components for Routine "pretesting_feedback" ---
    # Run 'Begin Experiment' code from code_test_feedback_5
    msg=''
    text_feedback_test_5 = visual.TextStim(win=win, name='text_feedback_test_5',
        text='',
        font='Open Sans',
        pos=(0, 0), draggable=False, height=0.04, wrapWidth=None, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-1.0);
    NumTrialRemaining_testfeedback_6 = visual.TextStim(win=win, name='NumTrialRemaining_testfeedback_6',
        text='',
        font='Open Sans',
        pos=(0, -0.4), draggable=False, height=0.04, wrapWidth=None, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-2.0);
    medal_7 = visual.ImageStim(
        win=win,
        name='medal_7', 
        image='task/stimuli/medal/medal.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=(0.25, 0.25),
        color=[1,1,1], colorSpace='rgb', opacity=1.0,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-3.0)
    response_indicator_23 = visual.ShapeStim(
        win=win, name='response_indicator_23',
        size=(0.05, 0.05), vertices='triangle',
        ori=0.0, pos=[0,0], draggable=False, anchor='center',
        lineWidth=1.0,
        colorSpace='rgb', lineColor='white', fillColor='white',
        opacity=1.0, depth=-4.0, interpolate=True)
    horse_left_47 = visual.ImageStim(
        win=win,
        name='horse_left_47', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(-0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-5.0)
    horse_right_47 = visual.ImageStim(
        win=win,
        name='horse_right_47', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-6.0)
    key_resp_19 = keyboard.Keyboard(deviceName='defaultKeyboard')
    text_pretest_bonus = visual.TextStim(win=win, name='text_pretest_bonus',
        text='',
        font='Open Sans',
        pos=(0, -0.25), draggable=False, height=0.04, wrapWidth=1.2, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-9.0);
    textintro1_2 = visual.TextStim(win=win, name='textintro1_2',
        text='Press space to proceed to the next trial. ',
        font='Open Sans',
        pos=(0, 0.4), draggable=False, height=0.04, wrapWidth=0.9, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-8.0);
    
    # --- Initialize components for Routine "transition_msg" ---
    text_transition_top = visual.TextStim(win=win, name='text_transition_top',
        text='Training completed!\n\nWe are now moving to the testing phase.',
        font='Arial',
        pos=(0, 0.28), draggable=False, height=0.03, wrapWidth=1.2, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    text_transition_bold = visual.TextStim(win=win, name='text_transition_bold',
        text='There will be no feedback after each trial.',
        font='Arial',
        bold=True,
        pos=(0, 0.12), draggable=False, height=0.03, wrapWidth=1.2, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-0.1);
    text_transition_bottom = visual.TextStim(win=win, name='text_transition_bottom',
        text='From now on, your choices matter. One of these trials will be randomly selected, and your choice on that trial determines the bonus you will be paid.\n\nPress space to continue.',
        font='Arial',
        pos=(0, -0.18), draggable=False, height=0.03, wrapWidth=1.2, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-0.2);
    key_resp_18 = keyboard.Keyboard(deviceName='defaultKeyboard')
    
    # --- Initialize components for Routine "transition_msg2" ---
    text_trans2_top = visual.TextStim(win=win, name='text_trans2_top',
        text='On each trial, you will have 2 seconds to view the cards. After 2 seconds, the cards will be flipped face-down and you will have 0.5 more seconds to respond.',
        font='Arial', pos=(0, 0.33), draggable=False, height=0.03, wrapWidth=1.2, ori=0.0,
        color='white', colorSpace='rgb', opacity=None, languageStyle='LTR', depth=0.0);
    text_trans2_bold1 = visual.TextStim(win=win, name='text_trans2_bold1',
        text='If you do not respond in time, the trial will be marked as Elapsed.',
        font='Arial', bold=True, pos=(0, 0.17), draggable=False, height=0.03, wrapWidth=1.2, ori=0.0,
        color='white', colorSpace='rgb', opacity=None, languageStyle='LTR', depth=-0.1);
    text_trans2_mid = visual.TextStim(win=win, name='text_trans2_mid',
        text='Press space to continue to the next trial. Elapsed trials will be repeated at the end.',
        font='Arial', pos=(0, 0.04), draggable=False, height=0.03, wrapWidth=1.2, ori=0.0,
        color='white', colorSpace='rgb', opacity=None, languageStyle='LTR', depth=-0.2);
    text_trans2_bold2 = visual.TextStim(win=win, name='text_trans2_bold2',
        text='Please look at each option carefully and choose as if every trial could be the one that counts.',
        font='Arial', bold=True, pos=(0, -0.12), draggable=False, height=0.03, wrapWidth=1.2, ori=0.0,
        color='white', colorSpace='rgb', opacity=None, languageStyle='LTR', depth=-0.3);
    text_trans2_bottom = visual.TextStim(win=win, name='text_trans2_bottom',
        text='Press space to continue.',
        font='Arial', pos=(0, -0.27), draggable=False, height=0.03, wrapWidth=1.2, ori=0.0,
        color='white', colorSpace='rgb', opacity=None, languageStyle='LTR', depth=-0.4);
    key_resp_trans2 = keyboard.Keyboard(deviceName='defaultKeyboard')
    
    # --- Initialize components for Routine "testing_trial" ---
    shape1_img_test = visual.ImageStim(
        win=win,
        name='shape1_img_test', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=0.0)
    shape2_img_test = visual.ImageStim(
        win=win,
        name='shape2_img_test', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-1.0)
    shape3_img_test = visual.ImageStim(
        win=win,
        name='shape3_img_test', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-2.0)
    shape4_img_test = visual.ImageStim(
        win=win,
        name='shape4_img_test', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-3.0)
    shape5_img_test = visual.ImageStim(
        win=win,
        name='shape5_img_test', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-4.0)
    NumTrialRemaining_test = visual.TextStim(win=win, name='NumTrialRemaining_test',
        text='',
        font='Open Sans',
        pos=(0, -0.4), draggable=False, height=0.04, wrapWidth=None, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-5.0);
    # Run 'Begin Experiment' code from code_4
    testing_keys = []
    testing_corr = []
    horse_left_7 = visual.ImageStim(
        win=win,
        name='horse_left_7', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(-0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-7.0)
    horse_right_7 = visual.ImageStim(
        win=win,
        name='horse_right_7', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-8.0)
    key_resp_testing = keyboard.Keyboard(deviceName='defaultKeyboard')
    text_intro1111 = visual.TextStim(win=win, name='text_intro1111',
        text='Press left or right to make a prediction. ',
        font='Open Sans',
        pos=(0, 0.4), draggable=False, height=0.04, wrapWidth=0.9, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-10.0);
    
    # --- Initialize components for Routine "testing_trial_response" ---
    shape1_img_test_2 = visual.ImageStim(
        win=win,
        name='shape1_img_test_2', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=0.0)
    shape2_img_test_2 = visual.ImageStim(
        win=win,
        name='shape2_img_test_2', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-1.0)
    shape3_img_test_2 = visual.ImageStim(
        win=win,
        name='shape3_img_test_2', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-2.0)
    shape4_img_test_2 = visual.ImageStim(
        win=win,
        name='shape4_img_test_2', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-3.0)
    shape5_img_test_2 = visual.ImageStim(
        win=win,
        name='shape5_img_test_2', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=[0,0], draggable=False, size=1.0,
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-4.0)
    horse_left_8 = visual.ImageStim(
        win=win,
        name='horse_left_8', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(-0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-5.0)
    horse_right_8 = visual.ImageStim(
        win=win,
        name='horse_right_8', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-6.0)
    response_indicator_3 = visual.ShapeStim(
        win=win, name='response_indicator_3',
        size=(0.05, 0.05), vertices='triangle',
        ori=0.0, pos=[0,0], draggable=False, anchor='center',
        lineWidth=1.0,
        colorSpace='rgb', lineColor='white', fillColor='white',
        opacity=1.0, depth=-7.0, interpolate=True)
    NumTrialRemaining_test_2 = visual.TextStim(win=win, name='NumTrialRemaining_test_2',
        text='',
        font='Open Sans',
        pos=(0, -0.4), draggable=False, height=0.04, wrapWidth=None, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-8.0);
    text_intro111 = visual.TextStim(win=win, name='text_intro111',
        text='Press left or right to make a prediction. ',
        font='Open Sans',
        pos=(0, 0.4), draggable=False, height=0.04, wrapWidth=0.9, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-9.0);
    # Run 'Begin Experiment' code from codetrainfeedback
    msg=' '
    opac= 0
    
    # --- Initialize components for Routine "testing_feedback" ---
    # Run 'Begin Experiment' code from code_test_feedback
    msg=''
    NumTrialRemaining_testfeedback = visual.TextStim(win=win, name='NumTrialRemaining_testfeedback',
        text='',
        font='Open Sans',
        pos=(0, -0.4), draggable=False, height=0.04, wrapWidth=None, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-1.0);
    response_indicator_4 = visual.ShapeStim(
        win=win, name='response_indicator_4',
        size=(0.05, 0.05), vertices='triangle',
        ori=0.0, pos=[0,0], draggable=False, anchor='center',
        lineWidth=1.0,
        colorSpace='rgb', lineColor='white', fillColor='white',
        opacity=1.0, depth=-2.0, interpolate=True)
    horse_left_9 = visual.ImageStim(
        win=win,
        name='horse_left_9', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(-0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-3.0)
    horse_right_9 = visual.ImageStim(
        win=win,
        name='horse_right_9', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(0.6, 0), draggable=False, size=(0.3, 0.3),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-4.0)
    key_resp_6 = keyboard.Keyboard(deviceName='defaultKeyboard')
    textintro1 = visual.TextStim(win=win, name='textintro1',
        text='Press space to proceed to the next trial. ',
        font='Open Sans',
        pos=(0, 0.4), draggable=False, height=0.04, wrapWidth=0.9, ori=0.0, 
        color=[1, 1, 1], colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-6.0);
    
    # --- Initialize components for Routine "End" ---
    text_end = visual.TextStim(win=win, name='text_end',
        text='',
        font='Arial',
        pos=(0, 0), draggable=False, height=0.05, wrapWidth=None, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=-1.0);
    key_resp_intro_10 = keyboard.Keyboard(deviceName='defaultKeyboard')
    
    # create some handy timers
    
    # global clock to track the time since experiment started
    if globalClock is None:
        # create a clock if not given one
        globalClock = core.Clock()
    if isinstance(globalClock, str):
        # if given a string, make a clock accoridng to it
        if globalClock == 'float':
            # get timestamps as a simple value
            globalClock = core.Clock(format='float')
        elif globalClock == 'iso':
            # get timestamps in ISO format
            globalClock = core.Clock(format='%Y-%m-%d_%H:%M:%S.%f%z')
        else:
            # get timestamps in a custom format
            globalClock = core.Clock(format=globalClock)
    if ioServer is not None:
        ioServer.syncClock(globalClock)
    logging.setDefaultClock(globalClock)
    if eyetracker is not None:
        eyetracker.enableEventReporting()
    # routine timer to track time remaining of each (possibly non-slip) routine
    routineTimer = core.Clock()
    win.flip()  # flip window to reset last flip timer
    # store the exact time the global clock started
    expInfo['expStart'] = data.getDateStr(
        format='%Y-%m-%d %Hh%M.%S.%f %z', fractionalSecondDigits=6
    )
    
    # --- Prepare to start Routine "risk_attitude_task_instruction" ---
    # create an object to store info about Routine risk_attitude_task_instruction
    risk_attitude_task_instruction = data.Routine(
        name='risk_attitude_task_instruction',
        components=[text_2, key_resp_4],
    )
    risk_attitude_task_instruction.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # create starting attributes for key_resp_4
    key_resp_4.keys = []
    key_resp_4.rt = []
    _key_resp_4_allKeys = []
    # store start times for risk_attitude_task_instruction
    risk_attitude_task_instruction.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    risk_attitude_task_instruction.tStart = globalClock.getTime(format='float')
    risk_attitude_task_instruction.status = STARTED
    thisExp.addData('risk_attitude_task_instruction.started', risk_attitude_task_instruction.tStart)
    risk_attitude_task_instruction.maxDuration = None
    # keep track of which components have finished
    risk_attitude_task_instructionComponents = risk_attitude_task_instruction.components
    for thisComponent in risk_attitude_task_instruction.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "risk_attitude_task_instruction" ---
    thisExp.currentRoutine = risk_attitude_task_instruction
    risk_attitude_task_instruction.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *text_2* updates
        
        # if text_2 is starting this frame...
        if text_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            text_2.frameNStart = frameN  # exact frame index
            text_2.tStart = t  # local t and not account for scr refresh
            text_2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(text_2, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'text_2.started')
            # update status
            text_2.status = STARTED
            text_2.setAutoDraw(True)
        
        # if text_2 is active this frame...
        if text_2.status == STARTED:
            # update params
            pass
        
        # *key_resp_4* updates
        waitOnFlip = False
        
        # if key_resp_4 is starting this frame...
        if key_resp_4.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            key_resp_4.frameNStart = frameN  # exact frame index
            key_resp_4.tStart = t  # local t and not account for scr refresh
            key_resp_4.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(key_resp_4, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'key_resp_4.started')
            # update status
            key_resp_4.status = STARTED
            # keyboard checking is just starting
            waitOnFlip = True
            win.callOnFlip(key_resp_4.clock.reset)  # t=0 on next screen flip
            win.callOnFlip(key_resp_4.clearEvents, eventType='keyboard')  # clear events on next screen flip
        if key_resp_4.status == STARTED and not waitOnFlip:
            theseKeys = key_resp_4.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
            _key_resp_4_allKeys.extend(theseKeys)
            if len(_key_resp_4_allKeys):
                key_resp_4.keys = _key_resp_4_allKeys[-1].name  # just the last key pressed
                key_resp_4.rt = _key_resp_4_allKeys[-1].rt
                key_resp_4.duration = _key_resp_4_allKeys[-1].duration
                # a response ends the routine
                continueRoutine = False
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=risk_attitude_task_instruction,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            risk_attitude_task_instruction.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if risk_attitude_task_instruction.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in risk_attitude_task_instruction.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "risk_attitude_task_instruction" ---
    for thisComponent in risk_attitude_task_instruction.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for risk_attitude_task_instruction
    risk_attitude_task_instruction.tStop = globalClock.getTime(format='float')
    risk_attitude_task_instruction.tStopRefresh = tThisFlipGlobal
    thisExp.addData('risk_attitude_task_instruction.stopped', risk_attitude_task_instruction.tStop)
    # check responses
    if key_resp_4.keys in ['', [], None]:  # No response was made
        key_resp_4.keys = None
    thisExp.addData('key_resp_4.keys',key_resp_4.keys)
    if key_resp_4.keys != None:  # we had a response
        thisExp.addData('key_resp_4.rt', key_resp_4.rt)
        thisExp.addData('key_resp_4.duration', key_resp_4.duration)
    thisExp.nextEntry()
    # the Routine "risk_attitude_task_instruction" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # set up handler to look after randomisation of conditions etc
    risk_trials = data.TrialHandler2(
        name='risk_trials',
        nReps=1.0, 
        method='random', 
        extraInfo=expInfo, 
        originPath=-1, 
        trialList=data.importConditions('risk_conditions.xlsx'), 
        seed=None, 
        isTrials=True, 
    )
    thisExp.addLoop(risk_trials)  # add the loop to the experiment
    thisRisk_trial = risk_trials.trialList[0]  # so we can initialise stimuli with some values
    # abbreviate parameter names if possible (e.g. rgb = thisRisk_trial.rgb)
    if thisRisk_trial != None:
        for paramName in thisRisk_trial:
            globals()[paramName] = thisRisk_trial[paramName]
    if thisSession is not None:
        # if running in a Session with a Liaison client, send data up to now
        thisSession.sendExperimentData()
    
    for thisRisk_trial in risk_trials:
        risk_trials.status = STARTED
        if hasattr(thisRisk_trial, 'status'):
            thisRisk_trial.status = STARTED
        currentLoop = risk_trials
        thisExp.timestampOnFlip(win, 'thisRow.t', format=globalClock.format)
        if thisSession is not None:
            # if running in a Session with a Liaison client, send data up to now
            thisSession.sendExperimentData()
        # abbreviate parameter names if possible (e.g. rgb = thisRisk_trial.rgb)
        if thisRisk_trial != None:
            for paramName in thisRisk_trial:
                globals()[paramName] = thisRisk_trial[paramName]
        
        # --- Prepare to start Routine "risk_task" ---
        # create an object to store info about Routine risk_task
        risk_task = data.Routine(
            name='risk_task',
            components=[key_resp_17, Header, Left_Option, text_4, Instructions, Response_Indicator],
        )
        risk_task.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        # create starting attributes for key_resp_17
        key_resp_17.keys = []
        key_resp_17.rt = []
        _key_resp_17_allKeys = []
        # Run 'Begin Routine' code from code_10
        import random
        certain_left = random.choice([True, False])
        if certain_left:
            left_text = "$" + str(certain_amount) + " for sure"
            right_text = "$" + str(gamble_amount) + " with a 50% chance"
        else:
            left_text = "$" + str(gamble_amount) + " with a 50% chance"
            right_text = "$" + str(certain_amount) + " for sure"
            
        response_made = False
        response_time = None
        x_pos_risk_response = 0
        risk_opac = 0
        Left_Option.setText(left_text)
        text_4.setText(right_text)
        # store start times for risk_task
        risk_task.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        risk_task.tStart = globalClock.getTime(format='float')
        risk_task.status = STARTED
        thisExp.addData('risk_task.started', risk_task.tStart)
        risk_task.maxDuration = None
        # keep track of which components have finished
        risk_taskComponents = risk_task.components
        for thisComponent in risk_task.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "risk_task" ---
        thisExp.currentRoutine = risk_task
        risk_task.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine:
            # if trial has changed, end Routine now
            if hasattr(thisRisk_trial, 'status') and thisRisk_trial.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            
            # *key_resp_17* updates
            waitOnFlip = False
            
            # if key_resp_17 is starting this frame...
            if key_resp_17.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                key_resp_17.frameNStart = frameN  # exact frame index
                key_resp_17.tStart = t  # local t and not account for scr refresh
                key_resp_17.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(key_resp_17, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'key_resp_17.started')
                # update status
                key_resp_17.status = STARTED
                # keyboard checking is just starting
                waitOnFlip = True
                win.callOnFlip(key_resp_17.clock.reset)  # t=0 on next screen flip
                win.callOnFlip(key_resp_17.clearEvents, eventType='keyboard')  # clear events on next screen flip
            if key_resp_17.status == STARTED and not waitOnFlip:
                theseKeys = key_resp_17.getKeys(keyList=['left','right'], ignoreKeys=["escape"], waitRelease=False)
                _key_resp_17_allKeys.extend(theseKeys)
                if len(_key_resp_17_allKeys):
                    key_resp_17.keys = _key_resp_17_allKeys[-1].name  # just the last key pressed
                    key_resp_17.rt = _key_resp_17_allKeys[-1].rt
                    key_resp_17.duration = _key_resp_17_allKeys[-1].duration
            # Run 'Each Frame' code from code_10
            if key_resp_17.keys and not response_made:
                response_made = True
                response_time = t
                x_pos_risk_response = -0.35 if key_resp_17.keys == 'left' else 0.35
                risk_opac = 1
            
            if response_made and t >= response_time + 1.0:
                continueRoutine = False
            
            # *Header* updates
            
            # if Header is starting this frame...
            if Header.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                Header.frameNStart = frameN  # exact frame index
                Header.tStart = t  # local t and not account for scr refresh
                Header.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(Header, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'Header.started')
                # update status
                Header.status = STARTED
                Header.setAutoDraw(True)
            
            # if Header is active this frame...
            if Header.status == STARTED:
                # update params
                pass
            
            # *Left_Option* updates
            
            # if Left_Option is starting this frame...
            if Left_Option.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                Left_Option.frameNStart = frameN  # exact frame index
                Left_Option.tStart = t  # local t and not account for scr refresh
                Left_Option.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(Left_Option, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'Left_Option.started')
                # update status
                Left_Option.status = STARTED
                Left_Option.setAutoDraw(True)
            
            # if Left_Option is active this frame...
            if Left_Option.status == STARTED:
                # update params
                pass
            
            # *text_4* updates
            
            # if text_4 is starting this frame...
            if text_4.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                text_4.frameNStart = frameN  # exact frame index
                text_4.tStart = t  # local t and not account for scr refresh
                text_4.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(text_4, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'text_4.started')
                # update status
                text_4.status = STARTED
                text_4.setAutoDraw(True)
            
            # if text_4 is active this frame...
            if text_4.status == STARTED:
                # update params
                pass
            
            # *Instructions* updates
            
            # if Instructions is starting this frame...
            if Instructions.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                Instructions.frameNStart = frameN  # exact frame index
                Instructions.tStart = t  # local t and not account for scr refresh
                Instructions.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(Instructions, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'Instructions.started')
                # update status
                Instructions.status = STARTED
                Instructions.setAutoDraw(True)
            
            # if Instructions is active this frame...
            if Instructions.status == STARTED:
                # update params
                pass
            
            # *Response_Indicator* updates
            
            # if Response_Indicator is starting this frame...
            if Response_Indicator.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                Response_Indicator.frameNStart = frameN  # exact frame index
                Response_Indicator.tStart = t  # local t and not account for scr refresh
                Response_Indicator.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(Response_Indicator, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'Response_Indicator.started')
                # update status
                Response_Indicator.status = STARTED
                Response_Indicator.setAutoDraw(True)
            
            # if Response_Indicator is active this frame...
            if Response_Indicator.status == STARTED:
                # update params
                Response_Indicator.setOpacity(risk_opac, log=False)
                Response_Indicator.setPos((x_pos_risk_response, -0.15), log=False)
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=risk_task,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                risk_task.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if risk_task.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in risk_task.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "risk_task" ---
        for thisComponent in risk_task.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for risk_task
        risk_task.tStop = globalClock.getTime(format='float')
        risk_task.tStopRefresh = tThisFlipGlobal
        thisExp.addData('risk_task.stopped', risk_task.tStop)
        # check responses
        if key_resp_17.keys in ['', [], None]:  # No response was made
            key_resp_17.keys = None
        risk_trials.addData('key_resp_17.keys',key_resp_17.keys)
        if key_resp_17.keys != None:  # we had a response
            risk_trials.addData('key_resp_17.rt', key_resp_17.rt)
            risk_trials.addData('key_resp_17.duration', key_resp_17.duration)
        # Run 'End Routine' code from code_10
        chose_certain = 1 if (key_resp_17.keys == 'left') == certain_left else 0
        risk_choices.append(chose_certain)
        risk_certain.append(certain_amount)
        risk_gamble.append(gamble_amount)
        risk_certain_left.append(1 if certain_left else 0)
        # the Routine "risk_task" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset()
        # mark thisRisk_trial as finished
        if hasattr(thisRisk_trial, 'status'):
            thisRisk_trial.status = FINISHED
        # if awaiting a pause, pause now
        if risk_trials.status == PAUSED:
            thisExp.status = PAUSED
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[globalClock], 
            )
            # once done pausing, restore running status
            risk_trials.status = STARTED
        thisExp.nextEntry()
        
    # completed 1.0 repeats of 'risk_trials'
    risk_trials.status = FINISHED
    
    if thisSession is not None:
        # if running in a Session with a Liaison client, send data up to now
        thisSession.sendExperimentData()
    
    # --- Prepare to start Routine "screening" ---
    # create an object to store info about Routine screening
    screening = data.Routine(
        name='screening',
        components=[text_screening],
    )
    screening.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # Run 'Begin Routine' code from code_11
    import math
    
    best_alpha = 0
    best_ll = -999999
    
    for a_int in range(1, 301):
        alpha = a_int / 100.0
        ll = 0
        for i in range(len(risk_choices)):
            v_certain = risk_certain[i] ** alpha
            v_gamble = 0.5 * (risk_gamble[i] ** alpha)
            diff = v_certain - v_gamble
            diff = max(-500, min(500, diff))
            p_certain = 1.0 / (1.0 + math.exp(-0.05 * diff))
            p_certain = max(0.001, min(0.999, p_certain))
            if risk_choices[i] == 1:
                ll += math.log(p_certain)
            else:
                ll += math.log(1.0 - p_certain)
        if ll > best_ll:
            best_ll = ll
            best_alpha = alpha
    
    thisExp.addData('crra_alpha', best_alpha)
    
    passed_screening = (best_alpha >= 0.3 and best_alpha <= 1.5)
    thisExp.addData('passed_screening', passed_screening)
    
    # store start times for screening
    screening.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    screening.tStart = globalClock.getTime(format='float')
    screening.status = STARTED
    thisExp.addData('screening.started', screening.tStart)
    screening.maxDuration = 0.5
    # keep track of which components have finished
    screeningComponents = screening.components
    for thisComponent in screening.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "screening" ---
    thisExp.currentRoutine = screening
    screening.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine and routineTimer.getTime() < 0.5:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        # is it time to end the Routine? (based on local clock)
        if tThisFlip > screening.maxDuration-frameTolerance:
            screening.maxDurationReached = True
            continueRoutine = False
        
        # *text_screening* updates
        
        # if text_screening is starting this frame...
        if text_screening.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            text_screening.frameNStart = frameN  # exact frame index
            text_screening.tStart = t  # local t and not account for scr refresh
            text_screening.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(text_screening, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'text_screening.started')
            # update status
            text_screening.status = STARTED
            text_screening.setAutoDraw(True)
        
        # if text_screening is active this frame...
        if text_screening.status == STARTED:
            # update params
            pass
        
        # if text_screening is stopping this frame...
        if text_screening.status == STARTED:
            # is it time to stop? (based on global clock, using actual start)
            if tThisFlipGlobal > text_screening.tStartRefresh + 0.5-frameTolerance:
                # keep track of stop time/frame for later
                text_screening.tStop = t  # not accounting for scr refresh
                text_screening.tStopRefresh = tThisFlipGlobal  # on global time
                text_screening.frameNStop = frameN  # exact frame index
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'text_screening.stopped')
                # update status
                text_screening.status = FINISHED
                text_screening.setAutoDraw(False)
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=screening,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            screening.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if screening.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in screening.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "screening" ---
    for thisComponent in screening.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for screening
    screening.tStop = globalClock.getTime(format='float')
    screening.tStopRefresh = tThisFlipGlobal
    thisExp.addData('screening.stopped', screening.tStop)
    # using non-slip timing so subtract the expected duration of this Routine (unless ended on request)
    if screening.maxDurationReached:
        routineTimer.addTime(-screening.maxDuration)
    elif screening.forceEnded:
        routineTimer.reset()
    else:
        routineTimer.addTime(-0.500000)
    thisExp.nextEntry()
    
    # --- Prepare to start Routine "screen_out" ---
    # create an object to store info about Routine screen_out
    screen_out = data.Routine(
        name='screen_out',
        components=[text_12],
    )
    screen_out.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # Run 'Begin Routine' code from code_12
    if passed_screening:
        continueRoutine = False
    # store start times for screen_out
    screen_out.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    screen_out.tStart = globalClock.getTime(format='float')
    screen_out.status = STARTED
    thisExp.addData('screen_out.started', screen_out.tStart)
    screen_out.maxDuration = None
    # keep track of which components have finished
    screen_outComponents = screen_out.components
    for thisComponent in screen_out.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "screen_out" ---
    thisExp.currentRoutine = screen_out
    screen_out.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine and routineTimer.getTime() < 3.0:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *text_12* updates
        
        # if text_12 is starting this frame...
        if text_12.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            text_12.frameNStart = frameN  # exact frame index
            text_12.tStart = t  # local t and not account for scr refresh
            text_12.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(text_12, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'text_12.started')
            # update status
            text_12.status = STARTED
            text_12.setAutoDraw(True)
        
        # if text_12 is active this frame...
        if text_12.status == STARTED:
            # update params
            pass
        
        # if text_12 is stopping this frame...
        if text_12.status == STARTED:
            # is it time to stop? (based on global clock, using actual start)
            if tThisFlipGlobal > text_12.tStartRefresh + 3.0-frameTolerance:
                # keep track of stop time/frame for later
                text_12.tStop = t  # not accounting for scr refresh
                text_12.tStopRefresh = tThisFlipGlobal  # on global time
                text_12.frameNStop = frameN  # exact frame index
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'text_12.stopped')
                # update status
                text_12.status = FINISHED
                text_12.setAutoDraw(False)
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=screen_out,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            screen_out.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if screen_out.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in screen_out.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "screen_out" ---
    for thisComponent in screen_out.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for screen_out
    screen_out.tStop = globalClock.getTime(format='float')
    screen_out.tStopRefresh = tThisFlipGlobal
    thisExp.addData('screen_out.stopped', screen_out.tStop)
    # Run 'End Routine' code from code_12
    if not passed_screening:
        core.quit()
    # using non-slip timing so subtract the expected duration of this Routine (unless ended on request)
    if screen_out.maxDurationReached:
        routineTimer.addTime(-screen_out.maxDuration)
    elif screen_out.forceEnded:
        routineTimer.reset()
    else:
        routineTimer.addTime(-3.000000)
    thisExp.nextEntry()
    
    # --- Prepare to start Routine "risk_to_main_bridge" ---
    # create an object to store info about Routine risk_to_main_bridge
    risk_to_main_bridge = data.Routine(
        name='risk_to_main_bridge',
        components=[text_risk_bridge, key_resp_bridge],
    )
    risk_to_main_bridge.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # create starting attributes for key_resp_bridge
    key_resp_bridge.keys = []
    key_resp_bridge.rt = []
    _key_resp_bridge_allKeys = []
    # store start times for risk_to_main_bridge
    risk_to_main_bridge.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    risk_to_main_bridge.tStart = globalClock.getTime(format='float')
    risk_to_main_bridge.status = STARTED
    thisExp.addData('risk_to_main_bridge.started', risk_to_main_bridge.tStart)
    risk_to_main_bridge.maxDuration = None
    # keep track of which components have finished
    risk_to_main_bridgeComponents = risk_to_main_bridge.components
    for thisComponent in risk_to_main_bridge.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "risk_to_main_bridge" ---
    thisExp.currentRoutine = risk_to_main_bridge
    risk_to_main_bridge.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1
        # update/draw components on each frame
        
        # *text_risk_bridge* updates
        if text_risk_bridge.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            text_risk_bridge.frameNStart = frameN
            text_risk_bridge.tStart = t
            text_risk_bridge.tStartRefresh = tThisFlipGlobal
            win.timeOnFlip(text_risk_bridge, 'tStartRefresh')
            thisExp.timestampOnFlip(win, 'text_risk_bridge.started')
            text_risk_bridge.status = STARTED
            text_risk_bridge.setAutoDraw(True)
        if text_risk_bridge.status == STARTED:
            pass
        
        # *key_resp_bridge* updates
        waitOnFlip = False
        if key_resp_bridge.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            key_resp_bridge.frameNStart = frameN
            key_resp_bridge.tStart = t
            key_resp_bridge.tStartRefresh = tThisFlipGlobal
            win.timeOnFlip(key_resp_bridge, 'tStartRefresh')
            thisExp.timestampOnFlip(win, 'key_resp_bridge.started')
            key_resp_bridge.status = STARTED
            waitOnFlip = True
            win.callOnFlip(key_resp_bridge.clock.reset)
            win.callOnFlip(key_resp_bridge.clearEvents, eventType='keyboard')
        if key_resp_bridge.status == STARTED and not waitOnFlip:
            theseKeys = key_resp_bridge.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
            _key_resp_bridge_allKeys.extend(theseKeys)
            if len(_key_resp_bridge_allKeys):
                key_resp_bridge.keys = _key_resp_bridge_allKeys[-1].name
                key_resp_bridge.rt = _key_resp_bridge_allKeys[-1].rt
                key_resp_bridge.duration = _key_resp_bridge_allKeys[-1].duration
                continueRoutine = False
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, win=win,
                timers=[routineTimer, globalClock],
                currentRoutine=risk_to_main_bridge,
            )
            continue
        if not continueRoutine:
            risk_to_main_bridge.forceEnded = routineForceEnded = True
        if risk_to_main_bridge.forceEnded or routineForceEnded:
            break
        continueRoutine = False
        for thisComponent in risk_to_main_bridge.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break
        if continueRoutine:
            win.flip()
    
    # --- Ending Routine "risk_to_main_bridge" ---
    for thisComponent in risk_to_main_bridge.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    risk_to_main_bridge.tStop = globalClock.getTime(format='float')
    risk_to_main_bridge.tStopRefresh = tThisFlipGlobal
    thisExp.addData('risk_to_main_bridge.stopped', risk_to_main_bridge.tStop)
    if key_resp_bridge.keys in ['', [], None]:
        key_resp_bridge.keys = None
    thisExp.addData('key_resp_bridge.keys', key_resp_bridge.keys)
    if key_resp_bridge.keys != None:
        thisExp.addData('key_resp_bridge.rt', key_resp_bridge.rt)
        thisExp.addData('key_resp_bridge.duration', key_resp_bridge.duration)
    thisExp.nextEntry()
    routineTimer.reset()
    
    # --- Prepare to start Routine "Intro" ---
    # create an object to store info about Routine Intro
    Intro = data.Routine(
        name='Intro',
        components=[text_intro, key_resp_intro],
    )
    Intro.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # create starting attributes for key_resp_intro
    key_resp_intro.keys = []
    key_resp_intro.rt = []
    _key_resp_intro_allKeys = []
    # store start times for Intro
    Intro.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    Intro.tStart = globalClock.getTime(format='float')
    Intro.status = STARTED
    thisExp.addData('Intro.started', Intro.tStart)
    Intro.maxDuration = None
    # keep track of which components have finished
    IntroComponents = Intro.components
    for thisComponent in Intro.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "Intro" ---
    thisExp.currentRoutine = Intro
    Intro.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *text_intro* updates
        
        # if text_intro is starting this frame...
        if text_intro.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            text_intro.frameNStart = frameN  # exact frame index
            text_intro.tStart = t  # local t and not account for scr refresh
            text_intro.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(text_intro, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'text_intro.started')
            # update status
            text_intro.status = STARTED
            text_intro.setAutoDraw(True)
        
        # if text_intro is active this frame...
        if text_intro.status == STARTED:
            # update params
            pass
        
        # *key_resp_intro* updates
        waitOnFlip = False
        
        # if key_resp_intro is starting this frame...
        if key_resp_intro.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            key_resp_intro.frameNStart = frameN  # exact frame index
            key_resp_intro.tStart = t  # local t and not account for scr refresh
            key_resp_intro.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(key_resp_intro, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'key_resp_intro.started')
            # update status
            key_resp_intro.status = STARTED
            # keyboard checking is just starting
            waitOnFlip = True
            win.callOnFlip(key_resp_intro.clock.reset)  # t=0 on next screen flip
            win.callOnFlip(key_resp_intro.clearEvents, eventType='keyboard')  # clear events on next screen flip
        if key_resp_intro.status == STARTED and not waitOnFlip:
            theseKeys = key_resp_intro.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
            _key_resp_intro_allKeys.extend(theseKeys)
            if len(_key_resp_intro_allKeys):
                key_resp_intro.keys = _key_resp_intro_allKeys[-1].name  # just the last key pressed
                key_resp_intro.rt = _key_resp_intro_allKeys[-1].rt
                key_resp_intro.duration = _key_resp_intro_allKeys[-1].duration
                # a response ends the routine
                continueRoutine = False
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=Intro,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            Intro.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if Intro.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in Intro.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "Intro" ---
    for thisComponent in Intro.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for Intro
    Intro.tStop = globalClock.getTime(format='float')
    Intro.tStopRefresh = tThisFlipGlobal
    thisExp.addData('Intro.stopped', Intro.tStop)
    # check responses
    if key_resp_intro.keys in ['', [], None]:  # No response was made
        key_resp_intro.keys = None
    thisExp.addData('key_resp_intro.keys',key_resp_intro.keys)
    if key_resp_intro.keys != None:  # we had a response
        thisExp.addData('key_resp_intro.rt', key_resp_intro.rt)
        thisExp.addData('key_resp_intro.duration', key_resp_intro.duration)
    thisExp.nextEntry()
    # the Routine "Intro" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # --- Prepare to start Routine "Intro_2" ---
    # create an object to store info about Routine Intro_2
    Intro_2 = data.Routine(
        name='Intro_2',
        components=[text_intro_2, horse_left_2, horse_right_2, shape1_img_intro, shape2_img_intro, shape3_img_intro, shape4_img_intro, key_resp_intro_2],
    )
    Intro_2.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    horse_left_2.setImage('task/stimuli/horses/' + color_dict[left_distr] + '.png')
    horse_right_2.setImage('task/stimuli/horses/' + color_dict[right_distr] + '.png')
    shape1_img_intro.setPos((x_loc_shape_1, -0.3))
    shape1_img_intro.setImage('task/stimuli/shapes/' + shape_1 + '.png')
    shape2_img_intro.setPos((x_loc_shape_2, -0.3))
    shape2_img_intro.setImage('task/stimuli/shapes/' + shape_2 + '.png')
    shape3_img_intro.setPos((x_loc_shape_3, -0.3))
    shape3_img_intro.setImage('task/stimuli/shapes/' + shape_3 + '.png')
    shape4_img_intro.setPos((x_loc_shape_4, -0.3))
    shape4_img_intro.setImage('task/stimuli/shapes/' + shape_4 + '.png')
    # create starting attributes for key_resp_intro_2
    key_resp_intro_2.keys = []
    key_resp_intro_2.rt = []
    _key_resp_intro_2_allKeys = []
    # store start times for Intro_2
    Intro_2.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    Intro_2.tStart = globalClock.getTime(format='float')
    Intro_2.status = STARTED
    thisExp.addData('Intro_2.started', Intro_2.tStart)
    Intro_2.maxDuration = None
    # keep track of which components have finished
    Intro_2Components = Intro_2.components
    for thisComponent in Intro_2.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "Intro_2" ---
    thisExp.currentRoutine = Intro_2
    Intro_2.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *text_intro_2* updates
        
        # if text_intro_2 is starting this frame...
        if text_intro_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            text_intro_2.frameNStart = frameN  # exact frame index
            text_intro_2.tStart = t  # local t and not account for scr refresh
            text_intro_2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(text_intro_2, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'text_intro_2.started')
            # update status
            text_intro_2.status = STARTED
            text_intro_2.setAutoDraw(True)
        
        # if text_intro_2 is active this frame...
        if text_intro_2.status == STARTED:
            # update params
            pass
        
        # *horse_left_2* updates
        
        # if horse_left_2 is starting this frame...
        if horse_left_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            horse_left_2.frameNStart = frameN  # exact frame index
            horse_left_2.tStart = t  # local t and not account for scr refresh
            horse_left_2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(horse_left_2, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'horse_left_2.started')
            # update status
            horse_left_2.status = STARTED
            horse_left_2.setAutoDraw(True)
        
        # if horse_left_2 is active this frame...
        if horse_left_2.status == STARTED:
            # update params
            pass
        
        # *horse_right_2* updates
        
        # if horse_right_2 is starting this frame...
        if horse_right_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            horse_right_2.frameNStart = frameN  # exact frame index
            horse_right_2.tStart = t  # local t and not account for scr refresh
            horse_right_2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(horse_right_2, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'horse_right_2.started')
            # update status
            horse_right_2.status = STARTED
            horse_right_2.setAutoDraw(True)
        
        # if horse_right_2 is active this frame...
        if horse_right_2.status == STARTED:
            # update params
            pass
        
        # *shape1_img_intro* updates
        
        # if shape1_img_intro is starting this frame...
        if shape1_img_intro.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape1_img_intro.frameNStart = frameN  # exact frame index
            shape1_img_intro.tStart = t  # local t and not account for scr refresh
            shape1_img_intro.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape1_img_intro, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape1_img_intro.started')
            # update status
            shape1_img_intro.status = STARTED
            shape1_img_intro.setAutoDraw(True)
        
        # if shape1_img_intro is active this frame...
        if shape1_img_intro.status == STARTED:
            # update params
            pass
        
        # *shape2_img_intro* updates
        
        # if shape2_img_intro is starting this frame...
        if shape2_img_intro.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape2_img_intro.frameNStart = frameN  # exact frame index
            shape2_img_intro.tStart = t  # local t and not account for scr refresh
            shape2_img_intro.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape2_img_intro, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape2_img_intro.started')
            # update status
            shape2_img_intro.status = STARTED
            shape2_img_intro.setAutoDraw(True)
        
        # if shape2_img_intro is active this frame...
        if shape2_img_intro.status == STARTED:
            # update params
            pass
        
        # *shape3_img_intro* updates
        
        # if shape3_img_intro is starting this frame...
        if shape3_img_intro.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape3_img_intro.frameNStart = frameN  # exact frame index
            shape3_img_intro.tStart = t  # local t and not account for scr refresh
            shape3_img_intro.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape3_img_intro, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape3_img_intro.started')
            # update status
            shape3_img_intro.status = STARTED
            shape3_img_intro.setAutoDraw(True)
        
        # if shape3_img_intro is active this frame...
        if shape3_img_intro.status == STARTED:
            # update params
            pass
        
        # *shape4_img_intro* updates
        
        # if shape4_img_intro is starting this frame...
        if shape4_img_intro.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape4_img_intro.frameNStart = frameN  # exact frame index
            shape4_img_intro.tStart = t  # local t and not account for scr refresh
            shape4_img_intro.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape4_img_intro, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape4_img_intro.started')
            # update status
            shape4_img_intro.status = STARTED
            shape4_img_intro.setAutoDraw(True)
        
        # if shape4_img_intro is active this frame...
        if shape4_img_intro.status == STARTED:
            # update params
            pass
        
        # *key_resp_intro_2* updates
        waitOnFlip = False
        
        # if key_resp_intro_2 is starting this frame...
        if key_resp_intro_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            key_resp_intro_2.frameNStart = frameN  # exact frame index
            key_resp_intro_2.tStart = t  # local t and not account for scr refresh
            key_resp_intro_2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(key_resp_intro_2, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'key_resp_intro_2.started')
            # update status
            key_resp_intro_2.status = STARTED
            # keyboard checking is just starting
            waitOnFlip = True
            win.callOnFlip(key_resp_intro_2.clock.reset)  # t=0 on next screen flip
            win.callOnFlip(key_resp_intro_2.clearEvents, eventType='keyboard')  # clear events on next screen flip
        if key_resp_intro_2.status == STARTED and not waitOnFlip:
            theseKeys = key_resp_intro_2.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
            _key_resp_intro_2_allKeys.extend(theseKeys)
            if len(_key_resp_intro_2_allKeys):
                key_resp_intro_2.keys = _key_resp_intro_2_allKeys[-1].name  # just the last key pressed
                key_resp_intro_2.rt = _key_resp_intro_2_allKeys[-1].rt
                key_resp_intro_2.duration = _key_resp_intro_2_allKeys[-1].duration
                # a response ends the routine
                continueRoutine = False
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=Intro_2,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            Intro_2.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if Intro_2.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in Intro_2.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "Intro_2" ---
    for thisComponent in Intro_2.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for Intro_2
    Intro_2.tStop = globalClock.getTime(format='float')
    Intro_2.tStopRefresh = tThisFlipGlobal
    thisExp.addData('Intro_2.stopped', Intro_2.tStop)
    # check responses
    if key_resp_intro_2.keys in ['', [], None]:  # No response was made
        key_resp_intro_2.keys = None
    thisExp.addData('key_resp_intro_2.keys',key_resp_intro_2.keys)
    if key_resp_intro_2.keys != None:  # we had a response
        thisExp.addData('key_resp_intro_2.rt', key_resp_intro_2.rt)
        thisExp.addData('key_resp_intro_2.duration', key_resp_intro_2.duration)
    thisExp.nextEntry()
    # the Routine "Intro_2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # --- Prepare to start Routine "Intro_dist1" ---
    # create an object to store info about Routine Intro_dist1
    Intro_dist1 = data.Routine(
        name='Intro_dist1',
        components=[horse_left_15, key_resp_intro_6, text_intro_14, horse_right_16, shape3_img_intro_new, shape4_img_intro_new],
    )
    Intro_dist1.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # Run 'Begin Routine' code from adj_opac_1
    if location_dict[1]  == "left":
        opac_left = 1;
        opac_right = 0;
    else:
        opac_left = 0;
        opac_right = 1;
    horse_left_15.setOpacity(opac_left)
    horse_left_15.setImage('task/stimuli/horses/' + color_dict[left_distr] + '.png')
    # create starting attributes for key_resp_intro_6
    key_resp_intro_6.keys = []
    key_resp_intro_6.rt = []
    _key_resp_intro_6_allKeys = []
    text_intro_14.setText('The ' + shape_4 + ' card is a strong indicator that the ' + color_dict[1] + ' horse is going to win. The ' + shape_3 + ' card is also an indicator that the ' + color_dict[1] + ' horse is going to win, but is not as strong of an indicator as the ' + shape_4 + ' card. Press the space key to continue.' 
    
    
    )
    horse_right_16.setOpacity(opac_right)
    horse_right_16.setImage('task/stimuli/horses/' + color_dict[right_distr] + '.png')
    shape3_img_intro_new.setPos((x_loc_shape_3, -0.3))
    shape3_img_intro_new.setImage('task/stimuli/shapes/' + shape_3 + '.png')
    shape4_img_intro_new.setPos((x_loc_shape_4, -0.3))
    shape4_img_intro_new.setImage('task/stimuli/shapes/' + shape_4 + '.png')
    # store start times for Intro_dist1
    Intro_dist1.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    Intro_dist1.tStart = globalClock.getTime(format='float')
    Intro_dist1.status = STARTED
    thisExp.addData('Intro_dist1.started', Intro_dist1.tStart)
    Intro_dist1.maxDuration = None
    # keep track of which components have finished
    Intro_dist1Components = Intro_dist1.components
    for thisComponent in Intro_dist1.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "Intro_dist1" ---
    thisExp.currentRoutine = Intro_dist1
    Intro_dist1.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *horse_left_15* updates
        
        # if horse_left_15 is starting this frame...
        if horse_left_15.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            horse_left_15.frameNStart = frameN  # exact frame index
            horse_left_15.tStart = t  # local t and not account for scr refresh
            horse_left_15.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(horse_left_15, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'horse_left_15.started')
            # update status
            horse_left_15.status = STARTED
            horse_left_15.setAutoDraw(True)
        
        # if horse_left_15 is active this frame...
        if horse_left_15.status == STARTED:
            # update params
            pass
        
        # *key_resp_intro_6* updates
        waitOnFlip = False
        
        # if key_resp_intro_6 is starting this frame...
        if key_resp_intro_6.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            key_resp_intro_6.frameNStart = frameN  # exact frame index
            key_resp_intro_6.tStart = t  # local t and not account for scr refresh
            key_resp_intro_6.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(key_resp_intro_6, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'key_resp_intro_6.started')
            # update status
            key_resp_intro_6.status = STARTED
            # keyboard checking is just starting
            waitOnFlip = True
            win.callOnFlip(key_resp_intro_6.clock.reset)  # t=0 on next screen flip
            win.callOnFlip(key_resp_intro_6.clearEvents, eventType='keyboard')  # clear events on next screen flip
        if key_resp_intro_6.status == STARTED and not waitOnFlip:
            theseKeys = key_resp_intro_6.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
            _key_resp_intro_6_allKeys.extend(theseKeys)
            if len(_key_resp_intro_6_allKeys):
                key_resp_intro_6.keys = _key_resp_intro_6_allKeys[-1].name  # just the last key pressed
                key_resp_intro_6.rt = _key_resp_intro_6_allKeys[-1].rt
                key_resp_intro_6.duration = _key_resp_intro_6_allKeys[-1].duration
                # a response ends the routine
                continueRoutine = False
        
        # *text_intro_14* updates
        
        # if text_intro_14 is starting this frame...
        if text_intro_14.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            text_intro_14.frameNStart = frameN  # exact frame index
            text_intro_14.tStart = t  # local t and not account for scr refresh
            text_intro_14.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(text_intro_14, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'text_intro_14.started')
            # update status
            text_intro_14.status = STARTED
            text_intro_14.setAutoDraw(True)
        
        # if text_intro_14 is active this frame...
        if text_intro_14.status == STARTED:
            # update params
            pass
        
        # *horse_right_16* updates
        
        # if horse_right_16 is starting this frame...
        if horse_right_16.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            horse_right_16.frameNStart = frameN  # exact frame index
            horse_right_16.tStart = t  # local t and not account for scr refresh
            horse_right_16.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(horse_right_16, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'horse_right_16.started')
            # update status
            horse_right_16.status = STARTED
            horse_right_16.setAutoDraw(True)
        
        # if horse_right_16 is active this frame...
        if horse_right_16.status == STARTED:
            # update params
            pass
        
        # *shape3_img_intro_new* updates
        
        # if shape3_img_intro_new is starting this frame...
        if shape3_img_intro_new.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape3_img_intro_new.frameNStart = frameN  # exact frame index
            shape3_img_intro_new.tStart = t  # local t and not account for scr refresh
            shape3_img_intro_new.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape3_img_intro_new, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape3_img_intro_new.started')
            # update status
            shape3_img_intro_new.status = STARTED
            shape3_img_intro_new.setAutoDraw(True)
        
        # if shape3_img_intro_new is active this frame...
        if shape3_img_intro_new.status == STARTED:
            # update params
            pass
        
        # *shape4_img_intro_new* updates
        
        # if shape4_img_intro_new is starting this frame...
        if shape4_img_intro_new.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape4_img_intro_new.frameNStart = frameN  # exact frame index
            shape4_img_intro_new.tStart = t  # local t and not account for scr refresh
            shape4_img_intro_new.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape4_img_intro_new, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape4_img_intro_new.started')
            # update status
            shape4_img_intro_new.status = STARTED
            shape4_img_intro_new.setAutoDraw(True)
        
        # if shape4_img_intro_new is active this frame...
        if shape4_img_intro_new.status == STARTED:
            # update params
            pass
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=Intro_dist1,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            Intro_dist1.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if Intro_dist1.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in Intro_dist1.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "Intro_dist1" ---
    for thisComponent in Intro_dist1.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for Intro_dist1
    Intro_dist1.tStop = globalClock.getTime(format='float')
    Intro_dist1.tStopRefresh = tThisFlipGlobal
    thisExp.addData('Intro_dist1.stopped', Intro_dist1.tStop)
    # check responses
    if key_resp_intro_6.keys in ['', [], None]:  # No response was made
        key_resp_intro_6.keys = None
    thisExp.addData('key_resp_intro_6.keys',key_resp_intro_6.keys)
    if key_resp_intro_6.keys != None:  # we had a response
        thisExp.addData('key_resp_intro_6.rt', key_resp_intro_6.rt)
        thisExp.addData('key_resp_intro_6.duration', key_resp_intro_6.duration)
    thisExp.nextEntry()
    # the Routine "Intro_dist1" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # --- Prepare to start Routine "Intro_dist2" ---
    # create an object to store info about Routine Intro_dist2
    Intro_dist2 = data.Routine(
        name='Intro_dist2',
        components=[horse_right_15, key_resp_intro_7, text_intro_15, horse_left_16, shape1_img_intro_new, shape2_img_intro_new],
    )
    Intro_dist2.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # Run 'Begin Routine' code from adj_opac
    if location_dict[2]  == "left":
        opac_left = 1;
        opac_right = 0;
    else:
        opac_left = 0;
        opac_right = 1;
    horse_right_15.setOpacity(opac_right)
    horse_right_15.setImage('task/stimuli/horses/' + color_dict[right_distr] + '.png')
    # create starting attributes for key_resp_intro_7
    key_resp_intro_7.keys = []
    key_resp_intro_7.rt = []
    _key_resp_intro_7_allKeys = []
    text_intro_15.setText('The ' + shape_1 + ' card is a strong indicator that the ' + color_dict[2] + ' horse is going to win. The ' + shape_2 + ' card is also an indicator that the ' + color_dict[2] + ' horse is going to win, but is not as strong of an indicator as the ' + shape_1 + ' card. Press the space key to continue.' 
    )
    horse_left_16.setOpacity(opac_left)
    horse_left_16.setImage('task/stimuli/horses/' + color_dict[left_distr] + '.png')
    shape1_img_intro_new.setPos((x_loc_shape_1, -0.3))
    shape1_img_intro_new.setImage('task/stimuli/shapes/' + shape_1 + '.png')
    shape2_img_intro_new.setPos((x_loc_shape_2, -0.3))
    shape2_img_intro_new.setImage('task/stimuli/shapes/' + shape_2 + '.png')
    # store start times for Intro_dist2
    Intro_dist2.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    Intro_dist2.tStart = globalClock.getTime(format='float')
    Intro_dist2.status = STARTED
    thisExp.addData('Intro_dist2.started', Intro_dist2.tStart)
    Intro_dist2.maxDuration = None
    # keep track of which components have finished
    Intro_dist2Components = Intro_dist2.components
    for thisComponent in Intro_dist2.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "Intro_dist2" ---
    thisExp.currentRoutine = Intro_dist2
    Intro_dist2.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *horse_right_15* updates
        
        # if horse_right_15 is starting this frame...
        if horse_right_15.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            horse_right_15.frameNStart = frameN  # exact frame index
            horse_right_15.tStart = t  # local t and not account for scr refresh
            horse_right_15.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(horse_right_15, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'horse_right_15.started')
            # update status
            horse_right_15.status = STARTED
            horse_right_15.setAutoDraw(True)
        
        # if horse_right_15 is active this frame...
        if horse_right_15.status == STARTED:
            # update params
            pass
        
        # *key_resp_intro_7* updates
        waitOnFlip = False
        
        # if key_resp_intro_7 is starting this frame...
        if key_resp_intro_7.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            key_resp_intro_7.frameNStart = frameN  # exact frame index
            key_resp_intro_7.tStart = t  # local t and not account for scr refresh
            key_resp_intro_7.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(key_resp_intro_7, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'key_resp_intro_7.started')
            # update status
            key_resp_intro_7.status = STARTED
            # keyboard checking is just starting
            waitOnFlip = True
            win.callOnFlip(key_resp_intro_7.clock.reset)  # t=0 on next screen flip
            win.callOnFlip(key_resp_intro_7.clearEvents, eventType='keyboard')  # clear events on next screen flip
        if key_resp_intro_7.status == STARTED and not waitOnFlip:
            theseKeys = key_resp_intro_7.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
            _key_resp_intro_7_allKeys.extend(theseKeys)
            if len(_key_resp_intro_7_allKeys):
                key_resp_intro_7.keys = _key_resp_intro_7_allKeys[-1].name  # just the last key pressed
                key_resp_intro_7.rt = _key_resp_intro_7_allKeys[-1].rt
                key_resp_intro_7.duration = _key_resp_intro_7_allKeys[-1].duration
                # a response ends the routine
                continueRoutine = False
        
        # *text_intro_15* updates
        
        # if text_intro_15 is starting this frame...
        if text_intro_15.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            text_intro_15.frameNStart = frameN  # exact frame index
            text_intro_15.tStart = t  # local t and not account for scr refresh
            text_intro_15.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(text_intro_15, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'text_intro_15.started')
            # update status
            text_intro_15.status = STARTED
            text_intro_15.setAutoDraw(True)
        
        # if text_intro_15 is active this frame...
        if text_intro_15.status == STARTED:
            # update params
            pass
        
        # *horse_left_16* updates
        
        # if horse_left_16 is starting this frame...
        if horse_left_16.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            horse_left_16.frameNStart = frameN  # exact frame index
            horse_left_16.tStart = t  # local t and not account for scr refresh
            horse_left_16.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(horse_left_16, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'horse_left_16.started')
            # update status
            horse_left_16.status = STARTED
            horse_left_16.setAutoDraw(True)
        
        # if horse_left_16 is active this frame...
        if horse_left_16.status == STARTED:
            # update params
            pass
        
        # *shape1_img_intro_new* updates
        
        # if shape1_img_intro_new is starting this frame...
        if shape1_img_intro_new.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape1_img_intro_new.frameNStart = frameN  # exact frame index
            shape1_img_intro_new.tStart = t  # local t and not account for scr refresh
            shape1_img_intro_new.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape1_img_intro_new, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape1_img_intro_new.started')
            # update status
            shape1_img_intro_new.status = STARTED
            shape1_img_intro_new.setAutoDraw(True)
        
        # if shape1_img_intro_new is active this frame...
        if shape1_img_intro_new.status == STARTED:
            # update params
            pass
        
        # *shape2_img_intro_new* updates
        
        # if shape2_img_intro_new is starting this frame...
        if shape2_img_intro_new.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape2_img_intro_new.frameNStart = frameN  # exact frame index
            shape2_img_intro_new.tStart = t  # local t and not account for scr refresh
            shape2_img_intro_new.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape2_img_intro_new, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape2_img_intro_new.started')
            # update status
            shape2_img_intro_new.status = STARTED
            shape2_img_intro_new.setAutoDraw(True)
        
        # if shape2_img_intro_new is active this frame...
        if shape2_img_intro_new.status == STARTED:
            # update params
            pass
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=Intro_dist2,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            Intro_dist2.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if Intro_dist2.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in Intro_dist2.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "Intro_dist2" ---
    for thisComponent in Intro_dist2.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for Intro_dist2
    Intro_dist2.tStop = globalClock.getTime(format='float')
    Intro_dist2.tStopRefresh = tThisFlipGlobal
    thisExp.addData('Intro_dist2.stopped', Intro_dist2.tStop)
    # check responses
    if key_resp_intro_7.keys in ['', [], None]:  # No response was made
        key_resp_intro_7.keys = None
    thisExp.addData('key_resp_intro_7.keys',key_resp_intro_7.keys)
    if key_resp_intro_7.keys != None:  # we had a response
        thisExp.addData('key_resp_intro_7.rt', key_resp_intro_7.rt)
        thisExp.addData('key_resp_intro_7.duration', key_resp_intro_7.duration)
    thisExp.nextEntry()
    # the Routine "Intro_dist2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # --- Prepare to start Routine "Intro_4" ---
    # create an object to store info about Routine Intro_4
    Intro_4 = data.Routine(
        name='Intro_4',
        components=[text_intro_5, horse_left_10, horse_right_10, key_resp_demo, shape1_img_demo, shape2_img_demo, shape3_img_demo, shape4_img_demo, shape5_img_demo, text_intro_7],
    )
    Intro_4.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    horse_left_10.setImage('task/stimuli/horses/' + color_dict[left_distr] + '.png')
    horse_right_10.setImage('task/stimuli/horses/' + color_dict[right_distr] + '.png')
    # create starting attributes for key_resp_demo
    key_resp_demo.keys = []
    key_resp_demo.rt = []
    _key_resp_demo_allKeys = []
    shape1_img_demo.setPos((place1[0], place1[1]))
    shape1_img_demo.setSize((size[0], size[1]))
    shape1_img_demo.setImage('task/stimuli/shapes/' + shape_2 + '.png')
    shape2_img_demo.setPos((place2[0], place2[1]))
    shape2_img_demo.setSize((size[0], size[1]))
    shape2_img_demo.setImage('task/stimuli/shapes/' + shape_3 + '.png')
    shape3_img_demo.setPos((place3[0], place3[1]))
    shape3_img_demo.setSize((size[0], size[1]))
    shape3_img_demo.setImage('task/stimuli/shapes/' + shape_1 + '.png')
    shape4_img_demo.setPos((place4[0], place4[1]))
    shape4_img_demo.setSize((size[0], size[1]))
    shape4_img_demo.setImage('task/stimuli/shapes/' + shape_1 + '.png')
    shape5_img_demo.setPos((place5[0], place5[1]))
    shape5_img_demo.setSize((size[0], size[1]))
    shape5_img_demo.setImage('task/stimuli/shapes/' + shape_2 + '.png')
    # Run 'Begin Routine' code from demo_response
    x_pos_demo_response = 0
    
    if location_dict[2] == "left":
        x_pos_demo_medal = -0.6
        x_pos_demo_flipped = 0.6
    else:
        x_pos_demo_medal = 0.6
        x_pos_demo_flipped = -0.6
    
    
    
    # store start times for Intro_4
    Intro_4.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    Intro_4.tStart = globalClock.getTime(format='float')
    Intro_4.status = STARTED
    thisExp.addData('Intro_4.started', Intro_4.tStart)
    Intro_4.maxDuration = None
    # keep track of which components have finished
    Intro_4Components = Intro_4.components
    for thisComponent in Intro_4.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "Intro_4" ---
    thisExp.currentRoutine = Intro_4
    Intro_4.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *text_intro_5* updates
        
        # if text_intro_5 is starting this frame...
        if text_intro_5.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            text_intro_5.frameNStart = frameN  # exact frame index
            text_intro_5.tStart = t  # local t and not account for scr refresh
            text_intro_5.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(text_intro_5, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'text_intro_5.started')
            # update status
            text_intro_5.status = STARTED
            text_intro_5.setAutoDraw(True)
        
        # if text_intro_5 is active this frame...
        if text_intro_5.status == STARTED:
            # update params
            pass
        
        # *horse_left_10* updates
        
        # if horse_left_10 is starting this frame...
        if horse_left_10.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            horse_left_10.frameNStart = frameN  # exact frame index
            horse_left_10.tStart = t  # local t and not account for scr refresh
            horse_left_10.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(horse_left_10, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'horse_left_10.started')
            # update status
            horse_left_10.status = STARTED
            horse_left_10.setAutoDraw(True)
        
        # if horse_left_10 is active this frame...
        if horse_left_10.status == STARTED:
            # update params
            pass
        
        # *horse_right_10* updates
        
        # if horse_right_10 is starting this frame...
        if horse_right_10.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            horse_right_10.frameNStart = frameN  # exact frame index
            horse_right_10.tStart = t  # local t and not account for scr refresh
            horse_right_10.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(horse_right_10, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'horse_right_10.started')
            # update status
            horse_right_10.status = STARTED
            horse_right_10.setAutoDraw(True)
        
        # if horse_right_10 is active this frame...
        if horse_right_10.status == STARTED:
            # update params
            pass
        
        # *key_resp_demo* updates
        waitOnFlip = False
        
        # if key_resp_demo is starting this frame...
        if key_resp_demo.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            key_resp_demo.frameNStart = frameN  # exact frame index
            key_resp_demo.tStart = t  # local t and not account for scr refresh
            key_resp_demo.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(key_resp_demo, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'key_resp_demo.started')
            # update status
            key_resp_demo.status = STARTED
            # keyboard checking is just starting
            waitOnFlip = True
            win.callOnFlip(key_resp_demo.clock.reset)  # t=0 on next screen flip
            win.callOnFlip(key_resp_demo.clearEvents, eventType='keyboard')  # clear events on next screen flip
        if key_resp_demo.status == STARTED and not waitOnFlip:
            theseKeys = key_resp_demo.getKeys(keyList=['left', 'right'], ignoreKeys=["escape"], waitRelease=False)
            _key_resp_demo_allKeys.extend(theseKeys)
            if len(_key_resp_demo_allKeys):
                key_resp_demo.keys = _key_resp_demo_allKeys[-1].name  # just the last key pressed
                key_resp_demo.rt = _key_resp_demo_allKeys[-1].rt
                key_resp_demo.duration = _key_resp_demo_allKeys[-1].duration
                # a response ends the routine
                continueRoutine = False
        
        # *shape1_img_demo* updates
        
        # if shape1_img_demo is starting this frame...
        if shape1_img_demo.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape1_img_demo.frameNStart = frameN  # exact frame index
            shape1_img_demo.tStart = t  # local t and not account for scr refresh
            shape1_img_demo.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape1_img_demo, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape1_img_demo.started')
            # update status
            shape1_img_demo.status = STARTED
            shape1_img_demo.setAutoDraw(True)
        
        # if shape1_img_demo is active this frame...
        if shape1_img_demo.status == STARTED:
            # update params
            pass
        
        # *shape2_img_demo* updates
        
        # if shape2_img_demo is starting this frame...
        if shape2_img_demo.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape2_img_demo.frameNStart = frameN  # exact frame index
            shape2_img_demo.tStart = t  # local t and not account for scr refresh
            shape2_img_demo.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape2_img_demo, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape2_img_demo.started')
            # update status
            shape2_img_demo.status = STARTED
            shape2_img_demo.setAutoDraw(True)
        
        # if shape2_img_demo is active this frame...
        if shape2_img_demo.status == STARTED:
            # update params
            pass
        
        # *shape3_img_demo* updates
        
        # if shape3_img_demo is starting this frame...
        if shape3_img_demo.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape3_img_demo.frameNStart = frameN  # exact frame index
            shape3_img_demo.tStart = t  # local t and not account for scr refresh
            shape3_img_demo.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape3_img_demo, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape3_img_demo.started')
            # update status
            shape3_img_demo.status = STARTED
            shape3_img_demo.setAutoDraw(True)
        
        # if shape3_img_demo is active this frame...
        if shape3_img_demo.status == STARTED:
            # update params
            pass
        
        # *shape4_img_demo* updates
        
        # if shape4_img_demo is starting this frame...
        if shape4_img_demo.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape4_img_demo.frameNStart = frameN  # exact frame index
            shape4_img_demo.tStart = t  # local t and not account for scr refresh
            shape4_img_demo.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape4_img_demo, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape4_img_demo.started')
            # update status
            shape4_img_demo.status = STARTED
            shape4_img_demo.setAutoDraw(True)
        
        # if shape4_img_demo is active this frame...
        if shape4_img_demo.status == STARTED:
            # update params
            pass
        
        # *shape5_img_demo* updates
        
        # if shape5_img_demo is starting this frame...
        if shape5_img_demo.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape5_img_demo.frameNStart = frameN  # exact frame index
            shape5_img_demo.tStart = t  # local t and not account for scr refresh
            shape5_img_demo.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape5_img_demo, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape5_img_demo.started')
            # update status
            shape5_img_demo.status = STARTED
            shape5_img_demo.setAutoDraw(True)
        
        # if shape5_img_demo is active this frame...
        if shape5_img_demo.status == STARTED:
            # update params
            pass
        
        # *text_intro_7* updates
        
        # if text_intro_7 is starting this frame...
        if text_intro_7.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            text_intro_7.frameNStart = frameN  # exact frame index
            text_intro_7.tStart = t  # local t and not account for scr refresh
            text_intro_7.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(text_intro_7, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'text_intro_7.started')
            # update status
            text_intro_7.status = STARTED
            text_intro_7.setAutoDraw(True)
        
        # if text_intro_7 is active this frame...
        if text_intro_7.status == STARTED:
            # update params
            pass
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=Intro_4,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            Intro_4.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if Intro_4.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in Intro_4.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "Intro_4" ---
    for thisComponent in Intro_4.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for Intro_4
    Intro_4.tStop = globalClock.getTime(format='float')
    Intro_4.tStopRefresh = tThisFlipGlobal
    thisExp.addData('Intro_4.stopped', Intro_4.tStop)
    # check responses
    if key_resp_demo.keys in ['', [], None]:  # No response was made
        key_resp_demo.keys = None
    thisExp.addData('key_resp_demo.keys',key_resp_demo.keys)
    if key_resp_demo.keys != None:  # we had a response
        thisExp.addData('key_resp_demo.rt', key_resp_demo.rt)
        thisExp.addData('key_resp_demo.duration', key_resp_demo.duration)
    # Run 'End Routine' code from demo_response
    if key_resp_demo.keys == "left":
        x_pos_demo_response = -0.6
    else:
        x_pos_demo_response = 0.6
        
    thisExp.nextEntry()
    # the Routine "Intro_4" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # --- Prepare to start Routine "Intro_5" ---
    # create an object to store info about Routine Intro_5
    Intro_5 = data.Routine(
        name='Intro_5',
        components=[horse_left_11, horse_right_11, shape1_img_demo_2, shape2_img_demo_2, shape3_img_demo_2, shape4_img_demo_2, shape5_img_demo_2, response_indicator_5, text_intro_6, key_resp, text_intro_13],
    )
    Intro_5.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    horse_left_11.setImage('task/stimuli/horses/' + color_dict[left_distr] + '.png')
    shape1_img_demo_2.setPos((place1[0], place1[1]))
    shape1_img_demo_2.setSize((size[0], size[1]))
    shape1_img_demo_2.setImage('task/stimuli/shapes/' + shape_2 + '.png')
    shape2_img_demo_2.setPos((place2[0], place2[1]))
    shape2_img_demo_2.setSize((size[0], size[1]))
    shape2_img_demo_2.setImage('task/stimuli/shapes/' + shape_3 + '.png')
    shape3_img_demo_2.setPos((place3[0], place3[1]))
    shape3_img_demo_2.setSize((size[0], size[1]))
    shape3_img_demo_2.setImage('task/stimuli/shapes/' + shape_1 + '.png')
    shape4_img_demo_2.setPos((place4[0], place4[1]))
    shape4_img_demo_2.setSize((size[0], size[1]))
    shape4_img_demo_2.setImage('task/stimuli/shapes/' + shape_1 + '.png')
    shape5_img_demo_2.setPos((place5[0], place5[1]))
    shape5_img_demo_2.setSize((size[0], size[1]))
    shape5_img_demo_2.setImage('task/stimuli/shapes/' + shape_2 + '.png')
    response_indicator_5.setOpacity(1.0)
    response_indicator_5.setPos((x_pos_demo_response, -0.2))
    # create starting attributes for key_resp
    key_resp.keys = []
    key_resp.rt = []
    _key_resp_allKeys = []
    # store start times for Intro_5
    Intro_5.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    Intro_5.tStart = globalClock.getTime(format='float')
    Intro_5.status = STARTED
    thisExp.addData('Intro_5.started', Intro_5.tStart)
    Intro_5.maxDuration = None
    # keep track of which components have finished
    Intro_5Components = Intro_5.components
    for thisComponent in Intro_5.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "Intro_5" ---
    thisExp.currentRoutine = Intro_5
    Intro_5.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *horse_left_11* updates
        
        # if horse_left_11 is starting this frame...
        if horse_left_11.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            horse_left_11.frameNStart = frameN  # exact frame index
            horse_left_11.tStart = t  # local t and not account for scr refresh
            horse_left_11.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(horse_left_11, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'horse_left_11.started')
            # update status
            horse_left_11.status = STARTED
            horse_left_11.setAutoDraw(True)
        
        # if horse_left_11 is active this frame...
        if horse_left_11.status == STARTED:
            # update params
            pass
        
        # *horse_right_11* updates
        
        # if horse_right_11 is starting this frame...
        if horse_right_11.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            horse_right_11.frameNStart = frameN  # exact frame index
            horse_right_11.tStart = t  # local t and not account for scr refresh
            horse_right_11.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(horse_right_11, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'horse_right_11.started')
            # update status
            horse_right_11.status = STARTED
            horse_right_11.setAutoDraw(True)
        
        # if horse_right_11 is active this frame...
        if horse_right_11.status == STARTED:
            # update params
            horse_right_11.setImage('task/stimuli/horses/' + color_dict[right_distr] + '.png', log=False)
        
        # *shape1_img_demo_2* updates
        
        # if shape1_img_demo_2 is starting this frame...
        if shape1_img_demo_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape1_img_demo_2.frameNStart = frameN  # exact frame index
            shape1_img_demo_2.tStart = t  # local t and not account for scr refresh
            shape1_img_demo_2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape1_img_demo_2, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape1_img_demo_2.started')
            # update status
            shape1_img_demo_2.status = STARTED
            shape1_img_demo_2.setAutoDraw(True)
        
        # if shape1_img_demo_2 is active this frame...
        if shape1_img_demo_2.status == STARTED:
            # update params
            pass
        
        # *shape2_img_demo_2* updates
        
        # if shape2_img_demo_2 is starting this frame...
        if shape2_img_demo_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape2_img_demo_2.frameNStart = frameN  # exact frame index
            shape2_img_demo_2.tStart = t  # local t and not account for scr refresh
            shape2_img_demo_2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape2_img_demo_2, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape2_img_demo_2.started')
            # update status
            shape2_img_demo_2.status = STARTED
            shape2_img_demo_2.setAutoDraw(True)
        
        # if shape2_img_demo_2 is active this frame...
        if shape2_img_demo_2.status == STARTED:
            # update params
            pass
        
        # *shape3_img_demo_2* updates
        
        # if shape3_img_demo_2 is starting this frame...
        if shape3_img_demo_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape3_img_demo_2.frameNStart = frameN  # exact frame index
            shape3_img_demo_2.tStart = t  # local t and not account for scr refresh
            shape3_img_demo_2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape3_img_demo_2, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape3_img_demo_2.started')
            # update status
            shape3_img_demo_2.status = STARTED
            shape3_img_demo_2.setAutoDraw(True)
        
        # if shape3_img_demo_2 is active this frame...
        if shape3_img_demo_2.status == STARTED:
            # update params
            pass
        
        # *shape4_img_demo_2* updates
        
        # if shape4_img_demo_2 is starting this frame...
        if shape4_img_demo_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape4_img_demo_2.frameNStart = frameN  # exact frame index
            shape4_img_demo_2.tStart = t  # local t and not account for scr refresh
            shape4_img_demo_2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape4_img_demo_2, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape4_img_demo_2.started')
            # update status
            shape4_img_demo_2.status = STARTED
            shape4_img_demo_2.setAutoDraw(True)
        
        # if shape4_img_demo_2 is active this frame...
        if shape4_img_demo_2.status == STARTED:
            # update params
            pass
        
        # *shape5_img_demo_2* updates
        
        # if shape5_img_demo_2 is starting this frame...
        if shape5_img_demo_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape5_img_demo_2.frameNStart = frameN  # exact frame index
            shape5_img_demo_2.tStart = t  # local t and not account for scr refresh
            shape5_img_demo_2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape5_img_demo_2, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape5_img_demo_2.started')
            # update status
            shape5_img_demo_2.status = STARTED
            shape5_img_demo_2.setAutoDraw(True)
        
        # if shape5_img_demo_2 is active this frame...
        if shape5_img_demo_2.status == STARTED:
            # update params
            pass
        
        # *response_indicator_5* updates
        
        # if response_indicator_5 is starting this frame...
        if response_indicator_5.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            response_indicator_5.frameNStart = frameN  # exact frame index
            response_indicator_5.tStart = t  # local t and not account for scr refresh
            response_indicator_5.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(response_indicator_5, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'response_indicator_5.started')
            # update status
            response_indicator_5.status = STARTED
            response_indicator_5.setAutoDraw(True)
        
        # if response_indicator_5 is active this frame...
        if response_indicator_5.status == STARTED:
            # update params
            pass
        
        # *text_intro_6* updates
        
        # if text_intro_6 is starting this frame...
        if text_intro_6.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            text_intro_6.frameNStart = frameN  # exact frame index
            text_intro_6.tStart = t  # local t and not account for scr refresh
            text_intro_6.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(text_intro_6, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'text_intro_6.started')
            # update status
            text_intro_6.status = STARTED
            text_intro_6.setAutoDraw(True)
        
        # if text_intro_6 is active this frame...
        if text_intro_6.status == STARTED:
            # update params
            pass
        
        # *key_resp* updates
        waitOnFlip = False
        
        # if key_resp is starting this frame...
        if key_resp.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            key_resp.frameNStart = frameN  # exact frame index
            key_resp.tStart = t  # local t and not account for scr refresh
            key_resp.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(key_resp, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'key_resp.started')
            # update status
            key_resp.status = STARTED
            # keyboard checking is just starting
            waitOnFlip = True
            win.callOnFlip(key_resp.clock.reset)  # t=0 on next screen flip
            win.callOnFlip(key_resp.clearEvents, eventType='keyboard')  # clear events on next screen flip
        if key_resp.status == STARTED and not waitOnFlip:
            theseKeys = key_resp.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
            _key_resp_allKeys.extend(theseKeys)
            if len(_key_resp_allKeys):
                key_resp.keys = _key_resp_allKeys[-1].name  # just the last key pressed
                key_resp.rt = _key_resp_allKeys[-1].rt
                key_resp.duration = _key_resp_allKeys[-1].duration
                # a response ends the routine
                continueRoutine = False
        
        # *text_intro_13* updates
        
        # if text_intro_13 is starting this frame...
        if text_intro_13.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            text_intro_13.frameNStart = frameN  # exact frame index
            text_intro_13.tStart = t  # local t and not account for scr refresh
            text_intro_13.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(text_intro_13, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'text_intro_13.started')
            # update status
            text_intro_13.status = STARTED
            text_intro_13.setAutoDraw(True)
        
        # if text_intro_13 is active this frame...
        if text_intro_13.status == STARTED:
            # update params
            pass
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=Intro_5,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            Intro_5.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if Intro_5.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in Intro_5.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "Intro_5" ---
    for thisComponent in Intro_5.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for Intro_5
    Intro_5.tStop = globalClock.getTime(format='float')
    Intro_5.tStopRefresh = tThisFlipGlobal
    thisExp.addData('Intro_5.stopped', Intro_5.tStop)
    # check responses
    if key_resp.keys in ['', [], None]:  # No response was made
        key_resp.keys = None
    thisExp.addData('key_resp.keys',key_resp.keys)
    if key_resp.keys != None:  # we had a response
        thisExp.addData('key_resp.rt', key_resp.rt)
        thisExp.addData('key_resp.duration', key_resp.duration)
    thisExp.nextEntry()
    # the Routine "Intro_5" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # --- Prepare to start Routine "Intro_8" ---
    # create an object to store info about Routine Intro_8
    Intro_8 = data.Routine(
        name='Intro_8',
        components=[horse_left_40, horse_right_40, shape1_img_demo_10, shape2_img_demo_10, shape3_img_demo_10, shape4_img_demo_10, shape5_img_demo_10, text_intro_12, text_intro_24, key_resp_13, response_indicator_19],
    )
    Intro_8.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    horse_left_40.setImage('task/stimuli/horses/' + color_dict[left_distr] + '.png')
    horse_right_40.setImage('task/stimuli/horses/' + color_dict[right_distr] + '.png')
    shape1_img_demo_10.setPos((place1[0], place1[1]))
    shape1_img_demo_10.setSize((size[0], size[1]))
    shape1_img_demo_10.setImage('task/stimuli/shapes/' + shape_2 + '.png')
    shape2_img_demo_10.setPos((place2[0], place2[1]))
    shape2_img_demo_10.setSize((size[0], size[1]))
    shape2_img_demo_10.setImage('task/stimuli/shapes/' + shape_3 + '.png')
    shape3_img_demo_10.setPos((place3[0], place3[1]))
    shape3_img_demo_10.setSize((size[0], size[1]))
    shape3_img_demo_10.setImage('task/stimuli/shapes/' + shape_1 + '.png')
    shape4_img_demo_10.setPos((place4[0], place4[1]))
    shape4_img_demo_10.setSize((size[0], size[1]))
    shape4_img_demo_10.setImage('task/stimuli/shapes/' + shape_1 + '.png')
    shape5_img_demo_10.setPos((place5[0], place5[1]))
    shape5_img_demo_10.setSize((size[0], size[1]))
    shape5_img_demo_10.setImage('task/stimuli/shapes/' + shape_2 + '.png')
    text_intro_12.setText('For example, this set of cards provides a lot of evidence that the ' + color_dict[2] + ' horse will win. More often than not, the ' + color_dict[2] + ' horse will win when you see these cards.')
    # create starting attributes for key_resp_13
    key_resp_13.keys = []
    key_resp_13.rt = []
    _key_resp_13_allKeys = []
    response_indicator_19.setOpacity(1.0)
    response_indicator_19.setPos((x_pos_demo_response, -0.2))
    # store start times for Intro_8
    Intro_8.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    Intro_8.tStart = globalClock.getTime(format='float')
    Intro_8.status = STARTED
    thisExp.addData('Intro_8.started', Intro_8.tStart)
    Intro_8.maxDuration = None
    # keep track of which components have finished
    Intro_8Components = Intro_8.components
    for thisComponent in Intro_8.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "Intro_8" ---
    thisExp.currentRoutine = Intro_8
    Intro_8.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *horse_left_40* updates
        
        # if horse_left_40 is starting this frame...
        if horse_left_40.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            horse_left_40.frameNStart = frameN  # exact frame index
            horse_left_40.tStart = t  # local t and not account for scr refresh
            horse_left_40.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(horse_left_40, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'horse_left_40.started')
            # update status
            horse_left_40.status = STARTED
            horse_left_40.setAutoDraw(True)
        
        # if horse_left_40 is active this frame...
        if horse_left_40.status == STARTED:
            # update params
            pass
        
        # *horse_right_40* updates
        
        # if horse_right_40 is starting this frame...
        if horse_right_40.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            horse_right_40.frameNStart = frameN  # exact frame index
            horse_right_40.tStart = t  # local t and not account for scr refresh
            horse_right_40.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(horse_right_40, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'horse_right_40.started')
            # update status
            horse_right_40.status = STARTED
            horse_right_40.setAutoDraw(True)
        
        # if horse_right_40 is active this frame...
        if horse_right_40.status == STARTED:
            # update params
            pass
        
        # *shape1_img_demo_10* updates
        
        # if shape1_img_demo_10 is starting this frame...
        if shape1_img_demo_10.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape1_img_demo_10.frameNStart = frameN  # exact frame index
            shape1_img_demo_10.tStart = t  # local t and not account for scr refresh
            shape1_img_demo_10.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape1_img_demo_10, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape1_img_demo_10.started')
            # update status
            shape1_img_demo_10.status = STARTED
            shape1_img_demo_10.setAutoDraw(True)
        
        # if shape1_img_demo_10 is active this frame...
        if shape1_img_demo_10.status == STARTED:
            # update params
            pass
        
        # *shape2_img_demo_10* updates
        
        # if shape2_img_demo_10 is starting this frame...
        if shape2_img_demo_10.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape2_img_demo_10.frameNStart = frameN  # exact frame index
            shape2_img_demo_10.tStart = t  # local t and not account for scr refresh
            shape2_img_demo_10.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape2_img_demo_10, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape2_img_demo_10.started')
            # update status
            shape2_img_demo_10.status = STARTED
            shape2_img_demo_10.setAutoDraw(True)
        
        # if shape2_img_demo_10 is active this frame...
        if shape2_img_demo_10.status == STARTED:
            # update params
            pass
        
        # *shape3_img_demo_10* updates
        
        # if shape3_img_demo_10 is starting this frame...
        if shape3_img_demo_10.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape3_img_demo_10.frameNStart = frameN  # exact frame index
            shape3_img_demo_10.tStart = t  # local t and not account for scr refresh
            shape3_img_demo_10.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape3_img_demo_10, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape3_img_demo_10.started')
            # update status
            shape3_img_demo_10.status = STARTED
            shape3_img_demo_10.setAutoDraw(True)
        
        # if shape3_img_demo_10 is active this frame...
        if shape3_img_demo_10.status == STARTED:
            # update params
            pass
        
        # *shape4_img_demo_10* updates
        
        # if shape4_img_demo_10 is starting this frame...
        if shape4_img_demo_10.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape4_img_demo_10.frameNStart = frameN  # exact frame index
            shape4_img_demo_10.tStart = t  # local t and not account for scr refresh
            shape4_img_demo_10.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape4_img_demo_10, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape4_img_demo_10.started')
            # update status
            shape4_img_demo_10.status = STARTED
            shape4_img_demo_10.setAutoDraw(True)
        
        # if shape4_img_demo_10 is active this frame...
        if shape4_img_demo_10.status == STARTED:
            # update params
            pass
        
        # *shape5_img_demo_10* updates
        
        # if shape5_img_demo_10 is starting this frame...
        if shape5_img_demo_10.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape5_img_demo_10.frameNStart = frameN  # exact frame index
            shape5_img_demo_10.tStart = t  # local t and not account for scr refresh
            shape5_img_demo_10.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape5_img_demo_10, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape5_img_demo_10.started')
            # update status
            shape5_img_demo_10.status = STARTED
            shape5_img_demo_10.setAutoDraw(True)
        
        # if shape5_img_demo_10 is active this frame...
        if shape5_img_demo_10.status == STARTED:
            # update params
            pass
        
        # *text_intro_12* updates
        
        # if text_intro_12 is starting this frame...
        if text_intro_12.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            text_intro_12.frameNStart = frameN  # exact frame index
            text_intro_12.tStart = t  # local t and not account for scr refresh
            text_intro_12.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(text_intro_12, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'text_intro_12.started')
            # update status
            text_intro_12.status = STARTED
            text_intro_12.setAutoDraw(True)
        
        # if text_intro_12 is active this frame...
        if text_intro_12.status == STARTED:
            # update params
            pass
        
        # *text_intro_24* updates
        
        # if text_intro_24 is starting this frame...
        if text_intro_24.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            text_intro_24.frameNStart = frameN  # exact frame index
            text_intro_24.tStart = t  # local t and not account for scr refresh
            text_intro_24.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(text_intro_24, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'text_intro_24.started')
            # update status
            text_intro_24.status = STARTED
            text_intro_24.setAutoDraw(True)
        
        # if text_intro_24 is active this frame...
        if text_intro_24.status == STARTED:
            # update params
            pass
        
        # *key_resp_13* updates
        waitOnFlip = False
        
        # if key_resp_13 is starting this frame...
        if key_resp_13.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            key_resp_13.frameNStart = frameN  # exact frame index
            key_resp_13.tStart = t  # local t and not account for scr refresh
            key_resp_13.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(key_resp_13, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'key_resp_13.started')
            # update status
            key_resp_13.status = STARTED
            # keyboard checking is just starting
            waitOnFlip = True
            win.callOnFlip(key_resp_13.clock.reset)  # t=0 on next screen flip
            win.callOnFlip(key_resp_13.clearEvents, eventType='keyboard')  # clear events on next screen flip
        if key_resp_13.status == STARTED and not waitOnFlip:
            theseKeys = key_resp_13.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
            _key_resp_13_allKeys.extend(theseKeys)
            if len(_key_resp_13_allKeys):
                key_resp_13.keys = _key_resp_13_allKeys[-1].name  # just the last key pressed
                key_resp_13.rt = _key_resp_13_allKeys[-1].rt
                key_resp_13.duration = _key_resp_13_allKeys[-1].duration
                # a response ends the routine
                continueRoutine = False
        
        # *response_indicator_19* updates
        
        # if response_indicator_19 is starting this frame...
        if response_indicator_19.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            response_indicator_19.frameNStart = frameN  # exact frame index
            response_indicator_19.tStart = t  # local t and not account for scr refresh
            response_indicator_19.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(response_indicator_19, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'response_indicator_19.started')
            # update status
            response_indicator_19.status = STARTED
            response_indicator_19.setAutoDraw(True)
        
        # if response_indicator_19 is active this frame...
        if response_indicator_19.status == STARTED:
            # update params
            pass
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=Intro_8,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            Intro_8.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if Intro_8.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in Intro_8.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "Intro_8" ---
    for thisComponent in Intro_8.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for Intro_8
    Intro_8.tStop = globalClock.getTime(format='float')
    Intro_8.tStopRefresh = tThisFlipGlobal
    thisExp.addData('Intro_8.stopped', Intro_8.tStop)
    # check responses
    if key_resp_13.keys in ['', [], None]:  # No response was made
        key_resp_13.keys = None
    thisExp.addData('key_resp_13.keys',key_resp_13.keys)
    if key_resp_13.keys != None:  # we had a response
        thisExp.addData('key_resp_13.rt', key_resp_13.rt)
        thisExp.addData('key_resp_13.duration', key_resp_13.duration)
    thisExp.nextEntry()
    # the Routine "Intro_8" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # --- Prepare to start Routine "Intro_9" ---
    # create an object to store info about Routine Intro_9
    Intro_9 = data.Routine(
        name='Intro_9',
        components=[horse_left_42, horse_right_42, shape1_img_demo_12, shape2_img_demo_12, shape3_img_demo_12, shape4_img_demo_12, shape5_img_demo_12, text_intro_17, text_intro_41, key_resp_15],
    )
    Intro_9.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    horse_left_42.setImage('task/stimuli/horses/' + color_dict[left_distr] + '.png')
    horse_right_42.setImage('task/stimuli/horses/' + color_dict[right_distr] + '.png')
    shape1_img_demo_12.setPos((place1[0], place1[1]))
    shape1_img_demo_12.setSize((size[0], size[1]))
    shape1_img_demo_12.setImage('task/stimuli/shapes/' + shape_2 + '.png')
    shape2_img_demo_12.setPos((place2[0], place2[1]))
    shape2_img_demo_12.setSize((size[0], size[1]))
    shape2_img_demo_12.setImage('task/stimuli/shapes/' + shape_3 + '.png')
    shape3_img_demo_12.setPos((place3[0], place3[1]))
    shape3_img_demo_12.setSize((size[0], size[1]))
    shape3_img_demo_12.setImage('task/stimuli/shapes/' + shape_1 + '.png')
    shape4_img_demo_12.setPos((place4[0], place4[1]))
    shape4_img_demo_12.setSize((size[0], size[1]))
    shape4_img_demo_12.setImage('task/stimuli/shapes/' + shape_1 + '.png')
    shape5_img_demo_12.setPos((place5[0], place5[1]))
    shape5_img_demo_12.setSize((size[0], size[1]))
    shape5_img_demo_12.setImage('task/stimuli/shapes/' + shape_2 + '.png')
    text_intro_17.setText('However, sometimes the ' + color_dict[1] + ' horse will win by chance when you see these cards.')
    # create starting attributes for key_resp_15
    key_resp_15.keys = []
    key_resp_15.rt = []
    _key_resp_15_allKeys = []
    # store start times for Intro_9
    Intro_9.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    Intro_9.tStart = globalClock.getTime(format='float')
    Intro_9.status = STARTED
    thisExp.addData('Intro_9.started', Intro_9.tStart)
    Intro_9.maxDuration = None
    # keep track of which components have finished
    Intro_9Components = Intro_9.components
    for thisComponent in Intro_9.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "Intro_9" ---
    thisExp.currentRoutine = Intro_9
    Intro_9.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *horse_left_42* updates
        
        # if horse_left_42 is starting this frame...
        if horse_left_42.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            horse_left_42.frameNStart = frameN  # exact frame index
            horse_left_42.tStart = t  # local t and not account for scr refresh
            horse_left_42.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(horse_left_42, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'horse_left_42.started')
            # update status
            horse_left_42.status = STARTED
            horse_left_42.setAutoDraw(True)
        
        # if horse_left_42 is active this frame...
        if horse_left_42.status == STARTED:
            # update params
            pass
        
        # *horse_right_42* updates
        
        # if horse_right_42 is starting this frame...
        if horse_right_42.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            horse_right_42.frameNStart = frameN  # exact frame index
            horse_right_42.tStart = t  # local t and not account for scr refresh
            horse_right_42.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(horse_right_42, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'horse_right_42.started')
            # update status
            horse_right_42.status = STARTED
            horse_right_42.setAutoDraw(True)
        
        # if horse_right_42 is active this frame...
        if horse_right_42.status == STARTED:
            # update params
            pass
        
        # *shape1_img_demo_12* updates
        
        # if shape1_img_demo_12 is starting this frame...
        if shape1_img_demo_12.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape1_img_demo_12.frameNStart = frameN  # exact frame index
            shape1_img_demo_12.tStart = t  # local t and not account for scr refresh
            shape1_img_demo_12.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape1_img_demo_12, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape1_img_demo_12.started')
            # update status
            shape1_img_demo_12.status = STARTED
            shape1_img_demo_12.setAutoDraw(True)
        
        # if shape1_img_demo_12 is active this frame...
        if shape1_img_demo_12.status == STARTED:
            # update params
            pass
        
        # *shape2_img_demo_12* updates
        
        # if shape2_img_demo_12 is starting this frame...
        if shape2_img_demo_12.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape2_img_demo_12.frameNStart = frameN  # exact frame index
            shape2_img_demo_12.tStart = t  # local t and not account for scr refresh
            shape2_img_demo_12.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape2_img_demo_12, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape2_img_demo_12.started')
            # update status
            shape2_img_demo_12.status = STARTED
            shape2_img_demo_12.setAutoDraw(True)
        
        # if shape2_img_demo_12 is active this frame...
        if shape2_img_demo_12.status == STARTED:
            # update params
            pass
        
        # *shape3_img_demo_12* updates
        
        # if shape3_img_demo_12 is starting this frame...
        if shape3_img_demo_12.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape3_img_demo_12.frameNStart = frameN  # exact frame index
            shape3_img_demo_12.tStart = t  # local t and not account for scr refresh
            shape3_img_demo_12.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape3_img_demo_12, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape3_img_demo_12.started')
            # update status
            shape3_img_demo_12.status = STARTED
            shape3_img_demo_12.setAutoDraw(True)
        
        # if shape3_img_demo_12 is active this frame...
        if shape3_img_demo_12.status == STARTED:
            # update params
            pass
        
        # *shape4_img_demo_12* updates
        
        # if shape4_img_demo_12 is starting this frame...
        if shape4_img_demo_12.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape4_img_demo_12.frameNStart = frameN  # exact frame index
            shape4_img_demo_12.tStart = t  # local t and not account for scr refresh
            shape4_img_demo_12.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape4_img_demo_12, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape4_img_demo_12.started')
            # update status
            shape4_img_demo_12.status = STARTED
            shape4_img_demo_12.setAutoDraw(True)
        
        # if shape4_img_demo_12 is active this frame...
        if shape4_img_demo_12.status == STARTED:
            # update params
            pass
        
        # *shape5_img_demo_12* updates
        
        # if shape5_img_demo_12 is starting this frame...
        if shape5_img_demo_12.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape5_img_demo_12.frameNStart = frameN  # exact frame index
            shape5_img_demo_12.tStart = t  # local t and not account for scr refresh
            shape5_img_demo_12.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape5_img_demo_12, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape5_img_demo_12.started')
            # update status
            shape5_img_demo_12.status = STARTED
            shape5_img_demo_12.setAutoDraw(True)
        
        # if shape5_img_demo_12 is active this frame...
        if shape5_img_demo_12.status == STARTED:
            # update params
            pass
        
        # *text_intro_17* updates
        
        # if text_intro_17 is starting this frame...
        if text_intro_17.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            text_intro_17.frameNStart = frameN  # exact frame index
            text_intro_17.tStart = t  # local t and not account for scr refresh
            text_intro_17.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(text_intro_17, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'text_intro_17.started')
            # update status
            text_intro_17.status = STARTED
            text_intro_17.setAutoDraw(True)
        
        # if text_intro_17 is active this frame...
        if text_intro_17.status == STARTED:
            # update params
            pass
        
        # *text_intro_41* updates
        
        # if text_intro_41 is starting this frame...
        if text_intro_41.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            text_intro_41.frameNStart = frameN  # exact frame index
            text_intro_41.tStart = t  # local t and not account for scr refresh
            text_intro_41.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(text_intro_41, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'text_intro_41.started')
            # update status
            text_intro_41.status = STARTED
            text_intro_41.setAutoDraw(True)
        
        # if text_intro_41 is active this frame...
        if text_intro_41.status == STARTED:
            # update params
            pass
        
        # *key_resp_15* updates
        waitOnFlip = False
        
        # if key_resp_15 is starting this frame...
        if key_resp_15.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            key_resp_15.frameNStart = frameN  # exact frame index
            key_resp_15.tStart = t  # local t and not account for scr refresh
            key_resp_15.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(key_resp_15, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'key_resp_15.started')
            # update status
            key_resp_15.status = STARTED
            # keyboard checking is just starting
            waitOnFlip = True
            win.callOnFlip(key_resp_15.clock.reset)  # t=0 on next screen flip
            win.callOnFlip(key_resp_15.clearEvents, eventType='keyboard')  # clear events on next screen flip
        if key_resp_15.status == STARTED and not waitOnFlip:
            theseKeys = key_resp_15.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
            _key_resp_15_allKeys.extend(theseKeys)
            if len(_key_resp_15_allKeys):
                key_resp_15.keys = _key_resp_15_allKeys[-1].name  # just the last key pressed
                key_resp_15.rt = _key_resp_15_allKeys[-1].rt
                key_resp_15.duration = _key_resp_15_allKeys[-1].duration
                # a response ends the routine
                continueRoutine = False
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=Intro_9,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            Intro_9.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if Intro_9.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in Intro_9.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "Intro_9" ---
    for thisComponent in Intro_9.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for Intro_9
    Intro_9.tStop = globalClock.getTime(format='float')
    Intro_9.tStopRefresh = tThisFlipGlobal
    thisExp.addData('Intro_9.stopped', Intro_9.tStop)
    # check responses
    if key_resp_15.keys in ['', [], None]:  # No response was made
        key_resp_15.keys = None
    thisExp.addData('key_resp_15.keys',key_resp_15.keys)
    if key_resp_15.keys != None:  # we had a response
        thisExp.addData('key_resp_15.rt', key_resp_15.rt)
        thisExp.addData('key_resp_15.duration', key_resp_15.duration)
    thisExp.nextEntry()
    # the Routine "Intro_9" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # --- Prepare to start Routine "reminder_1" ---
    # create an object to store info about Routine reminder_1
    reminder_1 = data.Routine(
        name='reminder_1',
        components=[horse_left_18, key_resp_intro_8, text_intro_18, horse_right_18, shape_3_img_intro_3_new, shape4_img_intro_3_new],
    )
    reminder_1.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # Run 'Begin Routine' code from adj_opac_1_reminder
    if location_dict[1]  == "left":
        opac_left = 1;
        opac_right = 0;
    else:
        opac_left = 0;
        opac_right = 1;
    horse_left_18.setOpacity(opac_left)
    horse_left_18.setImage('task/stimuli/horses/' + color_dict[left_distr] + '.png')
    # create starting attributes for key_resp_intro_8
    key_resp_intro_8.keys = []
    key_resp_intro_8.rt = []
    _key_resp_intro_8_allKeys = []
    text_intro_18.setText('As a reminder, the ' + shape_4 + ' card is a strong indicator that the ' + color_dict[1] + ' horse is going to win. The ' + shape_3 + ' card is also an indicator that the ' + color_dict[1] + ' horse is going to win, but is not as strong of an indicator as the ' + shape_4 + ' card. Press the space key to continue.' 
    
    
    
    
    )
    horse_right_18.setOpacity(opac_right)
    horse_right_18.setImage('task/stimuli/horses/' + color_dict[right_distr] + '.png')
    shape_3_img_intro_3_new.setPos((x_loc_shape_3, -0.3))
    shape_3_img_intro_3_new.setImage('task/stimuli/shapes/' + shape_3 + '.png')
    shape4_img_intro_3_new.setPos((x_loc_shape_4, -0.3))
    shape4_img_intro_3_new.setImage('task/stimuli/shapes/' + shape_4 + '.png')
    # store start times for reminder_1
    reminder_1.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    reminder_1.tStart = globalClock.getTime(format='float')
    reminder_1.status = STARTED
    thisExp.addData('reminder_1.started', reminder_1.tStart)
    reminder_1.maxDuration = None
    # keep track of which components have finished
    reminder_1Components = reminder_1.components
    for thisComponent in reminder_1.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "reminder_1" ---
    thisExp.currentRoutine = reminder_1
    reminder_1.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *horse_left_18* updates
        
        # if horse_left_18 is starting this frame...
        if horse_left_18.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            horse_left_18.frameNStart = frameN  # exact frame index
            horse_left_18.tStart = t  # local t and not account for scr refresh
            horse_left_18.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(horse_left_18, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'horse_left_18.started')
            # update status
            horse_left_18.status = STARTED
            horse_left_18.setAutoDraw(True)
        
        # if horse_left_18 is active this frame...
        if horse_left_18.status == STARTED:
            # update params
            pass
        
        # *key_resp_intro_8* updates
        waitOnFlip = False
        
        # if key_resp_intro_8 is starting this frame...
        if key_resp_intro_8.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            key_resp_intro_8.frameNStart = frameN  # exact frame index
            key_resp_intro_8.tStart = t  # local t and not account for scr refresh
            key_resp_intro_8.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(key_resp_intro_8, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'key_resp_intro_8.started')
            # update status
            key_resp_intro_8.status = STARTED
            # keyboard checking is just starting
            waitOnFlip = True
            win.callOnFlip(key_resp_intro_8.clock.reset)  # t=0 on next screen flip
            win.callOnFlip(key_resp_intro_8.clearEvents, eventType='keyboard')  # clear events on next screen flip
        if key_resp_intro_8.status == STARTED and not waitOnFlip:
            theseKeys = key_resp_intro_8.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
            _key_resp_intro_8_allKeys.extend(theseKeys)
            if len(_key_resp_intro_8_allKeys):
                key_resp_intro_8.keys = _key_resp_intro_8_allKeys[-1].name  # just the last key pressed
                key_resp_intro_8.rt = _key_resp_intro_8_allKeys[-1].rt
                key_resp_intro_8.duration = _key_resp_intro_8_allKeys[-1].duration
                # a response ends the routine
                continueRoutine = False
        
        # *text_intro_18* updates
        
        # if text_intro_18 is starting this frame...
        if text_intro_18.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            text_intro_18.frameNStart = frameN  # exact frame index
            text_intro_18.tStart = t  # local t and not account for scr refresh
            text_intro_18.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(text_intro_18, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'text_intro_18.started')
            # update status
            text_intro_18.status = STARTED
            text_intro_18.setAutoDraw(True)
        
        # if text_intro_18 is active this frame...
        if text_intro_18.status == STARTED:
            # update params
            pass
        
        # *horse_right_18* updates
        
        # if horse_right_18 is starting this frame...
        if horse_right_18.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            horse_right_18.frameNStart = frameN  # exact frame index
            horse_right_18.tStart = t  # local t and not account for scr refresh
            horse_right_18.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(horse_right_18, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'horse_right_18.started')
            # update status
            horse_right_18.status = STARTED
            horse_right_18.setAutoDraw(True)
        
        # if horse_right_18 is active this frame...
        if horse_right_18.status == STARTED:
            # update params
            pass
        
        # *shape_3_img_intro_3_new* updates
        
        # if shape_3_img_intro_3_new is starting this frame...
        if shape_3_img_intro_3_new.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape_3_img_intro_3_new.frameNStart = frameN  # exact frame index
            shape_3_img_intro_3_new.tStart = t  # local t and not account for scr refresh
            shape_3_img_intro_3_new.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape_3_img_intro_3_new, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape_3_img_intro_3_new.started')
            # update status
            shape_3_img_intro_3_new.status = STARTED
            shape_3_img_intro_3_new.setAutoDraw(True)
        
        # if shape_3_img_intro_3_new is active this frame...
        if shape_3_img_intro_3_new.status == STARTED:
            # update params
            pass
        
        # *shape4_img_intro_3_new* updates
        
        # if shape4_img_intro_3_new is starting this frame...
        if shape4_img_intro_3_new.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape4_img_intro_3_new.frameNStart = frameN  # exact frame index
            shape4_img_intro_3_new.tStart = t  # local t and not account for scr refresh
            shape4_img_intro_3_new.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape4_img_intro_3_new, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape4_img_intro_3_new.started')
            # update status
            shape4_img_intro_3_new.status = STARTED
            shape4_img_intro_3_new.setAutoDraw(True)
        
        # if shape4_img_intro_3_new is active this frame...
        if shape4_img_intro_3_new.status == STARTED:
            # update params
            pass
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=reminder_1,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            reminder_1.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if reminder_1.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in reminder_1.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "reminder_1" ---
    for thisComponent in reminder_1.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for reminder_1
    reminder_1.tStop = globalClock.getTime(format='float')
    reminder_1.tStopRefresh = tThisFlipGlobal
    thisExp.addData('reminder_1.stopped', reminder_1.tStop)
    # check responses
    if key_resp_intro_8.keys in ['', [], None]:  # No response was made
        key_resp_intro_8.keys = None
    thisExp.addData('key_resp_intro_8.keys',key_resp_intro_8.keys)
    if key_resp_intro_8.keys != None:  # we had a response
        thisExp.addData('key_resp_intro_8.rt', key_resp_intro_8.rt)
        thisExp.addData('key_resp_intro_8.duration', key_resp_intro_8.duration)
    thisExp.nextEntry()
    # the Routine "reminder_1" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # --- Prepare to start Routine "reminder_2" ---
    # create an object to store info about Routine reminder_2
    reminder_2 = data.Routine(
        name='reminder_2',
        components=[horse_right_19, key_resp_intro_9, text_intro_19, horse_left_19, shape1_img_intro_3_new, shape2_img_intro_3_new],
    )
    reminder_2.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # Run 'Begin Routine' code from adj_opac_reminder
    if location_dict[2]  == "left":
        opac_left = 1;
        opac_right = 0;
    else:
        opac_left = 0;
        opac_right = 1;
    horse_right_19.setOpacity(opac_right)
    horse_right_19.setImage('task/stimuli/horses/' + color_dict[right_distr] + '.png')
    # create starting attributes for key_resp_intro_9
    key_resp_intro_9.keys = []
    key_resp_intro_9.rt = []
    _key_resp_intro_9_allKeys = []
    text_intro_19.setText('As a reminder, the ' + shape_1 + ' card is a strong indicator that the ' + color_dict[2] + ' horse is going to win. The ' + shape_2 + ' card is also an indicator that the ' + color_dict[2] + ' horse is going to win, but is not as strong of an indicator as the ' + shape_1 + ' card. Press the space key to continue.' 
    )
    horse_left_19.setOpacity(opac_left)
    horse_left_19.setImage('task/stimuli/horses/' + color_dict[left_distr] + '.png')
    shape1_img_intro_3_new.setPos((x_loc_shape_1, -0.3))
    shape1_img_intro_3_new.setImage('task/stimuli/shapes/' + shape_1 + '.png')
    shape2_img_intro_3_new.setPos((x_loc_shape_2, -0.3))
    shape2_img_intro_3_new.setImage('task/stimuli/shapes/' + shape_2 + '.png')
    # store start times for reminder_2
    reminder_2.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    reminder_2.tStart = globalClock.getTime(format='float')
    reminder_2.status = STARTED
    thisExp.addData('reminder_2.started', reminder_2.tStart)
    reminder_2.maxDuration = None
    # keep track of which components have finished
    reminder_2Components = reminder_2.components
    for thisComponent in reminder_2.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "reminder_2" ---
    thisExp.currentRoutine = reminder_2
    reminder_2.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *horse_right_19* updates
        
        # if horse_right_19 is starting this frame...
        if horse_right_19.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            horse_right_19.frameNStart = frameN  # exact frame index
            horse_right_19.tStart = t  # local t and not account for scr refresh
            horse_right_19.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(horse_right_19, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'horse_right_19.started')
            # update status
            horse_right_19.status = STARTED
            horse_right_19.setAutoDraw(True)
        
        # if horse_right_19 is active this frame...
        if horse_right_19.status == STARTED:
            # update params
            pass
        
        # *key_resp_intro_9* updates
        waitOnFlip = False
        
        # if key_resp_intro_9 is starting this frame...
        if key_resp_intro_9.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            key_resp_intro_9.frameNStart = frameN  # exact frame index
            key_resp_intro_9.tStart = t  # local t and not account for scr refresh
            key_resp_intro_9.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(key_resp_intro_9, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'key_resp_intro_9.started')
            # update status
            key_resp_intro_9.status = STARTED
            # keyboard checking is just starting
            waitOnFlip = True
            win.callOnFlip(key_resp_intro_9.clock.reset)  # t=0 on next screen flip
            win.callOnFlip(key_resp_intro_9.clearEvents, eventType='keyboard')  # clear events on next screen flip
        if key_resp_intro_9.status == STARTED and not waitOnFlip:
            theseKeys = key_resp_intro_9.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
            _key_resp_intro_9_allKeys.extend(theseKeys)
            if len(_key_resp_intro_9_allKeys):
                key_resp_intro_9.keys = _key_resp_intro_9_allKeys[-1].name  # just the last key pressed
                key_resp_intro_9.rt = _key_resp_intro_9_allKeys[-1].rt
                key_resp_intro_9.duration = _key_resp_intro_9_allKeys[-1].duration
                # a response ends the routine
                continueRoutine = False
        
        # *text_intro_19* updates
        
        # if text_intro_19 is starting this frame...
        if text_intro_19.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            text_intro_19.frameNStart = frameN  # exact frame index
            text_intro_19.tStart = t  # local t and not account for scr refresh
            text_intro_19.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(text_intro_19, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'text_intro_19.started')
            # update status
            text_intro_19.status = STARTED
            text_intro_19.setAutoDraw(True)
        
        # if text_intro_19 is active this frame...
        if text_intro_19.status == STARTED:
            # update params
            pass
        
        # *horse_left_19* updates
        
        # if horse_left_19 is starting this frame...
        if horse_left_19.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            horse_left_19.frameNStart = frameN  # exact frame index
            horse_left_19.tStart = t  # local t and not account for scr refresh
            horse_left_19.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(horse_left_19, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'horse_left_19.started')
            # update status
            horse_left_19.status = STARTED
            horse_left_19.setAutoDraw(True)
        
        # if horse_left_19 is active this frame...
        if horse_left_19.status == STARTED:
            # update params
            pass
        
        # *shape1_img_intro_3_new* updates
        
        # if shape1_img_intro_3_new is starting this frame...
        if shape1_img_intro_3_new.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape1_img_intro_3_new.frameNStart = frameN  # exact frame index
            shape1_img_intro_3_new.tStart = t  # local t and not account for scr refresh
            shape1_img_intro_3_new.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape1_img_intro_3_new, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape1_img_intro_3_new.started')
            # update status
            shape1_img_intro_3_new.status = STARTED
            shape1_img_intro_3_new.setAutoDraw(True)
        
        # if shape1_img_intro_3_new is active this frame...
        if shape1_img_intro_3_new.status == STARTED:
            # update params
            pass
        
        # *shape2_img_intro_3_new* updates
        
        # if shape2_img_intro_3_new is starting this frame...
        if shape2_img_intro_3_new.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            shape2_img_intro_3_new.frameNStart = frameN  # exact frame index
            shape2_img_intro_3_new.tStart = t  # local t and not account for scr refresh
            shape2_img_intro_3_new.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(shape2_img_intro_3_new, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'shape2_img_intro_3_new.started')
            # update status
            shape2_img_intro_3_new.status = STARTED
            shape2_img_intro_3_new.setAutoDraw(True)
        
        # if shape2_img_intro_3_new is active this frame...
        if shape2_img_intro_3_new.status == STARTED:
            # update params
            pass
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=reminder_2,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            reminder_2.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if reminder_2.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in reminder_2.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "reminder_2" ---
    for thisComponent in reminder_2.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for reminder_2
    reminder_2.tStop = globalClock.getTime(format='float')
    reminder_2.tStopRefresh = tThisFlipGlobal
    thisExp.addData('reminder_2.stopped', reminder_2.tStop)
    # check responses
    if key_resp_intro_9.keys in ['', [], None]:  # No response was made
        key_resp_intro_9.keys = None
    thisExp.addData('key_resp_intro_9.keys',key_resp_intro_9.keys)
    if key_resp_intro_9.keys != None:  # we had a response
        thisExp.addData('key_resp_intro_9.rt', key_resp_intro_9.rt)
        thisExp.addData('key_resp_intro_9.duration', key_resp_intro_9.duration)
    thisExp.nextEntry()
    # the Routine "reminder_2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # --- Prepare to start Routine "Intro_10" ---
    # create an object to store info about Routine Intro_10
    Intro_10 = data.Routine(
        name='Intro_10',
        components=[text_intro_30, key_resp_intro_20],
    )
    Intro_10.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # create starting attributes for key_resp_intro_20
    key_resp_intro_20.keys = []
    key_resp_intro_20.rt = []
    _key_resp_intro_20_allKeys = []
    # store start times for Intro_10
    Intro_10.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    Intro_10.tStart = globalClock.getTime(format='float')
    Intro_10.status = STARTED
    thisExp.addData('Intro_10.started', Intro_10.tStart)
    Intro_10.maxDuration = None
    # keep track of which components have finished
    Intro_10Components = Intro_10.components
    for thisComponent in Intro_10.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "Intro_10" ---
    thisExp.currentRoutine = Intro_10
    Intro_10.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *text_intro_30* updates
        
        # if text_intro_30 is starting this frame...
        if text_intro_30.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            text_intro_30.frameNStart = frameN  # exact frame index
            text_intro_30.tStart = t  # local t and not account for scr refresh
            text_intro_30.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(text_intro_30, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'text_intro_30.started')
            # update status
            text_intro_30.status = STARTED
            text_intro_30.setAutoDraw(True)
        
        # if text_intro_30 is active this frame...
        if text_intro_30.status == STARTED:
            # update params
            pass
        
        # *key_resp_intro_20* updates
        waitOnFlip = False
        
        # if key_resp_intro_20 is starting this frame...
        if key_resp_intro_20.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            key_resp_intro_20.frameNStart = frameN  # exact frame index
            key_resp_intro_20.tStart = t  # local t and not account for scr refresh
            key_resp_intro_20.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(key_resp_intro_20, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'key_resp_intro_20.started')
            # update status
            key_resp_intro_20.status = STARTED
            # keyboard checking is just starting
            waitOnFlip = True
            win.callOnFlip(key_resp_intro_20.clock.reset)  # t=0 on next screen flip
            win.callOnFlip(key_resp_intro_20.clearEvents, eventType='keyboard')  # clear events on next screen flip
        if key_resp_intro_20.status == STARTED and not waitOnFlip:
            theseKeys = key_resp_intro_20.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
            _key_resp_intro_20_allKeys.extend(theseKeys)
            if len(_key_resp_intro_20_allKeys):
                key_resp_intro_20.keys = _key_resp_intro_20_allKeys[-1].name  # just the last key pressed
                key_resp_intro_20.rt = _key_resp_intro_20_allKeys[-1].rt
                key_resp_intro_20.duration = _key_resp_intro_20_allKeys[-1].duration
                # a response ends the routine
                continueRoutine = False
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=Intro_10,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            Intro_10.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if Intro_10.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in Intro_10.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "Intro_10" ---
    for thisComponent in Intro_10.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for Intro_10
    Intro_10.tStop = globalClock.getTime(format='float')
    Intro_10.tStopRefresh = tThisFlipGlobal
    thisExp.addData('Intro_10.stopped', Intro_10.tStop)
    # check responses
    if key_resp_intro_20.keys in ['', [], None]:  # No response was made
        key_resp_intro_20.keys = None
    thisExp.addData('key_resp_intro_20.keys',key_resp_intro_20.keys)
    if key_resp_intro_20.keys != None:  # we had a response
        thisExp.addData('key_resp_intro_20.rt', key_resp_intro_20.rt)
        thisExp.addData('key_resp_intro_20.duration', key_resp_intro_20.duration)
    thisExp.nextEntry()
    # the Routine "Intro_10" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # set up handler to look after randomisation of conditions etc
    trials = data.TrialHandler2(
        name='trials',
        nReps=1.0, 
        method='random', 
        extraInfo=expInfo, 
        originPath=-1, 
        trialList=data.importConditions('task/trial-sequences/' + train_path ), 
        seed=None, 
        isTrials=True, 
    )
    thisExp.addLoop(trials)  # add the loop to the experiment
    thisTrial = trials.trialList[0]  # so we can initialise stimuli with some values
    # abbreviate parameter names if possible (e.g. rgb = thisTrial.rgb)
    if thisTrial != None:
        for paramName in thisTrial:
            globals()[paramName] = thisTrial[paramName]
    if thisSession is not None:
        # if running in a Session with a Liaison client, send data up to now
        thisSession.sendExperimentData()
    
    for thisTrial in trials:
        trials.status = STARTED
        if hasattr(thisTrial, 'status'):
            thisTrial.status = STARTED
        currentLoop = trials
        thisExp.timestampOnFlip(win, 'thisRow.t', format=globalClock.format)
        if thisSession is not None:
            # if running in a Session with a Liaison client, send data up to now
            thisSession.sendExperimentData()
        # abbreviate parameter names if possible (e.g. rgb = thisTrial.rgb)
        if thisTrial != None:
            for paramName in thisTrial:
                globals()[paramName] = thisTrial[paramName]
        
        # --- Prepare to start Routine "training_trial" ---
        # create an object to store info about Routine training_trial
        training_trial = data.Routine(
            name='training_trial',
            components=[text_intro_42, key_resp_train, shape1_img_train, shape2_img_train, shape3_img_train, shape4_img_train, shape5_img_train, NumTrialRemaining_train, horse_left_4, horse_right_4],
        )
        training_trial.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        # create starting attributes for key_resp_train
        key_resp_train.keys = []
        key_resp_train.rt = []
        _key_resp_train_allKeys = []
        shape1_img_train.setImage('task/stimuli/shapes/' + shape_dict[shape1] + '.png')
        shape2_img_train.setImage('task/stimuli/shapes/' + shape_dict[shape2] + '.png')
        shape3_img_train.setImage('task/stimuli/shapes/' + shape_dict[shape3] + '.png')
        shape4_img_train.setImage('task/stimuli/shapes/' + shape_dict[shape4] + '.png')
        shape5_img_train.setImage('task/stimuli/shapes/' + shape_dict[shape5] + '.png')
        NumTrialRemaining_train.setText('You are on ' + str(trials. thisN + 1) + ' of ' + str(len(trials.trialList)) + ' training trials'
        )
        # Run 'Begin Routine' code from code_3
        thisExp.addData('trial_index', trial_ind)
        thisExp.addData('trial_count', trials. thisN + 1)
        thisExp.addData('type', 'training')
        # Run 'Begin Routine' code from place_assignment
        if location_dict[distr] == "left":
            x_pos_medal = -0.6
        else:
            x_pos_medal = 0.6
        
        
        
        
        # store start times for training_trial
        training_trial.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        training_trial.tStart = globalClock.getTime(format='float')
        training_trial.status = STARTED
        thisExp.addData('training_trial.started', training_trial.tStart)
        training_trial.maxDuration = None
        # keep track of which components have finished
        training_trialComponents = training_trial.components
        for thisComponent in training_trial.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "training_trial" ---
        thisExp.currentRoutine = training_trial
        training_trial.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine:
            # if trial has changed, end Routine now
            if hasattr(thisTrial, 'status') and thisTrial.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            
            # *text_intro_42* updates
            
            # if text_intro_42 is starting this frame...
            if text_intro_42.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                text_intro_42.frameNStart = frameN  # exact frame index
                text_intro_42.tStart = t  # local t and not account for scr refresh
                text_intro_42.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(text_intro_42, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'text_intro_42.started')
                # update status
                text_intro_42.status = STARTED
                text_intro_42.setAutoDraw(True)
            
            # if text_intro_42 is active this frame...
            if text_intro_42.status == STARTED:
                # update params
                pass
            
            # *key_resp_train* updates
            waitOnFlip = False
            
            # if key_resp_train is starting this frame...
            if key_resp_train.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                key_resp_train.frameNStart = frameN  # exact frame index
                key_resp_train.tStart = t  # local t and not account for scr refresh
                key_resp_train.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(key_resp_train, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'key_resp_train.started')
                # update status
                key_resp_train.status = STARTED
                # keyboard checking is just starting
                waitOnFlip = True
                win.callOnFlip(key_resp_train.clock.reset)  # t=0 on next screen flip
                win.callOnFlip(key_resp_train.clearEvents, eventType='keyboard')  # clear events on next screen flip
            if key_resp_train.status == STARTED and not waitOnFlip:
                theseKeys = key_resp_train.getKeys(keyList=['left','right'], ignoreKeys=["escape"], waitRelease=False)
                _key_resp_train_allKeys.extend(theseKeys)
                if len(_key_resp_train_allKeys):
                    key_resp_train.keys = _key_resp_train_allKeys[-1].name  # just the last key pressed
                    key_resp_train.rt = _key_resp_train_allKeys[-1].rt
                    key_resp_train.duration = _key_resp_train_allKeys[-1].duration
                    # was this correct?
                    if (key_resp_train.keys == str(location_dict[distr])) or (key_resp_train.keys == location_dict[distr]):
                        key_resp_train.corr = 1
                    else:
                        key_resp_train.corr = 0
                    # a response ends the routine
                    continueRoutine = False
            
            # *shape1_img_train* updates
            
            # if shape1_img_train is starting this frame...
            if shape1_img_train.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape1_img_train.frameNStart = frameN  # exact frame index
                shape1_img_train.tStart = t  # local t and not account for scr refresh
                shape1_img_train.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape1_img_train, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape1_img_train.started')
                # update status
                shape1_img_train.status = STARTED
                shape1_img_train.setAutoDraw(True)
            
            # if shape1_img_train is active this frame...
            if shape1_img_train.status == STARTED:
                # update params
                pass
            
            # *shape2_img_train* updates
            
            # if shape2_img_train is starting this frame...
            if shape2_img_train.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape2_img_train.frameNStart = frameN  # exact frame index
                shape2_img_train.tStart = t  # local t and not account for scr refresh
                shape2_img_train.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape2_img_train, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape2_img_train.started')
                # update status
                shape2_img_train.status = STARTED
                shape2_img_train.setAutoDraw(True)
            
            # if shape2_img_train is active this frame...
            if shape2_img_train.status == STARTED:
                # update params
                pass
            
            # *shape3_img_train* updates
            
            # if shape3_img_train is starting this frame...
            if shape3_img_train.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape3_img_train.frameNStart = frameN  # exact frame index
                shape3_img_train.tStart = t  # local t and not account for scr refresh
                shape3_img_train.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape3_img_train, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape3_img_train.started')
                # update status
                shape3_img_train.status = STARTED
                shape3_img_train.setAutoDraw(True)
            
            # if shape3_img_train is active this frame...
            if shape3_img_train.status == STARTED:
                # update params
                pass
            
            # *shape4_img_train* updates
            
            # if shape4_img_train is starting this frame...
            if shape4_img_train.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape4_img_train.frameNStart = frameN  # exact frame index
                shape4_img_train.tStart = t  # local t and not account for scr refresh
                shape4_img_train.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape4_img_train, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape4_img_train.started')
                # update status
                shape4_img_train.status = STARTED
                shape4_img_train.setAutoDraw(True)
            
            # if shape4_img_train is active this frame...
            if shape4_img_train.status == STARTED:
                # update params
                pass
            
            # *shape5_img_train* updates
            
            # if shape5_img_train is starting this frame...
            if shape5_img_train.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape5_img_train.frameNStart = frameN  # exact frame index
                shape5_img_train.tStart = t  # local t and not account for scr refresh
                shape5_img_train.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape5_img_train, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape5_img_train.started')
                # update status
                shape5_img_train.status = STARTED
                shape5_img_train.setAutoDraw(True)
            
            # if shape5_img_train is active this frame...
            if shape5_img_train.status == STARTED:
                # update params
                pass
            
            # *NumTrialRemaining_train* updates
            
            # if NumTrialRemaining_train is starting this frame...
            if NumTrialRemaining_train.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                NumTrialRemaining_train.frameNStart = frameN  # exact frame index
                NumTrialRemaining_train.tStart = t  # local t and not account for scr refresh
                NumTrialRemaining_train.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(NumTrialRemaining_train, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'NumTrialRemaining_train.started')
                # update status
                NumTrialRemaining_train.status = STARTED
                NumTrialRemaining_train.setAutoDraw(True)
            
            # if NumTrialRemaining_train is active this frame...
            if NumTrialRemaining_train.status == STARTED:
                # update params
                pass
            
            # *horse_left_4* updates
            
            # if horse_left_4 is starting this frame...
            if horse_left_4.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                horse_left_4.frameNStart = frameN  # exact frame index
                horse_left_4.tStart = t  # local t and not account for scr refresh
                horse_left_4.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(horse_left_4, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'horse_left_4.started')
                # update status
                horse_left_4.status = STARTED
                horse_left_4.setAutoDraw(True)
            
            # if horse_left_4 is active this frame...
            if horse_left_4.status == STARTED:
                # update params
                pass
            
            # *horse_right_4* updates
            
            # if horse_right_4 is starting this frame...
            if horse_right_4.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                horse_right_4.frameNStart = frameN  # exact frame index
                horse_right_4.tStart = t  # local t and not account for scr refresh
                horse_right_4.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(horse_right_4, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'horse_right_4.started')
                # update status
                horse_right_4.status = STARTED
                horse_right_4.setAutoDraw(True)
            
            # if horse_right_4 is active this frame...
            if horse_right_4.status == STARTED:
                # update params
                pass
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=training_trial,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                training_trial.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if training_trial.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in training_trial.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "training_trial" ---
        for thisComponent in training_trial.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for training_trial
        training_trial.tStop = globalClock.getTime(format='float')
        training_trial.tStopRefresh = tThisFlipGlobal
        thisExp.addData('training_trial.stopped', training_trial.tStop)
        # check responses
        if key_resp_train.keys in ['', [], None]:  # No response was made
            key_resp_train.keys = None
            # was no response the correct answer?!
            if str(location_dict[distr]).lower() == 'none':
               key_resp_train.corr = 1;  # correct non-response
            else:
               key_resp_train.corr = 0;  # failed to respond (incorrectly)
        # store data for trials (TrialHandler)
        trials.addData('key_resp_train.keys',key_resp_train.keys)
        trials.addData('key_resp_train.corr', key_resp_train.corr)
        if key_resp_train.keys != None:  # we had a response
            trials.addData('key_resp_train.rt', key_resp_train.rt)
            trials.addData('key_resp_train.duration', key_resp_train.duration)
        # Run 'End Routine' code from place_assignment
        if key_resp_train.keys == "left":
            x_pos_response = -0.6
        else:
            x_pos_response = 0.6
            
        # the Routine "training_trial" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset()
        
        # --- Prepare to start Routine "training_trial_response" ---
        # create an object to store info about Routine training_trial_response
        training_trial_response = data.Routine(
            name='training_trial_response',
            components=[text_intro_43, shape1_img_train_2, shape2_img_train_2, shape3_img_train_2, shape4_img_train_2, shape5_img_train_2, NumTrialRemaining_train_2, horse_left_5, horse_right_5, response_indicator],
        )
        training_trial_response.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        # Run 'Begin Routine' code from code_train_feedback_3
        if key_resp_train.keys: 
            if key_resp_train.corr: 
                msg = ""
                opac=1
            else:
                msg = ""
                opac=1
        else:
            msg = "Elapsed" 
            opac=0
        
        shape1_img_train_2.setImage('task/stimuli/shapes/' + shape_dict[shape1] + '.png')
        shape2_img_train_2.setImage('task/stimuli/shapes/' + shape_dict[shape2] + '.png')
        shape3_img_train_2.setImage('task/stimuli/shapes/' + shape_dict[shape3] + '.png')
        shape4_img_train_2.setImage('task/stimuli/shapes/' + shape_dict[shape4] + '.png')
        shape5_img_train_2.setImage('task/stimuli/shapes/' + shape_dict[shape5] + '.png')
        NumTrialRemaining_train_2.setText('You are on ' + str(trials. thisN + 1) + ' of ' + str(len(trials.trialList)) + ' training trials'
        )
        response_indicator.setOpacity(opac)
        response_indicator.setPos((x_pos_response, -0.2))
        # store start times for training_trial_response
        training_trial_response.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        training_trial_response.tStart = globalClock.getTime(format='float')
        training_trial_response.status = STARTED
        thisExp.addData('training_trial_response.started', training_trial_response.tStart)
        training_trial_response.maxDuration = None
        # keep track of which components have finished
        training_trial_responseComponents = training_trial_response.components
        for thisComponent in training_trial_response.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "training_trial_response" ---
        thisExp.currentRoutine = training_trial_response
        training_trial_response.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine and routineTimer.getTime() < 0.1:
            # if trial has changed, end Routine now
            if hasattr(thisTrial, 'status') and thisTrial.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            
            # *text_intro_43* updates
            
            # if text_intro_43 is starting this frame...
            if text_intro_43.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                text_intro_43.frameNStart = frameN  # exact frame index
                text_intro_43.tStart = t  # local t and not account for scr refresh
                text_intro_43.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(text_intro_43, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'text_intro_43.started')
                # update status
                text_intro_43.status = STARTED
                text_intro_43.setAutoDraw(True)
            
            # if text_intro_43 is active this frame...
            if text_intro_43.status == STARTED:
                # update params
                pass
            
            # if text_intro_43 is stopping this frame...
            if text_intro_43.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > text_intro_43.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    text_intro_43.tStop = t  # not accounting for scr refresh
                    text_intro_43.tStopRefresh = tThisFlipGlobal  # on global time
                    text_intro_43.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'text_intro_43.stopped')
                    # update status
                    text_intro_43.status = FINISHED
                    text_intro_43.setAutoDraw(False)
            
            # *shape1_img_train_2* updates
            
            # if shape1_img_train_2 is starting this frame...
            if shape1_img_train_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape1_img_train_2.frameNStart = frameN  # exact frame index
                shape1_img_train_2.tStart = t  # local t and not account for scr refresh
                shape1_img_train_2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape1_img_train_2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape1_img_train_2.started')
                # update status
                shape1_img_train_2.status = STARTED
                shape1_img_train_2.setAutoDraw(True)
            
            # if shape1_img_train_2 is active this frame...
            if shape1_img_train_2.status == STARTED:
                # update params
                pass
            
            # if shape1_img_train_2 is stopping this frame...
            if shape1_img_train_2.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > shape1_img_train_2.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    shape1_img_train_2.tStop = t  # not accounting for scr refresh
                    shape1_img_train_2.tStopRefresh = tThisFlipGlobal  # on global time
                    shape1_img_train_2.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'shape1_img_train_2.stopped')
                    # update status
                    shape1_img_train_2.status = FINISHED
                    shape1_img_train_2.setAutoDraw(False)
            
            # *shape2_img_train_2* updates
            
            # if shape2_img_train_2 is starting this frame...
            if shape2_img_train_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape2_img_train_2.frameNStart = frameN  # exact frame index
                shape2_img_train_2.tStart = t  # local t and not account for scr refresh
                shape2_img_train_2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape2_img_train_2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape2_img_train_2.started')
                # update status
                shape2_img_train_2.status = STARTED
                shape2_img_train_2.setAutoDraw(True)
            
            # if shape2_img_train_2 is active this frame...
            if shape2_img_train_2.status == STARTED:
                # update params
                pass
            
            # if shape2_img_train_2 is stopping this frame...
            if shape2_img_train_2.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > shape2_img_train_2.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    shape2_img_train_2.tStop = t  # not accounting for scr refresh
                    shape2_img_train_2.tStopRefresh = tThisFlipGlobal  # on global time
                    shape2_img_train_2.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'shape2_img_train_2.stopped')
                    # update status
                    shape2_img_train_2.status = FINISHED
                    shape2_img_train_2.setAutoDraw(False)
            
            # *shape3_img_train_2* updates
            
            # if shape3_img_train_2 is starting this frame...
            if shape3_img_train_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape3_img_train_2.frameNStart = frameN  # exact frame index
                shape3_img_train_2.tStart = t  # local t and not account for scr refresh
                shape3_img_train_2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape3_img_train_2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape3_img_train_2.started')
                # update status
                shape3_img_train_2.status = STARTED
                shape3_img_train_2.setAutoDraw(True)
            
            # if shape3_img_train_2 is active this frame...
            if shape3_img_train_2.status == STARTED:
                # update params
                pass
            
            # if shape3_img_train_2 is stopping this frame...
            if shape3_img_train_2.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > shape3_img_train_2.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    shape3_img_train_2.tStop = t  # not accounting for scr refresh
                    shape3_img_train_2.tStopRefresh = tThisFlipGlobal  # on global time
                    shape3_img_train_2.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'shape3_img_train_2.stopped')
                    # update status
                    shape3_img_train_2.status = FINISHED
                    shape3_img_train_2.setAutoDraw(False)
            
            # *shape4_img_train_2* updates
            
            # if shape4_img_train_2 is starting this frame...
            if shape4_img_train_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape4_img_train_2.frameNStart = frameN  # exact frame index
                shape4_img_train_2.tStart = t  # local t and not account for scr refresh
                shape4_img_train_2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape4_img_train_2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape4_img_train_2.started')
                # update status
                shape4_img_train_2.status = STARTED
                shape4_img_train_2.setAutoDraw(True)
            
            # if shape4_img_train_2 is active this frame...
            if shape4_img_train_2.status == STARTED:
                # update params
                pass
            
            # if shape4_img_train_2 is stopping this frame...
            if shape4_img_train_2.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > shape4_img_train_2.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    shape4_img_train_2.tStop = t  # not accounting for scr refresh
                    shape4_img_train_2.tStopRefresh = tThisFlipGlobal  # on global time
                    shape4_img_train_2.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'shape4_img_train_2.stopped')
                    # update status
                    shape4_img_train_2.status = FINISHED
                    shape4_img_train_2.setAutoDraw(False)
            
            # *shape5_img_train_2* updates
            
            # if shape5_img_train_2 is starting this frame...
            if shape5_img_train_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape5_img_train_2.frameNStart = frameN  # exact frame index
                shape5_img_train_2.tStart = t  # local t and not account for scr refresh
                shape5_img_train_2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape5_img_train_2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape5_img_train_2.started')
                # update status
                shape5_img_train_2.status = STARTED
                shape5_img_train_2.setAutoDraw(True)
            
            # if shape5_img_train_2 is active this frame...
            if shape5_img_train_2.status == STARTED:
                # update params
                pass
            
            # if shape5_img_train_2 is stopping this frame...
            if shape5_img_train_2.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > shape5_img_train_2.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    shape5_img_train_2.tStop = t  # not accounting for scr refresh
                    shape5_img_train_2.tStopRefresh = tThisFlipGlobal  # on global time
                    shape5_img_train_2.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'shape5_img_train_2.stopped')
                    # update status
                    shape5_img_train_2.status = FINISHED
                    shape5_img_train_2.setAutoDraw(False)
            
            # *NumTrialRemaining_train_2* updates
            
            # if NumTrialRemaining_train_2 is starting this frame...
            if NumTrialRemaining_train_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                NumTrialRemaining_train_2.frameNStart = frameN  # exact frame index
                NumTrialRemaining_train_2.tStart = t  # local t and not account for scr refresh
                NumTrialRemaining_train_2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(NumTrialRemaining_train_2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'NumTrialRemaining_train_2.started')
                # update status
                NumTrialRemaining_train_2.status = STARTED
                NumTrialRemaining_train_2.setAutoDraw(True)
            
            # if NumTrialRemaining_train_2 is active this frame...
            if NumTrialRemaining_train_2.status == STARTED:
                # update params
                pass
            
            # if NumTrialRemaining_train_2 is stopping this frame...
            if NumTrialRemaining_train_2.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > NumTrialRemaining_train_2.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    NumTrialRemaining_train_2.tStop = t  # not accounting for scr refresh
                    NumTrialRemaining_train_2.tStopRefresh = tThisFlipGlobal  # on global time
                    NumTrialRemaining_train_2.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'NumTrialRemaining_train_2.stopped')
                    # update status
                    NumTrialRemaining_train_2.status = FINISHED
                    NumTrialRemaining_train_2.setAutoDraw(False)
            
            # *horse_left_5* updates
            
            # if horse_left_5 is starting this frame...
            if horse_left_5.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                horse_left_5.frameNStart = frameN  # exact frame index
                horse_left_5.tStart = t  # local t and not account for scr refresh
                horse_left_5.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(horse_left_5, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'horse_left_5.started')
                # update status
                horse_left_5.status = STARTED
                horse_left_5.setAutoDraw(True)
            
            # if horse_left_5 is active this frame...
            if horse_left_5.status == STARTED:
                # update params
                pass
            
            # if horse_left_5 is stopping this frame...
            if horse_left_5.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > horse_left_5.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    horse_left_5.tStop = t  # not accounting for scr refresh
                    horse_left_5.tStopRefresh = tThisFlipGlobal  # on global time
                    horse_left_5.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'horse_left_5.stopped')
                    # update status
                    horse_left_5.status = FINISHED
                    horse_left_5.setAutoDraw(False)
            
            # *horse_right_5* updates
            
            # if horse_right_5 is starting this frame...
            if horse_right_5.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                horse_right_5.frameNStart = frameN  # exact frame index
                horse_right_5.tStart = t  # local t and not account for scr refresh
                horse_right_5.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(horse_right_5, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'horse_right_5.started')
                # update status
                horse_right_5.status = STARTED
                horse_right_5.setAutoDraw(True)
            
            # if horse_right_5 is active this frame...
            if horse_right_5.status == STARTED:
                # update params
                pass
            
            # if horse_right_5 is stopping this frame...
            if horse_right_5.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > horse_right_5.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    horse_right_5.tStop = t  # not accounting for scr refresh
                    horse_right_5.tStopRefresh = tThisFlipGlobal  # on global time
                    horse_right_5.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'horse_right_5.stopped')
                    # update status
                    horse_right_5.status = FINISHED
                    horse_right_5.setAutoDraw(False)
            
            # *response_indicator* updates
            
            # if response_indicator is starting this frame...
            if response_indicator.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                response_indicator.frameNStart = frameN  # exact frame index
                response_indicator.tStart = t  # local t and not account for scr refresh
                response_indicator.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(response_indicator, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'response_indicator.started')
                # update status
                response_indicator.status = STARTED
                response_indicator.setAutoDraw(True)
            
            # if response_indicator is active this frame...
            if response_indicator.status == STARTED:
                # update params
                pass
            
            # if response_indicator is stopping this frame...
            if response_indicator.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > response_indicator.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    response_indicator.tStop = t  # not accounting for scr refresh
                    response_indicator.tStopRefresh = tThisFlipGlobal  # on global time
                    response_indicator.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'response_indicator.stopped')
                    # update status
                    response_indicator.status = FINISHED
                    response_indicator.setAutoDraw(False)
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=training_trial_response,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                training_trial_response.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if training_trial_response.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in training_trial_response.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "training_trial_response" ---
        for thisComponent in training_trial_response.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for training_trial_response
        training_trial_response.tStop = globalClock.getTime(format='float')
        training_trial_response.tStopRefresh = tThisFlipGlobal
        thisExp.addData('training_trial_response.stopped', training_trial_response.tStop)
        # using non-slip timing so subtract the expected duration of this Routine (unless ended on request)
        if training_trial_response.maxDurationReached:
            routineTimer.addTime(-training_trial_response.maxDuration)
        elif training_trial_response.forceEnded:
            routineTimer.reset()
        else:
            routineTimer.addTime(-0.100000)
        
        # --- Prepare to start Routine "training_feedback_2" ---
        # create an object to store info about Routine training_feedback_2
        training_feedback_2 = data.Routine(
            name='training_feedback_2',
            components=[key_resp_train_feedback_2, text_feedback_train_2, NumTrialRemaining_trainfeedback_2, horse_left_14, horse_right_14, medal_3, response_indicator_8, text_intro_44],
        )
        training_feedback_2.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        # Run 'Begin Routine' code from code_testfeedback
        if key_resp_train.keys:  
            num_completed = num_completed + 1
            if key_resp_train.corr: 
                msg = "Correct"
                opac=1
                num_accurate = num_accurate + 1
                counter = counter + 1
                yes_money_opac = 1
            else:
                msg = "Incorrect"
                opac=1
                counter = max(counter - 1, 0)
                no_money_opac = 1
        else:
            msg = "Elapsed"  
            opac=0
        # create starting attributes for key_resp_train_feedback_2
        key_resp_train_feedback_2.keys = []
        key_resp_train_feedback_2.rt = []
        _key_resp_train_feedback_2_allKeys = []
        text_feedback_train_2.setText(msg)
        NumTrialRemaining_trainfeedback_2.setText('You are on ' + str(trials. thisN + 1) + ' of ' + str(len(trials.trialList)) + ' training trials'
        )
        medal_3.setPos((x_pos_medal, -0.3))
        response_indicator_8.setOpacity(opac)
        response_indicator_8.setPos((x_pos_response, -0.2))
        # store start times for training_feedback_2
        training_feedback_2.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        training_feedback_2.tStart = globalClock.getTime(format='float')
        training_feedback_2.status = STARTED
        thisExp.addData('training_feedback_2.started', training_feedback_2.tStart)
        training_feedback_2.maxDuration = None
        # keep track of which components have finished
        training_feedback_2Components = training_feedback_2.components
        for thisComponent in training_feedback_2.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "training_feedback_2" ---
        thisExp.currentRoutine = training_feedback_2
        training_feedback_2.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine:
            # if trial has changed, end Routine now
            if hasattr(thisTrial, 'status') and thisTrial.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            
            # *key_resp_train_feedback_2* updates
            waitOnFlip = False
            
            # if key_resp_train_feedback_2 is starting this frame...
            if key_resp_train_feedback_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                key_resp_train_feedback_2.frameNStart = frameN  # exact frame index
                key_resp_train_feedback_2.tStart = t  # local t and not account for scr refresh
                key_resp_train_feedback_2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(key_resp_train_feedback_2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'key_resp_train_feedback_2.started')
                # update status
                key_resp_train_feedback_2.status = STARTED
                # keyboard checking is just starting
                waitOnFlip = True
                win.callOnFlip(key_resp_train_feedback_2.clock.reset)  # t=0 on next screen flip
                win.callOnFlip(key_resp_train_feedback_2.clearEvents, eventType='keyboard')  # clear events on next screen flip
            if key_resp_train_feedback_2.status == STARTED and not waitOnFlip:
                theseKeys = key_resp_train_feedback_2.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
                _key_resp_train_feedback_2_allKeys.extend(theseKeys)
                if len(_key_resp_train_feedback_2_allKeys):
                    key_resp_train_feedback_2.keys = _key_resp_train_feedback_2_allKeys[-1].name  # just the last key pressed
                    key_resp_train_feedback_2.rt = _key_resp_train_feedback_2_allKeys[-1].rt
                    key_resp_train_feedback_2.duration = _key_resp_train_feedback_2_allKeys[-1].duration
                    # a response ends the routine
                    continueRoutine = False
            
            # *text_feedback_train_2* updates
            
            # if text_feedback_train_2 is starting this frame...
            if text_feedback_train_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                text_feedback_train_2.frameNStart = frameN  # exact frame index
                text_feedback_train_2.tStart = t  # local t and not account for scr refresh
                text_feedback_train_2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(text_feedback_train_2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'text_feedback_train_2.started')
                # update status
                text_feedback_train_2.status = STARTED
                text_feedback_train_2.setAutoDraw(True)
            
            # if text_feedback_train_2 is active this frame...
            if text_feedback_train_2.status == STARTED:
                # update params
                pass
            
            # *NumTrialRemaining_trainfeedback_2* updates
            
            # if NumTrialRemaining_trainfeedback_2 is starting this frame...
            if NumTrialRemaining_trainfeedback_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                NumTrialRemaining_trainfeedback_2.frameNStart = frameN  # exact frame index
                NumTrialRemaining_trainfeedback_2.tStart = t  # local t and not account for scr refresh
                NumTrialRemaining_trainfeedback_2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(NumTrialRemaining_trainfeedback_2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'NumTrialRemaining_trainfeedback_2.started')
                # update status
                NumTrialRemaining_trainfeedback_2.status = STARTED
                NumTrialRemaining_trainfeedback_2.setAutoDraw(True)
            
            # if NumTrialRemaining_trainfeedback_2 is active this frame...
            if NumTrialRemaining_trainfeedback_2.status == STARTED:
                # update params
                pass
            
            # *horse_left_14* updates
            
            # if horse_left_14 is starting this frame...
            if horse_left_14.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                horse_left_14.frameNStart = frameN  # exact frame index
                horse_left_14.tStart = t  # local t and not account for scr refresh
                horse_left_14.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(horse_left_14, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'horse_left_14.started')
                # update status
                horse_left_14.status = STARTED
                horse_left_14.setAutoDraw(True)
            
            # if horse_left_14 is active this frame...
            if horse_left_14.status == STARTED:
                # update params
                pass
            
            # *horse_right_14* updates
            
            # if horse_right_14 is starting this frame...
            if horse_right_14.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                horse_right_14.frameNStart = frameN  # exact frame index
                horse_right_14.tStart = t  # local t and not account for scr refresh
                horse_right_14.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(horse_right_14, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'horse_right_14.started')
                # update status
                horse_right_14.status = STARTED
                horse_right_14.setAutoDraw(True)
            
            # if horse_right_14 is active this frame...
            if horse_right_14.status == STARTED:
                # update params
                pass
            
            # *medal_3* updates
            
            # if medal_3 is starting this frame...
            if medal_3.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                medal_3.frameNStart = frameN  # exact frame index
                medal_3.tStart = t  # local t and not account for scr refresh
                medal_3.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(medal_3, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'medal_3.started')
                # update status
                medal_3.status = STARTED
                medal_3.setAutoDraw(True)
            
            # if medal_3 is active this frame...
            if medal_3.status == STARTED:
                # update params
                pass
            
            # *response_indicator_8* updates
            
            # if response_indicator_8 is starting this frame...
            if response_indicator_8.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                response_indicator_8.frameNStart = frameN  # exact frame index
                response_indicator_8.tStart = t  # local t and not account for scr refresh
                response_indicator_8.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(response_indicator_8, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'response_indicator_8.started')
                # update status
                response_indicator_8.status = STARTED
                response_indicator_8.setAutoDraw(True)
            
            # if response_indicator_8 is active this frame...
            if response_indicator_8.status == STARTED:
                # update params
                pass
            
            # *text_intro_44* updates
            
            # if text_intro_44 is starting this frame...
            if text_intro_44.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                text_intro_44.frameNStart = frameN  # exact frame index
                text_intro_44.tStart = t  # local t and not account for scr refresh
                text_intro_44.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(text_intro_44, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'text_intro_44.started')
                # update status
                text_intro_44.status = STARTED
                text_intro_44.setAutoDraw(True)
            
            # if text_intro_44 is active this frame...
            if text_intro_44.status == STARTED:
                # update params
                pass
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=training_feedback_2,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                training_feedback_2.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if training_feedback_2.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in training_feedback_2.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "training_feedback_2" ---
        for thisComponent in training_feedback_2.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for training_feedback_2
        training_feedback_2.tStop = globalClock.getTime(format='float')
        training_feedback_2.tStopRefresh = tThisFlipGlobal
        thisExp.addData('training_feedback_2.stopped', training_feedback_2.tStop)
        # Run 'End Routine' code from code_testfeedback
        opac=0
        yes_money_opac = 0
        no_money_opac = 0
        # check responses
        if key_resp_train_feedback_2.keys in ['', [], None]:  # No response was made
            key_resp_train_feedback_2.keys = None
        trials.addData('key_resp_train_feedback_2.keys',key_resp_train_feedback_2.keys)
        if key_resp_train_feedback_2.keys != None:  # we had a response
            trials.addData('key_resp_train_feedback_2.rt', key_resp_train_feedback_2.rt)
            trials.addData('key_resp_train_feedback_2.duration', key_resp_train_feedback_2.duration)
        # the Routine "training_feedback_2" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset()
        # mark thisTrial as finished
        if hasattr(thisTrial, 'status'):
            thisTrial.status = FINISHED
        # if awaiting a pause, pause now
        if trials.status == PAUSED:
            thisExp.status = PAUSED
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[globalClock], 
            )
            # once done pausing, restore running status
            trials.status = STARTED
        thisExp.nextEntry()
        
    # completed 1.0 repeats of 'trials'
    trials.status = FINISHED
    
    if thisSession is not None:
        # if running in a Session with a Liaison client, send data up to now
        thisSession.sendExperimentData()
    
    # --- Prepare to start Routine "transition_msg1" ---
    # create an object to store info about Routine transition_msg1
    transition_msg1 = data.Routine(
        name='transition_msg1',
        components=[text_tra_top, text_tra_bold, text_tra_bottom, key],
    )
    transition_msg1.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # create starting attributes for key
    key.keys = []
    key.rt = []
    _key_allKeys = []
    # Run 'Begin Routine' code from code_15
    num_completed = 0
    counter = 0
    num_accurate = 0
    
    # store start times for transition_msg1
    transition_msg1.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    transition_msg1.tStart = globalClock.getTime(format='float')
    transition_msg1.status = STARTED
    thisExp.addData('transition_msg1.started', transition_msg1.tStart)
    transition_msg1.maxDuration = None
    # keep track of which components have finished
    transition_msg1Components = transition_msg1.components
    for thisComponent in transition_msg1.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "transition_msg1" ---
    thisExp.currentRoutine = transition_msg1
    transition_msg1.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *text_tra_top* updates
        if text_tra_top.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            text_tra_top.frameNStart = frameN
            text_tra_top.tStart = t
            text_tra_top.tStartRefresh = tThisFlipGlobal
            win.timeOnFlip(text_tra_top, 'tStartRefresh')
            thisExp.timestampOnFlip(win, 'text_tra_top.started')
            text_tra_top.status = STARTED
            text_tra_top.setAutoDraw(True)
        if text_tra_top.status == STARTED:
            pass
        
        # *text_tra_bold* updates
        if text_tra_bold.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            text_tra_bold.frameNStart = frameN
            text_tra_bold.tStart = t
            text_tra_bold.tStartRefresh = tThisFlipGlobal
            win.timeOnFlip(text_tra_bold, 'tStartRefresh')
            thisExp.timestampOnFlip(win, 'text_tra_bold.started')
            text_tra_bold.status = STARTED
            text_tra_bold.setAutoDraw(True)
        if text_tra_bold.status == STARTED:
            pass
        
        # *text_tra_bottom* updates
        if text_tra_bottom.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            text_tra_bottom.frameNStart = frameN
            text_tra_bottom.tStart = t
            text_tra_bottom.tStartRefresh = tThisFlipGlobal
            win.timeOnFlip(text_tra_bottom, 'tStartRefresh')
            thisExp.timestampOnFlip(win, 'text_tra_bottom.started')
            text_tra_bottom.status = STARTED
            text_tra_bottom.setAutoDraw(True)
        if text_tra_bottom.status == STARTED:
            pass
        
        # *key* updates
        waitOnFlip = False
        
        # if key is starting this frame...
        if key.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            key.frameNStart = frameN  # exact frame index
            key.tStart = t  # local t and not account for scr refresh
            key.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(key, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'key.started')
            # update status
            key.status = STARTED
            # keyboard checking is just starting
            waitOnFlip = True
            win.callOnFlip(key.clock.reset)  # t=0 on next screen flip
            win.callOnFlip(key.clearEvents, eventType='keyboard')  # clear events on next screen flip
        if key.status == STARTED and not waitOnFlip:
            theseKeys = key.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
            _key_allKeys.extend(theseKeys)
            if len(_key_allKeys):
                key.keys = _key_allKeys[-1].name  # just the last key pressed
                key.rt = _key_allKeys[-1].rt
                key.duration = _key_allKeys[-1].duration
                # a response ends the routine
                continueRoutine = False
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=transition_msg1,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            transition_msg1.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if transition_msg1.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in transition_msg1.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "transition_msg1" ---
    for thisComponent in transition_msg1.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for transition_msg1
    transition_msg1.tStop = globalClock.getTime(format='float')
    transition_msg1.tStopRefresh = tThisFlipGlobal
    thisExp.addData('transition_msg1.stopped', transition_msg1.tStop)
    # check responses
    if key.keys in ['', [], None]:  # No response was made
        key.keys = None
    thisExp.addData('key.keys',key.keys)
    if key.keys != None:  # we had a response
        thisExp.addData('key.rt', key.rt)
        thisExp.addData('key.duration', key.duration)
    thisExp.nextEntry()
    # the Routine "transition_msg1" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # --- Prepare to start Routine "bonus_practice_intro" ---
    # create an object to store info about Routine bonus_practice_intro
    bonus_practice_intro = data.Routine(
        name='bonus_practice_intro',
        components=[text_bonus_practice, key_resp_bonus_practice],
    )
    bonus_practice_intro.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # create starting attributes for key_resp_bonus_practice
    key_resp_bonus_practice.keys = []
    key_resp_bonus_practice.rt = []
    _key_resp_bonus_practice_allKeys = []
    # store start times for bonus_practice_intro
    bonus_practice_intro.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    bonus_practice_intro.tStart = globalClock.getTime(format='float')
    bonus_practice_intro.status = STARTED
    thisExp.addData('bonus_practice_intro.started', bonus_practice_intro.tStart)
    bonus_practice_intro.maxDuration = None
    # keep track of which components have finished
    bonus_practice_introComponents = bonus_practice_intro.components
    for thisComponent in bonus_practice_intro.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "bonus_practice_intro" ---
    thisExp.currentRoutine = bonus_practice_intro
    bonus_practice_intro.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1
        # update/draw components on each frame
        
        # *text_bonus_practice* updates
        if text_bonus_practice.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            text_bonus_practice.frameNStart = frameN
            text_bonus_practice.tStart = t
            text_bonus_practice.tStartRefresh = tThisFlipGlobal
            win.timeOnFlip(text_bonus_practice, 'tStartRefresh')
            thisExp.timestampOnFlip(win, 'text_bonus_practice.started')
            text_bonus_practice.status = STARTED
            text_bonus_practice.setAutoDraw(True)
        if text_bonus_practice.status == STARTED:
            pass
        
        # *key_resp_bonus_practice* updates
        waitOnFlip = False
        if key_resp_bonus_practice.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            key_resp_bonus_practice.frameNStart = frameN
            key_resp_bonus_practice.tStart = t
            key_resp_bonus_practice.tStartRefresh = tThisFlipGlobal
            win.timeOnFlip(key_resp_bonus_practice, 'tStartRefresh')
            thisExp.timestampOnFlip(win, 'key_resp_bonus_practice.started')
            key_resp_bonus_practice.status = STARTED
            waitOnFlip = True
            win.callOnFlip(key_resp_bonus_practice.clock.reset)
            win.callOnFlip(key_resp_bonus_practice.clearEvents, eventType='keyboard')
        if key_resp_bonus_practice.status == STARTED and not waitOnFlip:
            theseKeys = key_resp_bonus_practice.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
            _key_resp_bonus_practice_allKeys.extend(theseKeys)
            if len(_key_resp_bonus_practice_allKeys):
                key_resp_bonus_practice.keys = _key_resp_bonus_practice_allKeys[-1].name
                key_resp_bonus_practice.rt = _key_resp_bonus_practice_allKeys[-1].rt
                key_resp_bonus_practice.duration = _key_resp_bonus_practice_allKeys[-1].duration
                continueRoutine = False
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, win=win,
                timers=[routineTimer, globalClock],
                currentRoutine=bonus_practice_intro,
            )
            continue
        if not continueRoutine:
            bonus_practice_intro.forceEnded = routineForceEnded = True
        if bonus_practice_intro.forceEnded or routineForceEnded:
            break
        continueRoutine = False
        for thisComponent in bonus_practice_intro.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break
        if continueRoutine:
            win.flip()
    
    # --- Ending Routine "bonus_practice_intro" ---
    for thisComponent in bonus_practice_intro.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    bonus_practice_intro.tStop = globalClock.getTime(format='float')
    bonus_practice_intro.tStopRefresh = tThisFlipGlobal
    thisExp.addData('bonus_practice_intro.stopped', bonus_practice_intro.tStop)
    if key_resp_bonus_practice.keys in ['', [], None]:
        key_resp_bonus_practice.keys = None
    thisExp.addData('key_resp_bonus_practice.keys', key_resp_bonus_practice.keys)
    if key_resp_bonus_practice.keys != None:
        thisExp.addData('key_resp_bonus_practice.rt', key_resp_bonus_practice.rt)
        thisExp.addData('key_resp_bonus_practice.duration', key_resp_bonus_practice.duration)
    thisExp.nextEntry()
    routineTimer.reset()
    
    # set up handler to look after randomisation of conditions etc
    pretesting_trials = data.TrialHandler2(
        name='pretesting_trials',
        nReps=1.0, 
        method='random', 
        extraInfo=expInfo, 
        originPath=-1, 
        trialList=data.importConditions('task/trial-sequences/actual/pretesting_25.xlsx'), 
        seed=None, 
        isTrials=True, 
    )
    thisExp.addLoop(pretesting_trials)  # add the loop to the experiment
    thisPretesting_trial = pretesting_trials.trialList[0]  # so we can initialise stimuli with some values
    # abbreviate parameter names if possible (e.g. rgb = thisPretesting_trial.rgb)
    if thisPretesting_trial != None:
        for paramName in thisPretesting_trial:
            globals()[paramName] = thisPretesting_trial[paramName]
    if thisSession is not None:
        # if running in a Session with a Liaison client, send data up to now
        thisSession.sendExperimentData()
    
    for thisPretesting_trial in pretesting_trials:
        pretesting_trials.status = STARTED
        if hasattr(thisPretesting_trial, 'status'):
            thisPretesting_trial.status = STARTED
        currentLoop = pretesting_trials
        thisExp.timestampOnFlip(win, 'thisRow.t', format=globalClock.format)
        if thisSession is not None:
            # if running in a Session with a Liaison client, send data up to now
            thisSession.sendExperimentData()
        # abbreviate parameter names if possible (e.g. rgb = thisPretesting_trial.rgb)
        if thisPretesting_trial != None:
            for paramName in thisPretesting_trial:
                globals()[paramName] = thisPretesting_trial[paramName]
        
        # --- Prepare to start Routine "pretesting_trial" ---
        # create an object to store info about Routine pretesting_trial
        pretesting_trial = data.Routine(
            name='pretesting_trial',
            components=[shape1_img_test_12, shape2_img_test_12, shape3_img_test_12, shape4_img_test_12, shape5_img_test_12, NumTrialRemaining_test_12, horse_left, horse_right, key_resp_pretesting, text_intro1111_2],
        )
        pretesting_trial.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        shape1_img_test_12.setPos((place1[0], place1[1]))
        shape1_img_test_12.setSize((size[0], size[1]))
        shape1_img_test_12.setImage('task/stimuli/shapes/' + shape_dict[shape1] + '.png')
        shape2_img_test_12.setPos((place2[0], place2[1]))
        shape2_img_test_12.setSize((size[0], size[1]))
        shape2_img_test_12.setImage('task/stimuli/shapes/' + shape_dict[shape2] + '.png')
        shape3_img_test_12.setPos((place3[0], place3[1]))
        shape3_img_test_12.setSize((size[0], size[1]))
        shape3_img_test_12.setImage('task/stimuli/shapes/' + shape_dict[shape3] + '.png')
        shape4_img_test_12.setPos((place4[0], place4[1]))
        shape4_img_test_12.setSize((size[0], size[1]))
        shape4_img_test_12.setImage('task/stimuli/shapes/' + shape_dict[shape4] + '.png')
        shape5_img_test_12.setPos((place5[0], place5[1]))
        shape5_img_test_12.setSize((size[0], size[1]))
        shape5_img_test_12.setImage('task/stimuli/shapes/' + shape_dict[shape5] + '.png')
        NumTrialRemaining_test_12.setText('You are on ' + str(num_completed+1) + ' of 25 practice trials')
        # Run 'Begin Routine' code from code_16
        thisExp.addData('trial_index', trial_ind)
        thisExp.addData('type', '600_trials')
        thisExp.addData('num_completed', num_completed)
        thisExp.addData('counter', counter)
        
        if location_dict[distr] == "left":
            x_pos_medal_test = -0.6
        else:
            x_pos_medal_test = 0.6
        horse_left.setImage('task/stimuli/horses/' + color_dict[left_distr] + '_payoff.png')
        horse_right.setImage('task/stimuli/horses/' + color_dict[right_distr] + '_payoff.png')
        # create starting attributes for key_resp_pretesting
        key_resp_pretesting.keys = []
        key_resp_pretesting.rt = []
        _key_resp_pretesting_allKeys = []
        # store start times for pretesting_trial
        pretesting_trial.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        pretesting_trial.tStart = globalClock.getTime(format='float')
        pretesting_trial.status = STARTED
        thisExp.addData('pretesting_trial.started', pretesting_trial.tStart)
        pretesting_trial.maxDuration = None
        # keep track of which components have finished
        pretesting_trialComponents = pretesting_trial.components
        for thisComponent in pretesting_trial.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "pretesting_trial" ---
        thisExp.currentRoutine = pretesting_trial
        pretesting_trial.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine:
            # if trial has changed, end Routine now
            if hasattr(thisPretesting_trial, 'status') and thisPretesting_trial.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            
            # *shape1_img_test_12* updates
            
            # if shape1_img_test_12 is starting this frame...
            if shape1_img_test_12.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape1_img_test_12.frameNStart = frameN  # exact frame index
                shape1_img_test_12.tStart = t  # local t and not account for scr refresh
                shape1_img_test_12.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape1_img_test_12, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape1_img_test_12.started')
                # update status
                shape1_img_test_12.status = STARTED
                shape1_img_test_12.setAutoDraw(True)
            
            # if shape1_img_test_12 is active this frame...
            if shape1_img_test_12.status == STARTED:
                # update params
                pass
            
            # *shape2_img_test_12* updates
            
            # if shape2_img_test_12 is starting this frame...
            if shape2_img_test_12.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape2_img_test_12.frameNStart = frameN  # exact frame index
                shape2_img_test_12.tStart = t  # local t and not account for scr refresh
                shape2_img_test_12.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape2_img_test_12, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape2_img_test_12.started')
                # update status
                shape2_img_test_12.status = STARTED
                shape2_img_test_12.setAutoDraw(True)
            
            # if shape2_img_test_12 is active this frame...
            if shape2_img_test_12.status == STARTED:
                # update params
                pass
            
            # *shape3_img_test_12* updates
            
            # if shape3_img_test_12 is starting this frame...
            if shape3_img_test_12.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape3_img_test_12.frameNStart = frameN  # exact frame index
                shape3_img_test_12.tStart = t  # local t and not account for scr refresh
                shape3_img_test_12.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape3_img_test_12, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape3_img_test_12.started')
                # update status
                shape3_img_test_12.status = STARTED
                shape3_img_test_12.setAutoDraw(True)
            
            # if shape3_img_test_12 is active this frame...
            if shape3_img_test_12.status == STARTED:
                # update params
                pass
            
            # *shape4_img_test_12* updates
            
            # if shape4_img_test_12 is starting this frame...
            if shape4_img_test_12.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape4_img_test_12.frameNStart = frameN  # exact frame index
                shape4_img_test_12.tStart = t  # local t and not account for scr refresh
                shape4_img_test_12.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape4_img_test_12, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape4_img_test_12.started')
                # update status
                shape4_img_test_12.status = STARTED
                shape4_img_test_12.setAutoDraw(True)
            
            # if shape4_img_test_12 is active this frame...
            if shape4_img_test_12.status == STARTED:
                # update params
                pass
            
            # *shape5_img_test_12* updates
            
            # if shape5_img_test_12 is starting this frame...
            if shape5_img_test_12.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape5_img_test_12.frameNStart = frameN  # exact frame index
                shape5_img_test_12.tStart = t  # local t and not account for scr refresh
                shape5_img_test_12.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape5_img_test_12, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape5_img_test_12.started')
                # update status
                shape5_img_test_12.status = STARTED
                shape5_img_test_12.setAutoDraw(True)
            
            # if shape5_img_test_12 is active this frame...
            if shape5_img_test_12.status == STARTED:
                # update params
                pass
            
            # *NumTrialRemaining_test_12* updates
            
            # if NumTrialRemaining_test_12 is starting this frame...
            if NumTrialRemaining_test_12.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                NumTrialRemaining_test_12.frameNStart = frameN  # exact frame index
                NumTrialRemaining_test_12.tStart = t  # local t and not account for scr refresh
                NumTrialRemaining_test_12.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(NumTrialRemaining_test_12, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'NumTrialRemaining_test_12.started')
                # update status
                NumTrialRemaining_test_12.status = STARTED
                NumTrialRemaining_test_12.setAutoDraw(True)
            
            # if NumTrialRemaining_test_12 is active this frame...
            if NumTrialRemaining_test_12.status == STARTED:
                # update params
                pass
            
            # *horse_left* updates
            
            # if horse_left is starting this frame...
            if horse_left.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                horse_left.frameNStart = frameN  # exact frame index
                horse_left.tStart = t  # local t and not account for scr refresh
                horse_left.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(horse_left, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'horse_left.started')
                # update status
                horse_left.status = STARTED
                horse_left.setAutoDraw(True)
            
            # if horse_left is active this frame...
            if horse_left.status == STARTED:
                # update params
                pass
            
            # *horse_right* updates
            
            # if horse_right is starting this frame...
            if horse_right.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                horse_right.frameNStart = frameN  # exact frame index
                horse_right.tStart = t  # local t and not account for scr refresh
                horse_right.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(horse_right, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'horse_right.started')
                # update status
                horse_right.status = STARTED
                horse_right.setAutoDraw(True)
            
            # if horse_right is active this frame...
            if horse_right.status == STARTED:
                # update params
                pass
            
            # *key_resp_pretesting* updates
            waitOnFlip = False
            
            # if key_resp_pretesting is starting this frame...
            if key_resp_pretesting.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                key_resp_pretesting.frameNStart = frameN  # exact frame index
                key_resp_pretesting.tStart = t  # local t and not account for scr refresh
                key_resp_pretesting.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(key_resp_pretesting, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'key_resp_pretesting.started')
                # update status
                key_resp_pretesting.status = STARTED
                # keyboard checking is just starting
                waitOnFlip = True
                win.callOnFlip(key_resp_pretesting.clock.reset)  # t=0 on next screen flip
                win.callOnFlip(key_resp_pretesting.clearEvents, eventType='keyboard')  # clear events on next screen flip
            if key_resp_pretesting.status == STARTED and not waitOnFlip:
                theseKeys = key_resp_pretesting.getKeys(keyList=['left','right'], ignoreKeys=["escape"], waitRelease=False)
                _key_resp_pretesting_allKeys.extend(theseKeys)
                if len(_key_resp_pretesting_allKeys):
                    key_resp_pretesting.keys = _key_resp_pretesting_allKeys[-1].name  # just the last key pressed
                    key_resp_pretesting.rt = _key_resp_pretesting_allKeys[-1].rt
                    key_resp_pretesting.duration = _key_resp_pretesting_allKeys[-1].duration
                    # was this correct?
                    if (key_resp_pretesting.keys == str(location_dict[distr])) or (key_resp_pretesting.keys == location_dict[distr]):
                        key_resp_pretesting.corr = 1
                    else:
                        key_resp_pretesting.corr = 0
                    # a response ends the routine
                    continueRoutine = False
            
            # *text_intro1111_2* updates
            
            # if text_intro1111_2 is starting this frame...
            if text_intro1111_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                text_intro1111_2.frameNStart = frameN  # exact frame index
                text_intro1111_2.tStart = t  # local t and not account for scr refresh
                text_intro1111_2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(text_intro1111_2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'text_intro1111_2.started')
                # update status
                text_intro1111_2.status = STARTED
                text_intro1111_2.setAutoDraw(True)
            
            # if text_intro1111_2 is active this frame...
            if text_intro1111_2.status == STARTED:
                # update params
                pass
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=pretesting_trial,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                pretesting_trial.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if pretesting_trial.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in pretesting_trial.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "pretesting_trial" ---
        for thisComponent in pretesting_trial.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for pretesting_trial
        pretesting_trial.tStop = globalClock.getTime(format='float')
        pretesting_trial.tStopRefresh = tThisFlipGlobal
        thisExp.addData('pretesting_trial.stopped', pretesting_trial.tStop)
        # Run 'End Routine' code from code_16
        if key_resp_pretesting.keys == "left":
            x_pos_response_test = -0.6
        else:
            x_pos_response_test = 0.6
            
        pretesting_keys.append(key_resp_pretesting.keys)
        pretesting_corr.append(key_resp_pretesting.corr)
        # check responses
        if key_resp_pretesting.keys in ['', [], None]:  # No response was made
            key_resp_pretesting.keys = None
            # was no response the correct answer?!
            if str(location_dict[distr]).lower() == 'none':
               key_resp_pretesting.corr = 1;  # correct non-response
            else:
               key_resp_pretesting.corr = 0;  # failed to respond (incorrectly)
        # store data for pretesting_trials (TrialHandler)
        pretesting_trials.addData('key_resp_pretesting.keys',key_resp_pretesting.keys)
        pretesting_trials.addData('key_resp_pretesting.corr', key_resp_pretesting.corr)
        if key_resp_pretesting.keys != None:  # we had a response
            pretesting_trials.addData('key_resp_pretesting.rt', key_resp_pretesting.rt)
            pretesting_trials.addData('key_resp_pretesting.duration', key_resp_pretesting.duration)
        # the Routine "pretesting_trial" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset()
        
        # --- Prepare to start Routine "pretesting_trial_response" ---
        # create an object to store info about Routine pretesting_trial_response
        pretesting_trial_response = data.Routine(
            name='pretesting_trial_response',
            components=[shape1_img_test_13, shape2_img_test_13, shape3_img_test_13, shape4_img_test_13, shape5_img_test_13, horse_left_46, horse_right_46, response_indicator_21, NumTrialRemaining_test_13, text_intro111_2],
        )
        pretesting_trial_response.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        shape1_img_test_13.setPos((place1[0], place1[1]))
        shape1_img_test_13.setSize((size[0], size[1]))
        shape1_img_test_13.setImage('task/stimuli/shapes/' + shape_dict[shape1] + '.png')
        shape2_img_test_13.setPos((place2[0], place2[1]))
        shape2_img_test_13.setSize((size[0], size[1]))
        shape2_img_test_13.setImage('task/stimuli/shapes/' + shape_dict[shape2] + '.png')
        shape3_img_test_13.setPos((place3[0], place3[1]))
        shape3_img_test_13.setSize((size[0], size[1]))
        shape3_img_test_13.setImage('task/stimuli/shapes/' + shape_dict[shape3] + '.png')
        shape4_img_test_13.setPos((place4[0], place4[1]))
        shape4_img_test_13.setSize((size[0], size[1]))
        shape4_img_test_13.setImage('task/stimuli/shapes/' + shape_dict[shape4] + '.png')
        shape5_img_test_13.setPos((place5[0], place5[1]))
        shape5_img_test_13.setSize((size[0], size[1]))
        shape5_img_test_13.setImage('task/stimuli/shapes/' + shape_dict[shape5] + '.png')
        horse_left_46.setImage('task/stimuli/horses/' + color_dict[left_distr] + '_payoff.png')
        horse_right_46.setImage('task/stimuli/horses/' + color_dict[right_distr] + '_payoff.png')
        response_indicator_21.setOpacity(opac)
        response_indicator_21.setPos((x_pos_response_test, -0.2))
        NumTrialRemaining_test_13.setText('You are on ' + str(num_completed) + ' of 25 practice trials')
        # Run 'Begin Routine' code from codetrainfeedback_2
        if key_resp_pretesting.keys: 
            if key_resp_pretesting.corr: 
                msg = ""
                opac=1
            else:
                msg = ""
                opac=1
        else:
            msg = "Elapsed" 
            opac=0
        
        # store start times for pretesting_trial_response
        pretesting_trial_response.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        pretesting_trial_response.tStart = globalClock.getTime(format='float')
        pretesting_trial_response.status = STARTED
        thisExp.addData('pretesting_trial_response.started', pretesting_trial_response.tStart)
        pretesting_trial_response.maxDuration = None
        # keep track of which components have finished
        pretesting_trial_responseComponents = pretesting_trial_response.components
        for thisComponent in pretesting_trial_response.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "pretesting_trial_response" ---
        thisExp.currentRoutine = pretesting_trial_response
        pretesting_trial_response.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine and routineTimer.getTime() < 0.1:
            # if trial has changed, end Routine now
            if hasattr(thisPretesting_trial, 'status') and thisPretesting_trial.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            
            # *shape1_img_test_13* updates
            
            # if shape1_img_test_13 is starting this frame...
            if shape1_img_test_13.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape1_img_test_13.frameNStart = frameN  # exact frame index
                shape1_img_test_13.tStart = t  # local t and not account for scr refresh
                shape1_img_test_13.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape1_img_test_13, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape1_img_test_13.started')
                # update status
                shape1_img_test_13.status = STARTED
                shape1_img_test_13.setAutoDraw(True)
            
            # if shape1_img_test_13 is active this frame...
            if shape1_img_test_13.status == STARTED:
                # update params
                pass
            
            # if shape1_img_test_13 is stopping this frame...
            if shape1_img_test_13.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > shape1_img_test_13.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    shape1_img_test_13.tStop = t  # not accounting for scr refresh
                    shape1_img_test_13.tStopRefresh = tThisFlipGlobal  # on global time
                    shape1_img_test_13.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'shape1_img_test_13.stopped')
                    # update status
                    shape1_img_test_13.status = FINISHED
                    shape1_img_test_13.setAutoDraw(False)
            
            # *shape2_img_test_13* updates
            
            # if shape2_img_test_13 is starting this frame...
            if shape2_img_test_13.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape2_img_test_13.frameNStart = frameN  # exact frame index
                shape2_img_test_13.tStart = t  # local t and not account for scr refresh
                shape2_img_test_13.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape2_img_test_13, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape2_img_test_13.started')
                # update status
                shape2_img_test_13.status = STARTED
                shape2_img_test_13.setAutoDraw(True)
            
            # if shape2_img_test_13 is active this frame...
            if shape2_img_test_13.status == STARTED:
                # update params
                pass
            
            # if shape2_img_test_13 is stopping this frame...
            if shape2_img_test_13.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > shape2_img_test_13.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    shape2_img_test_13.tStop = t  # not accounting for scr refresh
                    shape2_img_test_13.tStopRefresh = tThisFlipGlobal  # on global time
                    shape2_img_test_13.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'shape2_img_test_13.stopped')
                    # update status
                    shape2_img_test_13.status = FINISHED
                    shape2_img_test_13.setAutoDraw(False)
            
            # *shape3_img_test_13* updates
            
            # if shape3_img_test_13 is starting this frame...
            if shape3_img_test_13.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape3_img_test_13.frameNStart = frameN  # exact frame index
                shape3_img_test_13.tStart = t  # local t and not account for scr refresh
                shape3_img_test_13.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape3_img_test_13, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape3_img_test_13.started')
                # update status
                shape3_img_test_13.status = STARTED
                shape3_img_test_13.setAutoDraw(True)
            
            # if shape3_img_test_13 is active this frame...
            if shape3_img_test_13.status == STARTED:
                # update params
                pass
            
            # if shape3_img_test_13 is stopping this frame...
            if shape3_img_test_13.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > shape3_img_test_13.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    shape3_img_test_13.tStop = t  # not accounting for scr refresh
                    shape3_img_test_13.tStopRefresh = tThisFlipGlobal  # on global time
                    shape3_img_test_13.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'shape3_img_test_13.stopped')
                    # update status
                    shape3_img_test_13.status = FINISHED
                    shape3_img_test_13.setAutoDraw(False)
            
            # *shape4_img_test_13* updates
            
            # if shape4_img_test_13 is starting this frame...
            if shape4_img_test_13.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape4_img_test_13.frameNStart = frameN  # exact frame index
                shape4_img_test_13.tStart = t  # local t and not account for scr refresh
                shape4_img_test_13.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape4_img_test_13, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape4_img_test_13.started')
                # update status
                shape4_img_test_13.status = STARTED
                shape4_img_test_13.setAutoDraw(True)
            
            # if shape4_img_test_13 is active this frame...
            if shape4_img_test_13.status == STARTED:
                # update params
                pass
            
            # if shape4_img_test_13 is stopping this frame...
            if shape4_img_test_13.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > shape4_img_test_13.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    shape4_img_test_13.tStop = t  # not accounting for scr refresh
                    shape4_img_test_13.tStopRefresh = tThisFlipGlobal  # on global time
                    shape4_img_test_13.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'shape4_img_test_13.stopped')
                    # update status
                    shape4_img_test_13.status = FINISHED
                    shape4_img_test_13.setAutoDraw(False)
            
            # *shape5_img_test_13* updates
            
            # if shape5_img_test_13 is starting this frame...
            if shape5_img_test_13.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape5_img_test_13.frameNStart = frameN  # exact frame index
                shape5_img_test_13.tStart = t  # local t and not account for scr refresh
                shape5_img_test_13.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape5_img_test_13, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape5_img_test_13.started')
                # update status
                shape5_img_test_13.status = STARTED
                shape5_img_test_13.setAutoDraw(True)
            
            # if shape5_img_test_13 is active this frame...
            if shape5_img_test_13.status == STARTED:
                # update params
                pass
            
            # if shape5_img_test_13 is stopping this frame...
            if shape5_img_test_13.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > shape5_img_test_13.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    shape5_img_test_13.tStop = t  # not accounting for scr refresh
                    shape5_img_test_13.tStopRefresh = tThisFlipGlobal  # on global time
                    shape5_img_test_13.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'shape5_img_test_13.stopped')
                    # update status
                    shape5_img_test_13.status = FINISHED
                    shape5_img_test_13.setAutoDraw(False)
            
            # *horse_left_46* updates
            
            # if horse_left_46 is starting this frame...
            if horse_left_46.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                horse_left_46.frameNStart = frameN  # exact frame index
                horse_left_46.tStart = t  # local t and not account for scr refresh
                horse_left_46.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(horse_left_46, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'horse_left_46.started')
                # update status
                horse_left_46.status = STARTED
                horse_left_46.setAutoDraw(True)
            
            # if horse_left_46 is active this frame...
            if horse_left_46.status == STARTED:
                # update params
                pass
            
            # if horse_left_46 is stopping this frame...
            if horse_left_46.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > horse_left_46.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    horse_left_46.tStop = t  # not accounting for scr refresh
                    horse_left_46.tStopRefresh = tThisFlipGlobal  # on global time
                    horse_left_46.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'horse_left_46.stopped')
                    # update status
                    horse_left_46.status = FINISHED
                    horse_left_46.setAutoDraw(False)
            
            # *horse_right_46* updates
            
            # if horse_right_46 is starting this frame...
            if horse_right_46.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                horse_right_46.frameNStart = frameN  # exact frame index
                horse_right_46.tStart = t  # local t and not account for scr refresh
                horse_right_46.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(horse_right_46, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'horse_right_46.started')
                # update status
                horse_right_46.status = STARTED
                horse_right_46.setAutoDraw(True)
            
            # if horse_right_46 is active this frame...
            if horse_right_46.status == STARTED:
                # update params
                pass
            
            # if horse_right_46 is stopping this frame...
            if horse_right_46.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > horse_right_46.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    horse_right_46.tStop = t  # not accounting for scr refresh
                    horse_right_46.tStopRefresh = tThisFlipGlobal  # on global time
                    horse_right_46.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'horse_right_46.stopped')
                    # update status
                    horse_right_46.status = FINISHED
                    horse_right_46.setAutoDraw(False)
            
            # *response_indicator_21* updates
            
            # if response_indicator_21 is starting this frame...
            if response_indicator_21.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                response_indicator_21.frameNStart = frameN  # exact frame index
                response_indicator_21.tStart = t  # local t and not account for scr refresh
                response_indicator_21.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(response_indicator_21, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'response_indicator_21.started')
                # update status
                response_indicator_21.status = STARTED
                response_indicator_21.setAutoDraw(True)
            
            # if response_indicator_21 is active this frame...
            if response_indicator_21.status == STARTED:
                # update params
                pass
            
            # if response_indicator_21 is stopping this frame...
            if response_indicator_21.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > response_indicator_21.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    response_indicator_21.tStop = t  # not accounting for scr refresh
                    response_indicator_21.tStopRefresh = tThisFlipGlobal  # on global time
                    response_indicator_21.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'response_indicator_21.stopped')
                    # update status
                    response_indicator_21.status = FINISHED
                    response_indicator_21.setAutoDraw(False)
            
            # *NumTrialRemaining_test_13* updates
            
            # if NumTrialRemaining_test_13 is starting this frame...
            if NumTrialRemaining_test_13.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                NumTrialRemaining_test_13.frameNStart = frameN  # exact frame index
                NumTrialRemaining_test_13.tStart = t  # local t and not account for scr refresh
                NumTrialRemaining_test_13.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(NumTrialRemaining_test_13, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'NumTrialRemaining_test_13.started')
                # update status
                NumTrialRemaining_test_13.status = STARTED
                NumTrialRemaining_test_13.setAutoDraw(True)
            
            # if NumTrialRemaining_test_13 is active this frame...
            if NumTrialRemaining_test_13.status == STARTED:
                # update params
                pass
            
            # if NumTrialRemaining_test_13 is stopping this frame...
            if NumTrialRemaining_test_13.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > NumTrialRemaining_test_13.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    NumTrialRemaining_test_13.tStop = t  # not accounting for scr refresh
                    NumTrialRemaining_test_13.tStopRefresh = tThisFlipGlobal  # on global time
                    NumTrialRemaining_test_13.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'NumTrialRemaining_test_13.stopped')
                    # update status
                    NumTrialRemaining_test_13.status = FINISHED
                    NumTrialRemaining_test_13.setAutoDraw(False)
            
            # *text_intro111_2* updates
            
            # if text_intro111_2 is starting this frame...
            if text_intro111_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                text_intro111_2.frameNStart = frameN  # exact frame index
                text_intro111_2.tStart = t  # local t and not account for scr refresh
                text_intro111_2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(text_intro111_2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'text_intro111_2.started')
                # update status
                text_intro111_2.status = STARTED
                text_intro111_2.setAutoDraw(True)
            
            # if text_intro111_2 is active this frame...
            if text_intro111_2.status == STARTED:
                # update params
                pass
            
            # if text_intro111_2 is stopping this frame...
            if text_intro111_2.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > text_intro111_2.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    text_intro111_2.tStop = t  # not accounting for scr refresh
                    text_intro111_2.tStopRefresh = tThisFlipGlobal  # on global time
                    text_intro111_2.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'text_intro111_2.stopped')
                    # update status
                    text_intro111_2.status = FINISHED
                    text_intro111_2.setAutoDraw(False)
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=pretesting_trial_response,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                pretesting_trial_response.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if pretesting_trial_response.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in pretesting_trial_response.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "pretesting_trial_response" ---
        for thisComponent in pretesting_trial_response.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for pretesting_trial_response
        pretesting_trial_response.tStop = globalClock.getTime(format='float')
        pretesting_trial_response.tStopRefresh = tThisFlipGlobal
        thisExp.addData('pretesting_trial_response.stopped', pretesting_trial_response.tStop)
        # using non-slip timing so subtract the expected duration of this Routine (unless ended on request)
        if pretesting_trial_response.maxDurationReached:
            routineTimer.addTime(-pretesting_trial_response.maxDuration)
        elif pretesting_trial_response.forceEnded:
            routineTimer.reset()
        else:
            routineTimer.addTime(-0.100000)
        
        # --- Prepare to start Routine "pretesting_feedback" ---
        # create an object to store info about Routine pretesting_feedback
        pretesting_feedback = data.Routine(
            name='pretesting_feedback',
            components=[text_feedback_test_5, text_pretest_bonus, NumTrialRemaining_testfeedback_6, medal_7, response_indicator_23, horse_left_47, horse_right_47, key_resp_19, textintro1_2],
        )
        pretesting_feedback.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        # Run 'Begin Routine' code from code_test_feedback_5
        if key_resp_pretesting.keys:  
            num_completed = num_completed + 1
            if key_resp_pretesting.corr: 
                msg = "Correct"
                opac=1
                num_accurate = num_accurate + 1
                counter = counter + 1
                yes_money_opac = 1
            else:
                msg = "Incorrect"
                opac=1
                counter = max(counter - 1, 0)
                no_money_opac = 1
        else:
            msg = "Elapsed"  
            opac=0
        # Compute hypothetical bonus for this pretesting trial
        pretest_bonus_msg = ''
        if key_resp_pretesting.keys:
            key_pressed_side = key_resp_pretesting.keys  # 'left' or 'right'
            chosen_distr_num = 1 if key_pressed_side == location_dict[1] else 2
            chosen_color = color_dict[chosen_distr_num]
            if chosen_color == 'green':
                pretest_bonus = 5
            elif chosen_color == 'purple' and key_resp_pretesting.corr == 1:
                pretest_bonus = 10
            else:
                pretest_bonus = 0
            pretest_bonus_msg = 'If this trial were selected, you would have received $' + str(pretest_bonus) + '.'
            thisExp.addData('pretest_hypothetical_bonus', pretest_bonus)
            thisExp.addData('pretest_chosen_color', chosen_color)
        text_feedback_test_5.setText(msg)
        text_pretest_bonus.setText(pretest_bonus_msg)
        NumTrialRemaining_testfeedback_6.setText('You are on ' + str(num_completed) + ' of 25 practice trials')
        medal_7.setOpacity(opac)
        medal_7.setPos((x_pos_medal_test, -0.3))
        response_indicator_23.setOpacity(opac)
        response_indicator_23.setPos((x_pos_response_test, -0.2))
        horse_left_47.setImage('task/stimuli/horses/' + color_dict[left_distr] + '_payoff.png')
        horse_right_47.setImage('task/stimuli/horses/' + color_dict[right_distr] + '_payoff.png')
        # create starting attributes for key_resp_19
        key_resp_19.keys = []
        key_resp_19.rt = []
        _key_resp_19_allKeys = []
        # store start times for pretesting_feedback
        pretesting_feedback.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        pretesting_feedback.tStart = globalClock.getTime(format='float')
        pretesting_feedback.status = STARTED
        thisExp.addData('pretesting_feedback.started', pretesting_feedback.tStart)
        pretesting_feedback.maxDuration = None
        # keep track of which components have finished
        pretesting_feedbackComponents = pretesting_feedback.components
        for thisComponent in pretesting_feedback.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "pretesting_feedback" ---
        thisExp.currentRoutine = pretesting_feedback
        pretesting_feedback.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine:
            # if trial has changed, end Routine now
            if hasattr(thisPretesting_trial, 'status') and thisPretesting_trial.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            
            # *text_feedback_test_5* updates
            
            # if text_feedback_test_5 is starting this frame...
            if text_feedback_test_5.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                text_feedback_test_5.frameNStart = frameN  # exact frame index
                text_feedback_test_5.tStart = t  # local t and not account for scr refresh
                text_feedback_test_5.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(text_feedback_test_5, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'text_feedback_test_5.started')
                # update status
                text_feedback_test_5.status = STARTED
                text_feedback_test_5.setAutoDraw(True)
            
            # if text_feedback_test_5 is active this frame...
            if text_feedback_test_5.status == STARTED:
                # update params
                pass
            
            # *text_pretest_bonus* updates
            
            # if text_pretest_bonus is starting this frame...
            if text_pretest_bonus.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                text_pretest_bonus.frameNStart = frameN  # exact frame index
                text_pretest_bonus.tStart = t  # local t and not account for scr refresh
                text_pretest_bonus.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(text_pretest_bonus, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'text_pretest_bonus.started')
                # update status
                text_pretest_bonus.status = STARTED
                text_pretest_bonus.setAutoDraw(True)
            
            # if text_pretest_bonus is active this frame...
            if text_pretest_bonus.status == STARTED:
                # update params
                pass
            
            # *NumTrialRemaining_testfeedback_6* updates
            
            # if NumTrialRemaining_testfeedback_6 is starting this frame...
            if NumTrialRemaining_testfeedback_6.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                NumTrialRemaining_testfeedback_6.frameNStart = frameN  # exact frame index
                NumTrialRemaining_testfeedback_6.tStart = t  # local t and not account for scr refresh
                NumTrialRemaining_testfeedback_6.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(NumTrialRemaining_testfeedback_6, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'NumTrialRemaining_testfeedback_6.started')
                # update status
                NumTrialRemaining_testfeedback_6.status = STARTED
                NumTrialRemaining_testfeedback_6.setAutoDraw(True)
            
            # if NumTrialRemaining_testfeedback_6 is active this frame...
            if NumTrialRemaining_testfeedback_6.status == STARTED:
                # update params
                pass
            
            # *medal_7* updates
            
            # if medal_7 is starting this frame...
            if medal_7.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                medal_7.frameNStart = frameN  # exact frame index
                medal_7.tStart = t  # local t and not account for scr refresh
                medal_7.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(medal_7, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'medal_7.started')
                # update status
                medal_7.status = STARTED
                medal_7.setAutoDraw(True)
            
            # if medal_7 is active this frame...
            if medal_7.status == STARTED:
                # update params
                pass
            
            # *response_indicator_23* updates
            
            # if response_indicator_23 is starting this frame...
            if response_indicator_23.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                response_indicator_23.frameNStart = frameN  # exact frame index
                response_indicator_23.tStart = t  # local t and not account for scr refresh
                response_indicator_23.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(response_indicator_23, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'response_indicator_23.started')
                # update status
                response_indicator_23.status = STARTED
                response_indicator_23.setAutoDraw(True)
            
            # if response_indicator_23 is active this frame...
            if response_indicator_23.status == STARTED:
                # update params
                pass
            
            # *horse_left_47* updates
            
            # if horse_left_47 is starting this frame...
            if horse_left_47.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                horse_left_47.frameNStart = frameN  # exact frame index
                horse_left_47.tStart = t  # local t and not account for scr refresh
                horse_left_47.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(horse_left_47, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'horse_left_47.started')
                # update status
                horse_left_47.status = STARTED
                horse_left_47.setAutoDraw(True)
            
            # if horse_left_47 is active this frame...
            if horse_left_47.status == STARTED:
                # update params
                pass
            
            # *horse_right_47* updates
            
            # if horse_right_47 is starting this frame...
            if horse_right_47.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                horse_right_47.frameNStart = frameN  # exact frame index
                horse_right_47.tStart = t  # local t and not account for scr refresh
                horse_right_47.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(horse_right_47, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'horse_right_47.started')
                # update status
                horse_right_47.status = STARTED
                horse_right_47.setAutoDraw(True)
            
            # if horse_right_47 is active this frame...
            if horse_right_47.status == STARTED:
                # update params
                pass
            
            # *key_resp_19* updates
            waitOnFlip = False
            
            # if key_resp_19 is starting this frame...
            if key_resp_19.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                key_resp_19.frameNStart = frameN  # exact frame index
                key_resp_19.tStart = t  # local t and not account for scr refresh
                key_resp_19.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(key_resp_19, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'key_resp_19.started')
                # update status
                key_resp_19.status = STARTED
                # keyboard checking is just starting
                waitOnFlip = True
                win.callOnFlip(key_resp_19.clock.reset)  # t=0 on next screen flip
                win.callOnFlip(key_resp_19.clearEvents, eventType='keyboard')  # clear events on next screen flip
            if key_resp_19.status == STARTED and not waitOnFlip:
                theseKeys = key_resp_19.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
                _key_resp_19_allKeys.extend(theseKeys)
                if len(_key_resp_19_allKeys):
                    key_resp_19.keys = _key_resp_19_allKeys[-1].name  # just the last key pressed
                    key_resp_19.rt = _key_resp_19_allKeys[-1].rt
                    key_resp_19.duration = _key_resp_19_allKeys[-1].duration
                    # a response ends the routine
                    continueRoutine = False
            
            # *textintro1_2* updates
            
            # if textintro1_2 is starting this frame...
            if textintro1_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                textintro1_2.frameNStart = frameN  # exact frame index
                textintro1_2.tStart = t  # local t and not account for scr refresh
                textintro1_2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(textintro1_2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'textintro1_2.started')
                # update status
                textintro1_2.status = STARTED
                textintro1_2.setAutoDraw(True)
            
            # if textintro1_2 is active this frame...
            if textintro1_2.status == STARTED:
                # update params
                pass
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=pretesting_feedback,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                pretesting_feedback.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if pretesting_feedback.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in pretesting_feedback.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "pretesting_feedback" ---
        for thisComponent in pretesting_feedback.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for pretesting_feedback
        pretesting_feedback.tStop = globalClock.getTime(format='float')
        pretesting_feedback.tStopRefresh = tThisFlipGlobal
        thisExp.addData('pretesting_feedback.stopped', pretesting_feedback.tStop)
        # Run 'End Routine' code from code_test_feedback_5
        opac=0
        yes_money_opac = 0
        no_money_opac = 0
        # check responses
        if key_resp_19.keys in ['', [], None]:  # No response was made
            key_resp_19.keys = None
        pretesting_trials.addData('key_resp_19.keys',key_resp_19.keys)
        if key_resp_19.keys != None:  # we had a response
            pretesting_trials.addData('key_resp_19.rt', key_resp_19.rt)
            pretesting_trials.addData('key_resp_19.duration', key_resp_19.duration)
        # the Routine "pretesting_feedback" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset()
        # mark thisPretesting_trial as finished
        if hasattr(thisPretesting_trial, 'status'):
            thisPretesting_trial.status = FINISHED
        # if awaiting a pause, pause now
        if pretesting_trials.status == PAUSED:
            thisExp.status = PAUSED
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[globalClock], 
            )
            # once done pausing, restore running status
            pretesting_trials.status = STARTED
        thisExp.nextEntry()
        
    # completed 1.0 repeats of 'pretesting_trials'
    pretesting_trials.status = FINISHED
    
    if thisSession is not None:
        # if running in a Session with a Liaison client, send data up to now
        thisSession.sendExperimentData()
    
    # --- Prepare to start Routine "transition_msg" ---
    # create an object to store info about Routine transition_msg
    transition_msg = data.Routine(
        name='transition_msg',
        components=[text_transition_top, text_transition_bold, text_transition_bottom, key_resp_18],
    )
    transition_msg.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # create starting attributes for key_resp_18
    key_resp_18.keys = []
    key_resp_18.rt = []
    _key_resp_18_allKeys = []
    # Run 'Begin Routine' code from code_13
    num_completed = 0
    counter = 0
    num_accurate = 0
    
    # store start times for transition_msg
    transition_msg.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    transition_msg.tStart = globalClock.getTime(format='float')
    transition_msg.status = STARTED
    thisExp.addData('transition_msg.started', transition_msg.tStart)
    transition_msg.maxDuration = None
    # keep track of which components have finished
    transition_msgComponents = transition_msg.components
    for thisComponent in transition_msg.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "transition_msg" ---
    thisExp.currentRoutine = transition_msg
    transition_msg.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *text_transition_top* updates
        if text_transition_top.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            text_transition_top.frameNStart = frameN
            text_transition_top.tStart = t
            text_transition_top.tStartRefresh = tThisFlipGlobal
            win.timeOnFlip(text_transition_top, 'tStartRefresh')
            thisExp.timestampOnFlip(win, 'text_transition_top.started')
            text_transition_top.status = STARTED
            text_transition_top.setAutoDraw(True)
        if text_transition_top.status == STARTED:
            pass
        
        # *text_transition_bold* updates
        if text_transition_bold.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            text_transition_bold.frameNStart = frameN
            text_transition_bold.tStart = t
            text_transition_bold.tStartRefresh = tThisFlipGlobal
            win.timeOnFlip(text_transition_bold, 'tStartRefresh')
            thisExp.timestampOnFlip(win, 'text_transition_bold.started')
            text_transition_bold.status = STARTED
            text_transition_bold.setAutoDraw(True)
        if text_transition_bold.status == STARTED:
            pass
        
        # *text_transition_bottom* updates
        if text_transition_bottom.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            text_transition_bottom.frameNStart = frameN
            text_transition_bottom.tStart = t
            text_transition_bottom.tStartRefresh = tThisFlipGlobal
            win.timeOnFlip(text_transition_bottom, 'tStartRefresh')
            thisExp.timestampOnFlip(win, 'text_transition_bottom.started')
            text_transition_bottom.status = STARTED
            text_transition_bottom.setAutoDraw(True)
        if text_transition_bottom.status == STARTED:
            pass
        
        # *key_resp_18* updates
        waitOnFlip = False
        
        # if key_resp_18 is starting this frame...
        if key_resp_18.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            key_resp_18.frameNStart = frameN  # exact frame index
            key_resp_18.tStart = t  # local t and not account for scr refresh
            key_resp_18.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(key_resp_18, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'key_resp_18.started')
            # update status
            key_resp_18.status = STARTED
            # keyboard checking is just starting
            waitOnFlip = True
            win.callOnFlip(key_resp_18.clock.reset)  # t=0 on next screen flip
            win.callOnFlip(key_resp_18.clearEvents, eventType='keyboard')  # clear events on next screen flip
        if key_resp_18.status == STARTED and not waitOnFlip:
            theseKeys = key_resp_18.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
            _key_resp_18_allKeys.extend(theseKeys)
            if len(_key_resp_18_allKeys):
                key_resp_18.keys = _key_resp_18_allKeys[-1].name  # just the last key pressed
                key_resp_18.rt = _key_resp_18_allKeys[-1].rt
                key_resp_18.duration = _key_resp_18_allKeys[-1].duration
                # a response ends the routine
                continueRoutine = False
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=transition_msg,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            transition_msg.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if transition_msg.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in transition_msg.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "transition_msg" ---
    for thisComponent in transition_msg.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for transition_msg
    transition_msg.tStop = globalClock.getTime(format='float')
    transition_msg.tStopRefresh = tThisFlipGlobal
    thisExp.addData('transition_msg.stopped', transition_msg.tStop)
    # check responses
    if key_resp_18.keys in ['', [], None]:  # No response was made
        key_resp_18.keys = None
    thisExp.addData('key_resp_18.keys',key_resp_18.keys)
    if key_resp_18.keys != None:  # we had a response
        thisExp.addData('key_resp_18.rt', key_resp_18.rt)
        thisExp.addData('key_resp_18.duration', key_resp_18.duration)
    thisExp.nextEntry()
    # the Routine "transition_msg" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # --- Prepare to start Routine "transition_msg2" ---
    transition_msg2 = data.Routine(
        name='transition_msg2',
        components=[text_trans2_top, text_trans2_bold1, text_trans2_mid, text_trans2_bold2, text_trans2_bottom, key_resp_trans2],
    )
    transition_msg2.status = NOT_STARTED
    continueRoutine = True
    key_resp_trans2.keys = []
    key_resp_trans2.rt = []
    _key_resp_trans2_allKeys = []
    transition_msg2.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    transition_msg2.tStart = globalClock.getTime(format='float')
    transition_msg2.status = STARTED
    thisExp.addData('transition_msg2.started', transition_msg2.tStart)
    transition_msg2.maxDuration = None
    transition_msg2Components = transition_msg2.components
    for thisComponent in transition_msg2.components:
        thisComponent.tStart = None; thisComponent.tStop = None
        thisComponent.tStartRefresh = None; thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'): thisComponent.status = NOT_STARTED
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "transition_msg2" ---
    thisExp.currentRoutine = transition_msg2
    transition_msg2.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1
        for stim in [text_trans2_top, text_trans2_bold1, text_trans2_mid, text_trans2_bold2, text_trans2_bottom]:
            if stim.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                stim.frameNStart = frameN; stim.tStart = t; stim.tStartRefresh = tThisFlipGlobal
                win.timeOnFlip(stim, 'tStartRefresh')
                stim.status = STARTED; stim.setAutoDraw(True)
            if stim.status == STARTED: pass
        waitOnFlip = False
        if key_resp_trans2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            key_resp_trans2.frameNStart = frameN; key_resp_trans2.tStart = t
            key_resp_trans2.tStartRefresh = tThisFlipGlobal
            win.timeOnFlip(key_resp_trans2, 'tStartRefresh')
            key_resp_trans2.status = STARTED; waitOnFlip = True
            win.callOnFlip(key_resp_trans2.clock.reset)
            win.callOnFlip(key_resp_trans2.clearEvents, eventType='keyboard')
        if key_resp_trans2.status == STARTED and not waitOnFlip:
            theseKeys = key_resp_trans2.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
            _key_resp_trans2_allKeys.extend(theseKeys)
            if len(_key_resp_trans2_allKeys):
                key_resp_trans2.keys = _key_resp_trans2_allKeys[-1].name
                key_resp_trans2.rt = _key_resp_trans2_allKeys[-1].rt
                key_resp_trans2.duration = _key_resp_trans2_allKeys[-1].duration
                continueRoutine = False
        if defaultKeyboard.getKeys(keyList=["escape"]): thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win); return
        if thisExp.status == PAUSED:
            pauseExperiment(thisExp=thisExp, win=win, timers=[routineTimer, globalClock], currentRoutine=transition_msg2)
            continue
        if not continueRoutine: transition_msg2.forceEnded = routineForceEnded = True
        if transition_msg2.forceEnded or routineForceEnded: break
        continueRoutine = False
        for thisComponent in transition_msg2.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True; break
        if continueRoutine: win.flip()
    
    # --- Ending Routine "transition_msg2" ---
    for thisComponent in transition_msg2.components:
        if hasattr(thisComponent, "setAutoDraw"): thisComponent.setAutoDraw(False)
    transition_msg2.tStop = globalClock.getTime(format='float')
    transition_msg2.tStopRefresh = tThisFlipGlobal
    thisExp.addData('transition_msg2.stopped', transition_msg2.tStop)
    if key_resp_trans2.keys in ['', [], None]: key_resp_trans2.keys = None
    thisExp.addData('key_resp_trans2.keys', key_resp_trans2.keys)
    if key_resp_trans2.keys != None:
        thisExp.addData('key_resp_trans2.rt', key_resp_trans2.rt)
        thisExp.addData('key_resp_trans2.duration', key_resp_trans2.duration)
    thisExp.nextEntry()
    routineTimer.reset()
    
    # set up handler to look after randomisation of conditions etc
    testing_trials = data.TrialHandler2(
        name='testing_trials',
        nReps=1.0, 
        method='random', 
        extraInfo=expInfo, 
        originPath=-1, 
        trialList=data.importConditions(
        'task/trial-sequences/' + test_path , 
        selection=repeatIndices
    )
    , 
        seed=None, 
        isTrials=True, 
    )
    thisExp.addLoop(testing_trials)  # add the loop to the experiment
    thisTesting_trial = testing_trials.trialList[0]  # so we can initialise stimuli with some values
    # abbreviate parameter names if possible (e.g. rgb = thisTesting_trial.rgb)
    if thisTesting_trial != None:
        for paramName in thisTesting_trial:
            globals()[paramName] = thisTesting_trial[paramName]
    if thisSession is not None:
        # if running in a Session with a Liaison client, send data up to now
        thisSession.sendExperimentData()
    
    for thisTesting_trial in testing_trials:
        testing_trials.status = STARTED
        if hasattr(thisTesting_trial, 'status'):
            thisTesting_trial.status = STARTED
        currentLoop = testing_trials
        thisExp.timestampOnFlip(win, 'thisRow.t', format=globalClock.format)
        if thisSession is not None:
            # if running in a Session with a Liaison client, send data up to now
            thisSession.sendExperimentData()
        # abbreviate parameter names if possible (e.g. rgb = thisTesting_trial.rgb)
        if thisTesting_trial != None:
            for paramName in thisTesting_trial:
                globals()[paramName] = thisTesting_trial[paramName]
        
        # --- Prepare to start Routine "testing_trial" ---
        # create an object to store info about Routine testing_trial
        testing_trial = data.Routine(
            name='testing_trial',
            components=[shape1_img_test, shape2_img_test, shape3_img_test, shape4_img_test, shape5_img_test, NumTrialRemaining_test, horse_left_7, horse_right_7, key_resp_testing, text_intro1111],
        )
        testing_trial.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        shape1_img_test.setPos((place1[0], place1[1]))
        shape1_img_test.setSize((size[0], size[1]))
        shape1_img_test.setImage('task/stimuli/shapes/' + shape_dict[shape1] + '.png')
        shape2_img_test.setPos((place2[0], place2[1]))
        shape2_img_test.setSize((size[0], size[1]))
        shape2_img_test.setImage('task/stimuli/shapes/' + shape_dict[shape2] + '.png')
        shape3_img_test.setPos((place3[0], place3[1]))
        shape3_img_test.setSize((size[0], size[1]))
        shape3_img_test.setImage('task/stimuli/shapes/' + shape_dict[shape3] + '.png')
        shape4_img_test.setPos((place4[0], place4[1]))
        shape4_img_test.setSize((size[0], size[1]))
        shape4_img_test.setImage('task/stimuli/shapes/' + shape_dict[shape4] + '.png')
        shape5_img_test.setPos((place5[0], place5[1]))
        shape5_img_test.setSize((size[0], size[1]))
        shape5_img_test.setImage('task/stimuli/shapes/' + shape_dict[shape5] + '.png')
        NumTrialRemaining_test.setText('You are on ' + str(num_completed+1) + ' of ' + str(num_total-100) + ' testing trials')
        # Run 'Begin Routine' code from code_4
        thisExp.addData('trial_index', trial_ind)
        thisExp.addData('type', '600_trials')
        thisExp.addData('num_completed', num_completed)
        thisExp.addData('counter', counter)
        
        if location_dict[distr] == "left":
            x_pos_medal_test = -0.6
        else:
            x_pos_medal_test = 0.6
        horse_left_7.setImage('task/stimuli/horses/' + color_dict[left_distr] + '_payoff.png')
        horse_right_7.setImage('task/stimuli/horses/' + color_dict[right_distr] + '_payoff.png')
        # create starting attributes for key_resp_testing
        key_resp_testing.keys = []
        key_resp_testing.rt = []
        _key_resp_testing_allKeys = []
        # store start times for testing_trial
        testing_trial.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        testing_trial.tStart = globalClock.getTime(format='float')
        testing_trial.status = STARTED
        thisExp.addData('testing_trial.started', testing_trial.tStart)
        testing_trial.maxDuration = 2
        # keep track of which components have finished
        testing_trialComponents = testing_trial.components
        for thisComponent in testing_trial.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "testing_trial" ---
        thisExp.currentRoutine = testing_trial
        testing_trial.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine and routineTimer.getTime() < 2.0:
            # if trial has changed, end Routine now
            if hasattr(thisTesting_trial, 'status') and thisTesting_trial.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            # is it time to end the Routine? (based on local clock)
            if tThisFlip > testing_trial.maxDuration-frameTolerance:
                testing_trial.maxDurationReached = True
                continueRoutine = False
            
            # *shape1_img_test* updates
            
            # if shape1_img_test is starting this frame...
            if shape1_img_test.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape1_img_test.frameNStart = frameN  # exact frame index
                shape1_img_test.tStart = t  # local t and not account for scr refresh
                shape1_img_test.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape1_img_test, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape1_img_test.started')
                # update status
                shape1_img_test.status = STARTED
                shape1_img_test.setAutoDraw(True)
            
            # if shape1_img_test is active this frame...
            if shape1_img_test.status == STARTED:
                # update params
                pass
            
            # if shape1_img_test is stopping this frame...
            if shape1_img_test.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > shape1_img_test.tStartRefresh + 2-frameTolerance:
                    # keep track of stop time/frame for later
                    shape1_img_test.tStop = t  # not accounting for scr refresh
                    shape1_img_test.tStopRefresh = tThisFlipGlobal  # on global time
                    shape1_img_test.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'shape1_img_test.stopped')
                    # update status
                    shape1_img_test.status = FINISHED
                    shape1_img_test.setAutoDraw(False)
            
            # *shape2_img_test* updates
            
            # if shape2_img_test is starting this frame...
            if shape2_img_test.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape2_img_test.frameNStart = frameN  # exact frame index
                shape2_img_test.tStart = t  # local t and not account for scr refresh
                shape2_img_test.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape2_img_test, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape2_img_test.started')
                # update status
                shape2_img_test.status = STARTED
                shape2_img_test.setAutoDraw(True)
            
            # if shape2_img_test is active this frame...
            if shape2_img_test.status == STARTED:
                # update params
                pass
            
            # if shape2_img_test is stopping this frame...
            if shape2_img_test.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > shape2_img_test.tStartRefresh + 2-frameTolerance:
                    # keep track of stop time/frame for later
                    shape2_img_test.tStop = t  # not accounting for scr refresh
                    shape2_img_test.tStopRefresh = tThisFlipGlobal  # on global time
                    shape2_img_test.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'shape2_img_test.stopped')
                    # update status
                    shape2_img_test.status = FINISHED
                    shape2_img_test.setAutoDraw(False)
            
            # *shape3_img_test* updates
            
            # if shape3_img_test is starting this frame...
            if shape3_img_test.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape3_img_test.frameNStart = frameN  # exact frame index
                shape3_img_test.tStart = t  # local t and not account for scr refresh
                shape3_img_test.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape3_img_test, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape3_img_test.started')
                # update status
                shape3_img_test.status = STARTED
                shape3_img_test.setAutoDraw(True)
            
            # if shape3_img_test is active this frame...
            if shape3_img_test.status == STARTED:
                # update params
                pass
            
            # if shape3_img_test is stopping this frame...
            if shape3_img_test.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > shape3_img_test.tStartRefresh + 2-frameTolerance:
                    # keep track of stop time/frame for later
                    shape3_img_test.tStop = t  # not accounting for scr refresh
                    shape3_img_test.tStopRefresh = tThisFlipGlobal  # on global time
                    shape3_img_test.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'shape3_img_test.stopped')
                    # update status
                    shape3_img_test.status = FINISHED
                    shape3_img_test.setAutoDraw(False)
            
            # *shape4_img_test* updates
            
            # if shape4_img_test is starting this frame...
            if shape4_img_test.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape4_img_test.frameNStart = frameN  # exact frame index
                shape4_img_test.tStart = t  # local t and not account for scr refresh
                shape4_img_test.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape4_img_test, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape4_img_test.started')
                # update status
                shape4_img_test.status = STARTED
                shape4_img_test.setAutoDraw(True)
            
            # if shape4_img_test is active this frame...
            if shape4_img_test.status == STARTED:
                # update params
                pass
            
            # if shape4_img_test is stopping this frame...
            if shape4_img_test.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > shape4_img_test.tStartRefresh + 2-frameTolerance:
                    # keep track of stop time/frame for later
                    shape4_img_test.tStop = t  # not accounting for scr refresh
                    shape4_img_test.tStopRefresh = tThisFlipGlobal  # on global time
                    shape4_img_test.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'shape4_img_test.stopped')
                    # update status
                    shape4_img_test.status = FINISHED
                    shape4_img_test.setAutoDraw(False)
            
            # *shape5_img_test* updates
            
            # if shape5_img_test is starting this frame...
            if shape5_img_test.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape5_img_test.frameNStart = frameN  # exact frame index
                shape5_img_test.tStart = t  # local t and not account for scr refresh
                shape5_img_test.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape5_img_test, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape5_img_test.started')
                # update status
                shape5_img_test.status = STARTED
                shape5_img_test.setAutoDraw(True)
            
            # if shape5_img_test is active this frame...
            if shape5_img_test.status == STARTED:
                # update params
                pass
            
            # if shape5_img_test is stopping this frame...
            if shape5_img_test.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > shape5_img_test.tStartRefresh + 2-frameTolerance:
                    # keep track of stop time/frame for later
                    shape5_img_test.tStop = t  # not accounting for scr refresh
                    shape5_img_test.tStopRefresh = tThisFlipGlobal  # on global time
                    shape5_img_test.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'shape5_img_test.stopped')
                    # update status
                    shape5_img_test.status = FINISHED
                    shape5_img_test.setAutoDraw(False)
            
            # *NumTrialRemaining_test* updates
            
            # if NumTrialRemaining_test is starting this frame...
            if NumTrialRemaining_test.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                NumTrialRemaining_test.frameNStart = frameN  # exact frame index
                NumTrialRemaining_test.tStart = t  # local t and not account for scr refresh
                NumTrialRemaining_test.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(NumTrialRemaining_test, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'NumTrialRemaining_test.started')
                # update status
                NumTrialRemaining_test.status = STARTED
                NumTrialRemaining_test.setAutoDraw(True)
            
            # if NumTrialRemaining_test is active this frame...
            if NumTrialRemaining_test.status == STARTED:
                # update params
                pass
            
            # if NumTrialRemaining_test is stopping this frame...
            if NumTrialRemaining_test.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > NumTrialRemaining_test.tStartRefresh + 3-frameTolerance:
                    # keep track of stop time/frame for later
                    NumTrialRemaining_test.tStop = t  # not accounting for scr refresh
                    NumTrialRemaining_test.tStopRefresh = tThisFlipGlobal  # on global time
                    NumTrialRemaining_test.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'NumTrialRemaining_test.stopped')
                    # update status
                    NumTrialRemaining_test.status = FINISHED
                    NumTrialRemaining_test.setAutoDraw(False)
            
            # *horse_left_7* updates
            
            # if horse_left_7 is starting this frame...
            if horse_left_7.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                horse_left_7.frameNStart = frameN  # exact frame index
                horse_left_7.tStart = t  # local t and not account for scr refresh
                horse_left_7.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(horse_left_7, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'horse_left_7.started')
                # update status
                horse_left_7.status = STARTED
                horse_left_7.setAutoDraw(True)
            
            # if horse_left_7 is active this frame...
            if horse_left_7.status == STARTED:
                # update params
                pass
            
            # if horse_left_7 is stopping this frame...
            if horse_left_7.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > horse_left_7.tStartRefresh + 3-frameTolerance:
                    # keep track of stop time/frame for later
                    horse_left_7.tStop = t  # not accounting for scr refresh
                    horse_left_7.tStopRefresh = tThisFlipGlobal  # on global time
                    horse_left_7.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'horse_left_7.stopped')
                    # update status
                    horse_left_7.status = FINISHED
                    horse_left_7.setAutoDraw(False)
            
            # *horse_right_7* updates
            
            # if horse_right_7 is starting this frame...
            if horse_right_7.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                horse_right_7.frameNStart = frameN  # exact frame index
                horse_right_7.tStart = t  # local t and not account for scr refresh
                horse_right_7.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(horse_right_7, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'horse_right_7.started')
                # update status
                horse_right_7.status = STARTED
                horse_right_7.setAutoDraw(True)
            
            # if horse_right_7 is active this frame...
            if horse_right_7.status == STARTED:
                # update params
                pass
            
            # if horse_right_7 is stopping this frame...
            if horse_right_7.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > horse_right_7.tStartRefresh + 3-frameTolerance:
                    # keep track of stop time/frame for later
                    horse_right_7.tStop = t  # not accounting for scr refresh
                    horse_right_7.tStopRefresh = tThisFlipGlobal  # on global time
                    horse_right_7.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'horse_right_7.stopped')
                    # update status
                    horse_right_7.status = FINISHED
                    horse_right_7.setAutoDraw(False)
            
            # *key_resp_testing* updates
            waitOnFlip = False
            
            # if key_resp_testing is starting this frame...
            if key_resp_testing.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                key_resp_testing.frameNStart = frameN  # exact frame index
                key_resp_testing.tStart = t  # local t and not account for scr refresh
                key_resp_testing.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(key_resp_testing, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'key_resp_testing.started')
                # update status
                key_resp_testing.status = STARTED
                # keyboard checking is just starting
                waitOnFlip = True
                win.callOnFlip(key_resp_testing.clock.reset)  # t=0 on next screen flip
                win.callOnFlip(key_resp_testing.clearEvents, eventType='keyboard')  # clear events on next screen flip
            
            # if key_resp_testing is stopping this frame...
            if key_resp_testing.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > key_resp_testing.tStartRefresh + 3-frameTolerance:
                    # keep track of stop time/frame for later
                    key_resp_testing.tStop = t  # not accounting for scr refresh
                    key_resp_testing.tStopRefresh = tThisFlipGlobal  # on global time
                    key_resp_testing.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'key_resp_testing.stopped')
                    # update status
                    key_resp_testing.status = FINISHED
                    key_resp_testing.status = FINISHED
            if key_resp_testing.status == STARTED and not waitOnFlip:
                theseKeys = key_resp_testing.getKeys(keyList=['left','right'], ignoreKeys=["escape"], waitRelease=False)
                _key_resp_testing_allKeys.extend(theseKeys)
                if len(_key_resp_testing_allKeys):
                    key_resp_testing.keys = _key_resp_testing_allKeys[-1].name  # just the last key pressed
                    key_resp_testing.rt = _key_resp_testing_allKeys[-1].rt
                    key_resp_testing.duration = _key_resp_testing_allKeys[-1].duration
                    # was this correct?
                    if (key_resp_testing.keys == str(location_dict[distr])) or (key_resp_testing.keys == location_dict[distr]):
                        key_resp_testing.corr = 1
                    else:
                        key_resp_testing.corr = 0
                    # a response ends the routine
                    continueRoutine = False
            
            # *text_intro1111* updates
            
            # if text_intro1111 is starting this frame...
            if text_intro1111.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                text_intro1111.frameNStart = frameN  # exact frame index
                text_intro1111.tStart = t  # local t and not account for scr refresh
                text_intro1111.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(text_intro1111, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'text_intro1111.started')
                # update status
                text_intro1111.status = STARTED
                text_intro1111.setAutoDraw(True)
            
            # if text_intro1111 is active this frame...
            if text_intro1111.status == STARTED:
                # update params
                pass
            
            # if text_intro1111 is stopping this frame...
            if text_intro1111.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > text_intro1111.tStartRefresh + 3-frameTolerance:
                    # keep track of stop time/frame for later
                    text_intro1111.tStop = t  # not accounting for scr refresh
                    text_intro1111.tStopRefresh = tThisFlipGlobal  # on global time
                    text_intro1111.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'text_intro1111.stopped')
                    # update status
                    text_intro1111.status = FINISHED
                    text_intro1111.setAutoDraw(False)
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=testing_trial,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                testing_trial.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if testing_trial.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in testing_trial.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "testing_trial" ---
        for thisComponent in testing_trial.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for testing_trial
        testing_trial.tStop = globalClock.getTime(format='float')
        testing_trial.tStopRefresh = tThisFlipGlobal
        thisExp.addData('testing_trial.stopped', testing_trial.tStop)
        # Run 'End Routine' code from code_4
        if key_resp_testing.keys == "left":
            x_pos_response_test = -0.6
        else:
            x_pos_response_test = 0.6
            
        testing_keys.append(key_resp_testing.keys)
        testing_corr.append(key_resp_testing.corr)
        # check responses
        if key_resp_testing.keys in ['', [], None]:  # No response was made
            key_resp_testing.keys = None
            # was no response the correct answer?!
            if str(location_dict[distr]).lower() == 'none':
               key_resp_testing.corr = 1;  # correct non-response
            else:
               key_resp_testing.corr = 0;  # failed to respond (incorrectly)
        # store data for testing_trials (TrialHandler)
        testing_trials.addData('key_resp_testing.keys',key_resp_testing.keys)
        testing_trials.addData('key_resp_testing.corr', key_resp_testing.corr)
        if key_resp_testing.keys != None:  # we had a response
            testing_trials.addData('key_resp_testing.rt', key_resp_testing.rt)
            testing_trials.addData('key_resp_testing.duration', key_resp_testing.duration)
        # using non-slip timing so subtract the expected duration of this Routine (unless ended on request)
        if testing_trial.maxDurationReached:
            routineTimer.addTime(-testing_trial.maxDuration)
        elif testing_trial.forceEnded:
            routineTimer.reset()
        else:
            routineTimer.addTime(-3.000000)
        
        # --- Prepare to start Routine "testing_trial_response" ---
        # create an object to store info about Routine testing_trial_response
        testing_trial_response = data.Routine(
            name='testing_trial_response',
            components=[shape1_img_test_2, shape2_img_test_2, shape3_img_test_2, shape4_img_test_2, shape5_img_test_2, horse_left_8, horse_right_8, response_indicator_3, NumTrialRemaining_test_2, text_intro111],
        )
        testing_trial_response.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        shape1_img_test_2.setPos((place1[0], place1[1]))
        shape1_img_test_2.setSize((size[0], size[1]))
        shape1_img_test_2.setImage('task/stimuli/shapes/' + shape_dict[shape1] + '.png')
        shape2_img_test_2.setPos((place2[0], place2[1]))
        shape2_img_test_2.setSize((size[0], size[1]))
        shape2_img_test_2.setImage('task/stimuli/shapes/' + shape_dict[shape2] + '.png')
        shape3_img_test_2.setPos((place3[0], place3[1]))
        shape3_img_test_2.setSize((size[0], size[1]))
        shape3_img_test_2.setImage('task/stimuli/shapes/' + shape_dict[shape3] + '.png')
        shape4_img_test_2.setPos((place4[0], place4[1]))
        shape4_img_test_2.setSize((size[0], size[1]))
        shape4_img_test_2.setImage('task/stimuli/shapes/' + shape_dict[shape4] + '.png')
        shape5_img_test_2.setPos((place5[0], place5[1]))
        shape5_img_test_2.setSize((size[0], size[1]))
        shape5_img_test_2.setImage('task/stimuli/shapes/' + shape_dict[shape5] + '.png')
        horse_left_8.setImage('task/stimuli/horses/' + color_dict[left_distr] + '_payoff.png')
        horse_right_8.setImage('task/stimuli/horses/' + color_dict[right_distr] + '_payoff.png')
        response_indicator_3.setOpacity(opac)
        response_indicator_3.setPos((x_pos_response_test, -0.2))
        NumTrialRemaining_test_2.setText('You are on ' + str(num_completed) + ' of ' + str(num_total-100) + ' testing trials')
        # Run 'Begin Routine' code from codetrainfeedback
        if key_resp_testing.keys: 
            if key_resp_testing.corr: 
                msg = ""
                opac=1
            else:
                msg = ""
                opac=1
        else:
            msg = "Elapsed" 
            opac=0
        
        # store start times for testing_trial_response
        testing_trial_response.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        testing_trial_response.tStart = globalClock.getTime(format='float')
        testing_trial_response.status = STARTED
        thisExp.addData('testing_trial_response.started', testing_trial_response.tStart)
        testing_trial_response.maxDuration = None
        # keep track of which components have finished
        testing_trial_responseComponents = testing_trial_response.components
        for thisComponent in testing_trial_response.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "testing_trial_response" ---
        thisExp.currentRoutine = testing_trial_response
        testing_trial_response.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine and routineTimer.getTime() < 0.1:
            # if trial has changed, end Routine now
            if hasattr(thisTesting_trial, 'status') and thisTesting_trial.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            
            # *shape1_img_test_2* updates
            
            # if shape1_img_test_2 is starting this frame...
            if shape1_img_test_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape1_img_test_2.frameNStart = frameN  # exact frame index
                shape1_img_test_2.tStart = t  # local t and not account for scr refresh
                shape1_img_test_2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape1_img_test_2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape1_img_test_2.started')
                # update status
                shape1_img_test_2.status = STARTED
                shape1_img_test_2.setAutoDraw(True)
            
            # if shape1_img_test_2 is active this frame...
            if shape1_img_test_2.status == STARTED:
                # update params
                pass
            
            # if shape1_img_test_2 is stopping this frame...
            if shape1_img_test_2.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > shape1_img_test_2.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    shape1_img_test_2.tStop = t  # not accounting for scr refresh
                    shape1_img_test_2.tStopRefresh = tThisFlipGlobal  # on global time
                    shape1_img_test_2.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'shape1_img_test_2.stopped')
                    # update status
                    shape1_img_test_2.status = FINISHED
                    shape1_img_test_2.setAutoDraw(False)
            
            # *shape2_img_test_2* updates
            
            # if shape2_img_test_2 is starting this frame...
            if shape2_img_test_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape2_img_test_2.frameNStart = frameN  # exact frame index
                shape2_img_test_2.tStart = t  # local t and not account for scr refresh
                shape2_img_test_2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape2_img_test_2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape2_img_test_2.started')
                # update status
                shape2_img_test_2.status = STARTED
                shape2_img_test_2.setAutoDraw(True)
            
            # if shape2_img_test_2 is active this frame...
            if shape2_img_test_2.status == STARTED:
                # update params
                pass
            
            # if shape2_img_test_2 is stopping this frame...
            if shape2_img_test_2.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > shape2_img_test_2.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    shape2_img_test_2.tStop = t  # not accounting for scr refresh
                    shape2_img_test_2.tStopRefresh = tThisFlipGlobal  # on global time
                    shape2_img_test_2.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'shape2_img_test_2.stopped')
                    # update status
                    shape2_img_test_2.status = FINISHED
                    shape2_img_test_2.setAutoDraw(False)
            
            # *shape3_img_test_2* updates
            
            # if shape3_img_test_2 is starting this frame...
            if shape3_img_test_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape3_img_test_2.frameNStart = frameN  # exact frame index
                shape3_img_test_2.tStart = t  # local t and not account for scr refresh
                shape3_img_test_2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape3_img_test_2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape3_img_test_2.started')
                # update status
                shape3_img_test_2.status = STARTED
                shape3_img_test_2.setAutoDraw(True)
            
            # if shape3_img_test_2 is active this frame...
            if shape3_img_test_2.status == STARTED:
                # update params
                pass
            
            # if shape3_img_test_2 is stopping this frame...
            if shape3_img_test_2.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > shape3_img_test_2.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    shape3_img_test_2.tStop = t  # not accounting for scr refresh
                    shape3_img_test_2.tStopRefresh = tThisFlipGlobal  # on global time
                    shape3_img_test_2.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'shape3_img_test_2.stopped')
                    # update status
                    shape3_img_test_2.status = FINISHED
                    shape3_img_test_2.setAutoDraw(False)
            
            # *shape4_img_test_2* updates
            
            # if shape4_img_test_2 is starting this frame...
            if shape4_img_test_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape4_img_test_2.frameNStart = frameN  # exact frame index
                shape4_img_test_2.tStart = t  # local t and not account for scr refresh
                shape4_img_test_2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape4_img_test_2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape4_img_test_2.started')
                # update status
                shape4_img_test_2.status = STARTED
                shape4_img_test_2.setAutoDraw(True)
            
            # if shape4_img_test_2 is active this frame...
            if shape4_img_test_2.status == STARTED:
                # update params
                pass
            
            # if shape4_img_test_2 is stopping this frame...
            if shape4_img_test_2.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > shape4_img_test_2.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    shape4_img_test_2.tStop = t  # not accounting for scr refresh
                    shape4_img_test_2.tStopRefresh = tThisFlipGlobal  # on global time
                    shape4_img_test_2.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'shape4_img_test_2.stopped')
                    # update status
                    shape4_img_test_2.status = FINISHED
                    shape4_img_test_2.setAutoDraw(False)
            
            # *shape5_img_test_2* updates
            
            # if shape5_img_test_2 is starting this frame...
            if shape5_img_test_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                shape5_img_test_2.frameNStart = frameN  # exact frame index
                shape5_img_test_2.tStart = t  # local t and not account for scr refresh
                shape5_img_test_2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(shape5_img_test_2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'shape5_img_test_2.started')
                # update status
                shape5_img_test_2.status = STARTED
                shape5_img_test_2.setAutoDraw(True)
            
            # if shape5_img_test_2 is active this frame...
            if shape5_img_test_2.status == STARTED:
                # update params
                pass
            
            # if shape5_img_test_2 is stopping this frame...
            if shape5_img_test_2.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > shape5_img_test_2.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    shape5_img_test_2.tStop = t  # not accounting for scr refresh
                    shape5_img_test_2.tStopRefresh = tThisFlipGlobal  # on global time
                    shape5_img_test_2.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'shape5_img_test_2.stopped')
                    # update status
                    shape5_img_test_2.status = FINISHED
                    shape5_img_test_2.setAutoDraw(False)
            
            # *horse_left_8* updates
            
            # if horse_left_8 is starting this frame...
            if horse_left_8.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                horse_left_8.frameNStart = frameN  # exact frame index
                horse_left_8.tStart = t  # local t and not account for scr refresh
                horse_left_8.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(horse_left_8, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'horse_left_8.started')
                # update status
                horse_left_8.status = STARTED
                horse_left_8.setAutoDraw(True)
            
            # if horse_left_8 is active this frame...
            if horse_left_8.status == STARTED:
                # update params
                pass
            
            # if horse_left_8 is stopping this frame...
            if horse_left_8.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > horse_left_8.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    horse_left_8.tStop = t  # not accounting for scr refresh
                    horse_left_8.tStopRefresh = tThisFlipGlobal  # on global time
                    horse_left_8.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'horse_left_8.stopped')
                    # update status
                    horse_left_8.status = FINISHED
                    horse_left_8.setAutoDraw(False)
            
            # *horse_right_8* updates
            
            # if horse_right_8 is starting this frame...
            if horse_right_8.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                horse_right_8.frameNStart = frameN  # exact frame index
                horse_right_8.tStart = t  # local t and not account for scr refresh
                horse_right_8.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(horse_right_8, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'horse_right_8.started')
                # update status
                horse_right_8.status = STARTED
                horse_right_8.setAutoDraw(True)
            
            # if horse_right_8 is active this frame...
            if horse_right_8.status == STARTED:
                # update params
                pass
            
            # if horse_right_8 is stopping this frame...
            if horse_right_8.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > horse_right_8.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    horse_right_8.tStop = t  # not accounting for scr refresh
                    horse_right_8.tStopRefresh = tThisFlipGlobal  # on global time
                    horse_right_8.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'horse_right_8.stopped')
                    # update status
                    horse_right_8.status = FINISHED
                    horse_right_8.setAutoDraw(False)
            
            # *response_indicator_3* updates
            
            # if response_indicator_3 is starting this frame...
            if response_indicator_3.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                response_indicator_3.frameNStart = frameN  # exact frame index
                response_indicator_3.tStart = t  # local t and not account for scr refresh
                response_indicator_3.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(response_indicator_3, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'response_indicator_3.started')
                # update status
                response_indicator_3.status = STARTED
                response_indicator_3.setAutoDraw(True)
            
            # if response_indicator_3 is active this frame...
            if response_indicator_3.status == STARTED:
                # update params
                pass
            
            # if response_indicator_3 is stopping this frame...
            if response_indicator_3.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > response_indicator_3.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    response_indicator_3.tStop = t  # not accounting for scr refresh
                    response_indicator_3.tStopRefresh = tThisFlipGlobal  # on global time
                    response_indicator_3.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'response_indicator_3.stopped')
                    # update status
                    response_indicator_3.status = FINISHED
                    response_indicator_3.setAutoDraw(False)
            
            # *NumTrialRemaining_test_2* updates
            
            # if NumTrialRemaining_test_2 is starting this frame...
            if NumTrialRemaining_test_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                NumTrialRemaining_test_2.frameNStart = frameN  # exact frame index
                NumTrialRemaining_test_2.tStart = t  # local t and not account for scr refresh
                NumTrialRemaining_test_2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(NumTrialRemaining_test_2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'NumTrialRemaining_test_2.started')
                # update status
                NumTrialRemaining_test_2.status = STARTED
                NumTrialRemaining_test_2.setAutoDraw(True)
            
            # if NumTrialRemaining_test_2 is active this frame...
            if NumTrialRemaining_test_2.status == STARTED:
                # update params
                pass
            
            # if NumTrialRemaining_test_2 is stopping this frame...
            if NumTrialRemaining_test_2.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > NumTrialRemaining_test_2.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    NumTrialRemaining_test_2.tStop = t  # not accounting for scr refresh
                    NumTrialRemaining_test_2.tStopRefresh = tThisFlipGlobal  # on global time
                    NumTrialRemaining_test_2.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'NumTrialRemaining_test_2.stopped')
                    # update status
                    NumTrialRemaining_test_2.status = FINISHED
                    NumTrialRemaining_test_2.setAutoDraw(False)
            
            # *text_intro111* updates
            
            # if text_intro111 is starting this frame...
            if text_intro111.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                text_intro111.frameNStart = frameN  # exact frame index
                text_intro111.tStart = t  # local t and not account for scr refresh
                text_intro111.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(text_intro111, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'text_intro111.started')
                # update status
                text_intro111.status = STARTED
                text_intro111.setAutoDraw(True)
            
            # if text_intro111 is active this frame...
            if text_intro111.status == STARTED:
                # update params
                pass
            
            # if text_intro111 is stopping this frame...
            if text_intro111.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > text_intro111.tStartRefresh + 0.1-frameTolerance:
                    # keep track of stop time/frame for later
                    text_intro111.tStop = t  # not accounting for scr refresh
                    text_intro111.tStopRefresh = tThisFlipGlobal  # on global time
                    text_intro111.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'text_intro111.stopped')
                    # update status
                    text_intro111.status = FINISHED
                    text_intro111.setAutoDraw(False)
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=testing_trial_response,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                testing_trial_response.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if testing_trial_response.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in testing_trial_response.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "testing_trial_response" ---
        for thisComponent in testing_trial_response.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for testing_trial_response
        testing_trial_response.tStop = globalClock.getTime(format='float')
        testing_trial_response.tStopRefresh = tThisFlipGlobal
        thisExp.addData('testing_trial_response.stopped', testing_trial_response.tStop)
        # using non-slip timing so subtract the expected duration of this Routine (unless ended on request)
        if testing_trial_response.maxDurationReached:
            routineTimer.addTime(-testing_trial_response.maxDuration)
        elif testing_trial_response.forceEnded:
            routineTimer.reset()
        else:
            routineTimer.addTime(-0.100000)
        
        # --- Prepare to start Routine "testing_feedback" ---
        # create an object to store info about Routine testing_feedback
        testing_feedback = data.Routine(
            name='testing_feedback',
            components=[NumTrialRemaining_testfeedback, response_indicator_4, horse_left_9, horse_right_9, key_resp_6, textintro1],
        )
        testing_feedback.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        # Run 'Begin Routine' code from code_test_feedback
        if key_resp_testing.keys:  
            num_completed = num_completed + 1
            if key_resp_testing.corr: 
                msg = "Correct"
                opac=1
                num_accurate = num_accurate + 1
                counter = counter + 1
                yes_money_opac = 1
            else:
                msg = "Incorrect"
                opac=1
                counter = max(counter - 1, 0)
                no_money_opac = 1
        else:
            msg = "Elapsed"  
            opac=0
        NumTrialRemaining_testfeedback.setText('You are on ' + str(num_completed) + ' of ' + str(num_total-100) + ' testing trials')
        response_indicator_4.setOpacity(opac)
        response_indicator_4.setPos((x_pos_response_test, -0.2))
        horse_left_9.setImage('task/stimuli/horses/' + color_dict[left_distr] + '_payoff.png')
        horse_right_9.setImage('task/stimuli/horses/' + color_dict[right_distr] + '_payoff.png')
        # create starting attributes for key_resp_6
        key_resp_6.keys = []
        key_resp_6.rt = []
        _key_resp_6_allKeys = []
        # store start times for testing_feedback
        testing_feedback.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        testing_feedback.tStart = globalClock.getTime(format='float')
        testing_feedback.status = STARTED
        thisExp.addData('testing_feedback.started', testing_feedback.tStart)
        testing_feedback.maxDuration = None
        # keep track of which components have finished
        testing_feedbackComponents = testing_feedback.components
        for thisComponent in testing_feedback.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "testing_feedback" ---
        thisExp.currentRoutine = testing_feedback
        testing_feedback.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine:
            # if trial has changed, end Routine now
            if hasattr(thisTesting_trial, 'status') and thisTesting_trial.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            
            # *NumTrialRemaining_testfeedback* updates
            
            # if NumTrialRemaining_testfeedback is starting this frame...
            if NumTrialRemaining_testfeedback.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                NumTrialRemaining_testfeedback.frameNStart = frameN  # exact frame index
                NumTrialRemaining_testfeedback.tStart = t  # local t and not account for scr refresh
                NumTrialRemaining_testfeedback.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(NumTrialRemaining_testfeedback, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'NumTrialRemaining_testfeedback.started')
                # update status
                NumTrialRemaining_testfeedback.status = STARTED
                NumTrialRemaining_testfeedback.setAutoDraw(True)
            
            # if NumTrialRemaining_testfeedback is active this frame...
            if NumTrialRemaining_testfeedback.status == STARTED:
                # update params
                pass
            
            # *response_indicator_4* updates
            
            # if response_indicator_4 is starting this frame...
            if response_indicator_4.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                response_indicator_4.frameNStart = frameN  # exact frame index
                response_indicator_4.tStart = t  # local t and not account for scr refresh
                response_indicator_4.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(response_indicator_4, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'response_indicator_4.started')
                # update status
                response_indicator_4.status = STARTED
                response_indicator_4.setAutoDraw(True)
            
            # if response_indicator_4 is active this frame...
            if response_indicator_4.status == STARTED:
                # update params
                pass
            
            # *horse_left_9* updates
            
            # if horse_left_9 is starting this frame...
            if horse_left_9.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                horse_left_9.frameNStart = frameN  # exact frame index
                horse_left_9.tStart = t  # local t and not account for scr refresh
                horse_left_9.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(horse_left_9, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'horse_left_9.started')
                # update status
                horse_left_9.status = STARTED
                horse_left_9.setAutoDraw(True)
            
            # if horse_left_9 is active this frame...
            if horse_left_9.status == STARTED:
                # update params
                pass
            
            # *horse_right_9* updates
            
            # if horse_right_9 is starting this frame...
            if horse_right_9.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                horse_right_9.frameNStart = frameN  # exact frame index
                horse_right_9.tStart = t  # local t and not account for scr refresh
                horse_right_9.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(horse_right_9, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'horse_right_9.started')
                # update status
                horse_right_9.status = STARTED
                horse_right_9.setAutoDraw(True)
            
            # if horse_right_9 is active this frame...
            if horse_right_9.status == STARTED:
                # update params
                pass
            
            # *key_resp_6* updates
            waitOnFlip = False
            
            # if key_resp_6 is starting this frame...
            if key_resp_6.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                key_resp_6.frameNStart = frameN  # exact frame index
                key_resp_6.tStart = t  # local t and not account for scr refresh
                key_resp_6.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(key_resp_6, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'key_resp_6.started')
                # update status
                key_resp_6.status = STARTED
                # keyboard checking is just starting
                waitOnFlip = True
                win.callOnFlip(key_resp_6.clock.reset)  # t=0 on next screen flip
                win.callOnFlip(key_resp_6.clearEvents, eventType='keyboard')  # clear events on next screen flip
            if key_resp_6.status == STARTED and not waitOnFlip:
                theseKeys = key_resp_6.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
                _key_resp_6_allKeys.extend(theseKeys)
                if len(_key_resp_6_allKeys):
                    key_resp_6.keys = _key_resp_6_allKeys[-1].name  # just the last key pressed
                    key_resp_6.rt = _key_resp_6_allKeys[-1].rt
                    key_resp_6.duration = _key_resp_6_allKeys[-1].duration
                    # a response ends the routine
                    continueRoutine = False
            
            # *textintro1* updates
            
            # if textintro1 is starting this frame...
            if textintro1.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                textintro1.frameNStart = frameN  # exact frame index
                textintro1.tStart = t  # local t and not account for scr refresh
                textintro1.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(textintro1, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'textintro1.started')
                # update status
                textintro1.status = STARTED
                textintro1.setAutoDraw(True)
            
            # if textintro1 is active this frame...
            if textintro1.status == STARTED:
                # update params
                pass
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=testing_feedback,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                testing_feedback.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if testing_feedback.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in testing_feedback.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "testing_feedback" ---
        for thisComponent in testing_feedback.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for testing_feedback
        testing_feedback.tStop = globalClock.getTime(format='float')
        testing_feedback.tStopRefresh = tThisFlipGlobal
        thisExp.addData('testing_feedback.stopped', testing_feedback.tStop)
        # Run 'End Routine' code from code_test_feedback
        opac=0
        yes_money_opac = 0
        no_money_opac = 0
        # check responses
        if key_resp_6.keys in ['', [], None]:  # No response was made
            key_resp_6.keys = None
        testing_trials.addData('key_resp_6.keys',key_resp_6.keys)
        if key_resp_6.keys != None:  # we had a response
            testing_trials.addData('key_resp_6.rt', key_resp_6.rt)
            testing_trials.addData('key_resp_6.duration', key_resp_6.duration)
        # the Routine "testing_feedback" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset()
        # mark thisTesting_trial as finished
        if hasattr(thisTesting_trial, 'status'):
            thisTesting_trial.status = FINISHED
        # if awaiting a pause, pause now
        if testing_trials.status == PAUSED:
            thisExp.status = PAUSED
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[globalClock], 
            )
            # once done pausing, restore running status
            testing_trials.status = STARTED
        thisExp.nextEntry()
        
    # completed 1.0 repeats of 'testing_trials'
    testing_trials.status = FINISHED
    
    if thisSession is not None:
        # if running in a Session with a Liaison client, send data up to now
        thisSession.sendExperimentData()
    
    # --- Prepare to start Routine "End" ---
    # create an object to store info about Routine End
    End = data.Routine(
        name='End',
        components=[text_end, key_resp_intro_10],
    )
    End.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # Run 'Begin Routine' code from tally_up
    total_earned = round((counter/num_total)*8.4, 2)
    text_end.setText('Thank you for completing the experiment! You have earned ' + str(total_earned) + ' dollars in bonus, and we will be in touch shortly. Please press space to complete the experiment and you will be redirected back to Prolific.'
    )
    # create starting attributes for key_resp_intro_10
    key_resp_intro_10.keys = []
    key_resp_intro_10.rt = []
    _key_resp_intro_10_allKeys = []
    # Run 'Begin Routine' code from store_correct
    thisExp.addData('total_earned', total_earned)
    thisExp.addData('num_accurate', num_accurate)
    thisExp.addData('counter', counter)
    # Run 'Begin Routine' code from code_14
    import random
    
    if len(testing_keys) > 0:
        selected = random.randint(0, len(testing_keys) - 1)
        choice = testing_keys[selected]
        correct = testing_corr[selected]
        
        # figure out which color they chose
        if choice == "left":
            chose_color = color_dict[reverse_dict["left"]]
        elif choice == "right":
            chose_color = color_dict[reverse_dict["right"]]
        else:
            chose_color = "none"
        
        if chose_color == "green":
            bonus = 5
        elif chose_color == "purple" and correct == 1:
            bonus = 10
        else:
            bonus = 0
        
        thisExp.addData('selected_trial_index', selected)
        thisExp.addData('selected_choice', choice)
        thisExp.addData('selected_color', chose_color)
        thisExp.addData('selected_correct', correct)
        thisExp.addData('bonus', bonus)
    else:
        bonus = 0
    # store start times for End
    End.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    End.tStart = globalClock.getTime(format='float')
    End.status = STARTED
    thisExp.addData('End.started', End.tStart)
    End.maxDuration = None
    # keep track of which components have finished
    EndComponents = End.components
    for thisComponent in End.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "End" ---
    thisExp.currentRoutine = End
    End.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *text_end* updates
        
        # if text_end is starting this frame...
        if text_end.status == NOT_STARTED and tThisFlip >= 0-frameTolerance:
            # keep track of start time/frame for later
            text_end.frameNStart = frameN  # exact frame index
            text_end.tStart = t  # local t and not account for scr refresh
            text_end.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(text_end, 'tStartRefresh')  # time at next scr refresh
            # update status
            text_end.status = STARTED
            text_end.setAutoDraw(True)
        
        # if text_end is active this frame...
        if text_end.status == STARTED:
            # update params
            pass
        
        # *key_resp_intro_10* updates
        waitOnFlip = False
        
        # if key_resp_intro_10 is starting this frame...
        if key_resp_intro_10.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            key_resp_intro_10.frameNStart = frameN  # exact frame index
            key_resp_intro_10.tStart = t  # local t and not account for scr refresh
            key_resp_intro_10.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(key_resp_intro_10, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'key_resp_intro_10.started')
            # update status
            key_resp_intro_10.status = STARTED
            # keyboard checking is just starting
            waitOnFlip = True
            win.callOnFlip(key_resp_intro_10.clock.reset)  # t=0 on next screen flip
            win.callOnFlip(key_resp_intro_10.clearEvents, eventType='keyboard')  # clear events on next screen flip
        if key_resp_intro_10.status == STARTED and not waitOnFlip:
            theseKeys = key_resp_intro_10.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
            _key_resp_intro_10_allKeys.extend(theseKeys)
            if len(_key_resp_intro_10_allKeys):
                key_resp_intro_10.keys = _key_resp_intro_10_allKeys[-1].name  # just the last key pressed
                key_resp_intro_10.rt = _key_resp_intro_10_allKeys[-1].rt
                key_resp_intro_10.duration = _key_resp_intro_10_allKeys[-1].duration
                # a response ends the routine
                continueRoutine = False
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=End,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            End.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if End.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in End.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "End" ---
    for thisComponent in End.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for End
    End.tStop = globalClock.getTime(format='float')
    End.tStopRefresh = tThisFlipGlobal
    thisExp.addData('End.stopped', End.tStop)
    # check responses
    if key_resp_intro_10.keys in ['', [], None]:  # No response was made
        key_resp_intro_10.keys = None
    thisExp.addData('key_resp_intro_10.keys',key_resp_intro_10.keys)
    if key_resp_intro_10.keys != None:  # we had a response
        thisExp.addData('key_resp_intro_10.rt', key_resp_intro_10.rt)
        thisExp.addData('key_resp_intro_10.duration', key_resp_intro_10.duration)
    thisExp.nextEntry()
    # the Routine "End" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # mark experiment as finished
    endExperiment(thisExp, win=win)


def saveData(thisExp):
    """
    Save data from this experiment
    
    Parameters
    ==========
    thisExp : psychopy.data.ExperimentHandler
        Handler object for this experiment, contains the data to save and information about 
        where to save it to.
    """
    filename = thisExp.dataFileName
    # these shouldn't be strictly necessary (should auto-save)
    thisExp.saveAsWideText(filename + '.csv', delim='auto')
    thisExp.saveAsPickle(filename)


def endExperiment(thisExp, win=None):
    """
    End this experiment, performing final shut down operations.
    
    This function does NOT close the window or end the Python process - use `quit` for this.
    
    Parameters
    ==========
    thisExp : psychopy.data.ExperimentHandler
        Handler object for this experiment, contains the data to save and information about 
        where to save it to.
    win : psychopy.visual.Window
        Window for this experiment.
    """
    if win is not None:
        # remove autodraw from all current components
        win.clearAutoDraw()
        # Flip one final time so any remaining win.callOnFlip() 
        # and win.timeOnFlip() tasks get executed
        win.flip()
    # return console logger level to WARNING
    logging.console.setLevel(logging.WARNING)
    # mark experiment handler as finished
    thisExp.status = FINISHED
    # run any 'at exit' functions
    for fcn in runAtExit:
        fcn()
    logging.flush()


def quit(thisExp, win=None, thisSession=None):
    """
    Fully quit, closing the window and ending the Python process.
    
    Parameters
    ==========
    win : psychopy.visual.Window
        Window to close.
    thisSession : psychopy.session.Session or None
        Handle of the Session object this experiment is being run from, if any.
    """
    thisExp.abort()  # or data files will save again on exit
    # make sure everything is closed down
    if win is not None:
        # Flip one final time so any remaining win.callOnFlip() 
        # and win.timeOnFlip() tasks get executed before quitting
        win.flip()
        win.close()
    logging.flush()
    if thisSession is not None:
        thisSession.stop()
    # terminate Python process
    core.quit()


# if running this experiment as a script...
if __name__ == '__main__':
    # call all functions in order
    expInfo = showExpInfoDlg(expInfo=expInfo)
    thisExp = setupData(expInfo=expInfo)
    logFile = setupLogging(filename=thisExp.dataFileName)
    win = setupWindow(expInfo=expInfo)
    setupDevices(expInfo=expInfo, thisExp=thisExp, win=win)
    run(
        expInfo=expInfo, 
        thisExp=thisExp, 
        win=win,
        globalClock='float'
    )
    saveData(thisExp=thisExp)
    quit(thisExp=thisExp, win=win)
