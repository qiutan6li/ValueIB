/************* 
 * Test *
 *************/


// store info about the experiment session:
let expName = 'test';  // from the Builder filename that created this script
let expInfo = {
    'participant': `${util.pad(Number.parseFloat(util.randint(0, 999999)).toFixed(0), 6)}`,
    'session': '001',
};
let PILOTING = util.getUrlParameters().has('__pilotToken');

// Start code blocks for 'Before Experiment'
// Run 'Before Experiment' code from code_10
var risk_choices = [];
var risk_certain = [];
var risk_gamble = [];
var risk_certain_left = [];
var risk_opac = 0;
var x_pos_risk_response = 0;
var left_distr;
var right_distr;
// Run 'Before Experiment' code from assignment
var _pj;

function _pj_snippets(container) {
    function in_es6(left, right) {
        if (((right instanceof Array) || ((typeof right) === "string"))) {
            return (right.indexOf(left) > (- 1));
        } else {
            if (((right instanceof Map) || (right instanceof Set) || (right instanceof WeakMap) || (right instanceof WeakSet))) {
                return right.has(left);
            } else {
                return (left in right);
            }
        }
    }
    container["in_es6"] = in_es6;
    return container;
}
_pj = {};
_pj_snippets(_pj);
const shapes = ["triangle", "circle", "pentagon", "square"];
const selected_shapes = [];
while ((selected_shapes.length < 4)) {
    const random_index = Number.parseInt((Math.random() * shapes.length));
    const selected_shape = shapes[random_index];
    if ((! _pj.in_es6(selected_shape, selected_shapes))) {
        selected_shapes.push(selected_shape);
    }
}
const [shape_1, shape_2, shape_3, shape_4] = selected_shapes;
const shape_dict = {"shape_1": shape_1, "shape_2": shape_2, "shape_3": shape_3, "shape_4": shape_4};

const locations = ["left", "right"];
const selected_locations = [];
while ((selected_locations.length < 2)) {
    const random_index = Number.parseInt((Math.random() * locations.length));
    const selected_location = locations[random_index];
    if ((! _pj.in_es6(selected_location, selected_locations))) {
        selected_locations.push(selected_location);
    }
}
const [distr_1, distr_2] = selected_locations;
const location_dict = {[1]: distr_1, [2]: distr_2};

const colors = ["purple", "green"];
const selected_colors = [];
while ((selected_colors.length < 2)) {
    const random_index = Number.parseInt((Math.random() * colors.length));
    const selected_color = colors[random_index];
    if ((! _pj.in_es6(selected_color, selected_colors))) {
        selected_colors.push(selected_color);
    }
}
const [distr_1_color, distr_2_color] = selected_colors;
const color_dict = {[1]: distr_1_color, [2]: distr_2_color};


// Run 'Before Experiment' code from opac_assignment
var opac_left = 0;
var opac_right = 0;

// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color([0,0,0]),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(info_surveyRoutineBegin());
flowScheduler.add(info_surveyRoutineEachFrame());
flowScheduler.add(info_surveyRoutineEnd());
flowScheduler.add(risk_attitude_task_instructionRoutineBegin());
flowScheduler.add(risk_attitude_task_instructionRoutineEachFrame());
flowScheduler.add(risk_attitude_task_instructionRoutineEnd());
const risk_trialsLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(risk_trialsLoopBegin(risk_trialsLoopScheduler));
flowScheduler.add(risk_trialsLoopScheduler);
flowScheduler.add(risk_trialsLoopEnd);


flowScheduler.add(screeningRoutineBegin());
flowScheduler.add(screeningRoutineEachFrame());
flowScheduler.add(screeningRoutineEnd());
flowScheduler.add(screen_outRoutineBegin());
flowScheduler.add(screen_outRoutineEachFrame());
flowScheduler.add(screen_outRoutineEnd());
flowScheduler.add(risk_to_main_bridgeRoutineBegin());
flowScheduler.add(risk_to_main_bridgeRoutineEachFrame());
flowScheduler.add(risk_to_main_bridgeRoutineEnd());
flowScheduler.add(IntroRoutineBegin());
flowScheduler.add(IntroRoutineEachFrame());
flowScheduler.add(IntroRoutineEnd());
flowScheduler.add(Intro_2RoutineBegin());
flowScheduler.add(Intro_2RoutineEachFrame());
flowScheduler.add(Intro_2RoutineEnd());
flowScheduler.add(Intro_dist1RoutineBegin());
flowScheduler.add(Intro_dist1RoutineEachFrame());
flowScheduler.add(Intro_dist1RoutineEnd());
flowScheduler.add(Intro_dist2RoutineBegin());
flowScheduler.add(Intro_dist2RoutineEachFrame());
flowScheduler.add(Intro_dist2RoutineEnd());
flowScheduler.add(Intro_4RoutineBegin());
flowScheduler.add(Intro_4RoutineEachFrame());
flowScheduler.add(Intro_4RoutineEnd());
flowScheduler.add(Intro_5RoutineBegin());
flowScheduler.add(Intro_5RoutineEachFrame());
flowScheduler.add(Intro_5RoutineEnd());
flowScheduler.add(Intro_8RoutineBegin());
flowScheduler.add(Intro_8RoutineEachFrame());
flowScheduler.add(Intro_8RoutineEnd());
flowScheduler.add(Intro_9RoutineBegin());
flowScheduler.add(Intro_9RoutineEachFrame());
flowScheduler.add(Intro_9RoutineEnd());
flowScheduler.add(reminder_1RoutineBegin());
flowScheduler.add(reminder_1RoutineEachFrame());
flowScheduler.add(reminder_1RoutineEnd());
flowScheduler.add(reminder_2RoutineBegin());
flowScheduler.add(reminder_2RoutineEachFrame());
flowScheduler.add(reminder_2RoutineEnd());
flowScheduler.add(Intro_10RoutineBegin());
flowScheduler.add(Intro_10RoutineEachFrame());
flowScheduler.add(Intro_10RoutineEnd());
const trialsLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(trialsLoopBegin(trialsLoopScheduler));
flowScheduler.add(trialsLoopScheduler);
flowScheduler.add(trialsLoopEnd);




flowScheduler.add(transition_msg1RoutineBegin());
flowScheduler.add(transition_msg1RoutineEachFrame());
flowScheduler.add(transition_msg1RoutineEnd());
flowScheduler.add(bonus_practice_introRoutineBegin());
flowScheduler.add(bonus_practice_introRoutineEachFrame());
flowScheduler.add(bonus_practice_introRoutineEnd());
const pretesting_trialsLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(pretesting_trialsLoopBegin(pretesting_trialsLoopScheduler));
flowScheduler.add(pretesting_trialsLoopScheduler);
flowScheduler.add(pretesting_trialsLoopEnd);




flowScheduler.add(transition_msgRoutineBegin());
flowScheduler.add(transition_msgRoutineEachFrame());
flowScheduler.add(transition_msgRoutineEnd());
flowScheduler.add(transition_msg2RoutineBegin());
flowScheduler.add(transition_msg2RoutineEachFrame());
flowScheduler.add(transition_msg2RoutineEnd());
const testing_trialsLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(testing_trialsLoopBegin(testing_trialsLoopScheduler));
flowScheduler.add(testing_trialsLoopScheduler);
flowScheduler.add(testing_trialsLoopEnd);




flowScheduler.add(EndRoutineBegin());
flowScheduler.add(EndRoutineEachFrame());
flowScheduler.add(EndRoutineEnd());
flowScheduler.add(quitPsychoJS, '', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, '', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // libraries:
    {'surveyLibrary': true},
    // resources:
    {'name': 'risk_conditions.xlsx', 'path': 'risk_conditions.xlsx'},
    {'name': 'task/trial-sequences/actual/pretesting_25.xlsx', 'path': 'task/trial-sequences/actual/pretesting_25.xlsx'},
    {'surveyId': '6e006b71-c12d-4067-ba64-23a46542b42b'},
    {'name': 'default.png', 'path': 'https://pavlovia.org/assets/default/default.png'},
    {'name': 'task/stimuli/medal/medal.png', 'path': 'task/stimuli/medal/medal.png'},
    {'name': 'task/trial-sequences/mini/ew_mini.xlsx', 'path': 'task/trial-sequences/mini/ew_mini.xlsx'},
    {'name': 'task/trial-sequences/actual/ew_600_test.xlsx', 'path': 'task/trial-sequences/actual/ew_600_test.xlsx'},
    {'name': 'task/trial-sequences/actual/ew_train.xlsx', 'path': 'task/trial-sequences/actual/ew_train.xlsx'},
    {'name': 'task/trial-sequences/actual/train_original.xlsx', 'path': 'task/trial-sequences/actual/train_original.xlsx'},
    {'name': 'task/trial-sequences/actual/600_test_original.xlsx', 'path': 'task/trial-sequences/actual/600_test_original.xlsx'},
    {'name': 'task/trial-sequences/actual/train_original.xlsx', 'path': 'task/trial-sequences/actual/train_original.xlsx'},
    {'name': 'task/trial-sequences/actual/600_test_original.xlsx', 'path': 'task/trial-sequences/actual/600_test_original.xlsx'},
    {'name': 'task/stimuli/money/no_money_mid.png', 'path': 'task/stimuli/money/no_money_mid.png'},
    {'name': 'task/stimuli/money/yes_money_mid.png', 'path': 'task/stimuli/money/yes_money_mid.png'},
    {'name': 'task/stimuli/horses/green.png', 'path': 'task/stimuli/horses/green.png'},
    {'name': 'task/stimuli/horses/purple.png', 'path': 'task/stimuli/horses/purple.png'},
    {'name': 'task/stimuli/horses/green_payoff.png', 'path': 'task/stimuli/horses/green_payoff.png'},
    {'name': 'task/stimuli/horses/purple_payoff.png', 'path': 'task/stimuli/horses/purple_payoff.png'},
    {'name': 'task/stimuli/expert/expert.png', 'path': 'task/stimuli/expert/expert.png'},
    {'name': 'task/stimuli/medal/medal.png', 'path': 'task/stimuli/medal/medal.png'},
    {'name': 'task/stimuli/shapes/circle.png', 'path': 'task/stimuli/shapes/circle.png'},
    {'name': 'task/stimuli/shapes/pentagon.png', 'path': 'task/stimuli/shapes/pentagon.png'},
    {'name': 'task/stimuli/shapes/square.png', 'path': 'task/stimuli/shapes/square.png'},
    {'name': 'task/stimuli/shapes/triangle.png', 'path': 'task/stimuli/shapes/triangle.png'},
    {'name': 'task/stimuli/shapes/star.png', 'path': 'task/stimuli/shapes/star.png'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.EXP);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2025.2.4';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  psychoJS.setRedirectUrls('https://app.prolific.com/submissions/complete?cc=CQE486J9', '');


  
  psychoJS.experiment.dataFileName = (("." + "/") + `data/${expInfo["participant"]}_${expName}_${expInfo["date"]}`);
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}


var risk_attitude_task_instructionClock;
var text_2;
var key_resp_4;
var risk_taskClock;
var key_resp_17;
var Header;
var Left_Option;
var text_4;
var Instructions;
var Response_Indicator;
var risk_to_main_bridgeClock;
var text_risk_bridge;
var key_resp_bridge;
var screeningClock;
var text_screening;
var screen_outClock;
var text_12;
var IntroClock;
var text_intro;
var key_resp_intro;
var mode;
var trial_length;
var train_path;
var test_path;
var pre_test_path;
var pre_test_num;
var test_num;
var num_total;
var place1;
var place2;
var place3;
var place4;
var place5;
var size;
var Intro_2Clock;
var text_intro_2;
var horse_left_2;
var horse_right_2;
var shape1_img_intro;
var shape2_img_intro;
var shape3_img_intro;
var shape4_img_intro;
var key_resp_intro_2;
var x_loc_shape_1;
var x_loc_shape_2;
var x_loc_shape_3;
var x_loc_shape_4;
var Intro_dist1Clock;
var horse_left_15;
var key_resp_intro_6;
var text_intro_14;
var horse_right_16;
var shape3_img_intro_new;
var shape4_img_intro_new;
var Intro_dist2Clock;
var horse_right_15;
var key_resp_intro_7;
var text_intro_15;
var horse_left_16;
var shape1_img_intro_new;
var shape2_img_intro_new;
var Intro_4Clock;
var text_intro_5;
var horse_left_10;
var horse_right_10;
var key_resp_demo;
var shape1_img_demo;
var shape2_img_demo;
var shape3_img_demo;
var shape4_img_demo;
var shape5_img_demo;
var text_intro_7;
var Intro_5Clock;
var horse_left_11;
var horse_right_11;
var shape1_img_demo_2;
var shape2_img_demo_2;
var shape3_img_demo_2;
var shape4_img_demo_2;
var shape5_img_demo_2;
var response_indicator_5;
var text_intro_6;
var key_resp;
var text_intro_13;
var Intro_8Clock;
var horse_left_40;
var horse_right_40;
var shape1_img_demo_10;
var shape2_img_demo_10;
var shape3_img_demo_10;
var shape4_img_demo_10;
var shape5_img_demo_10;
var text_intro_12;
var text_intro_24;
var key_resp_13;
var response_indicator_19;
var Intro_9Clock;
var horse_left_42;
var horse_right_42;
var shape1_img_demo_12;
var shape2_img_demo_12;
var shape3_img_demo_12;
var shape4_img_demo_12;
var shape5_img_demo_12;
var text_intro_17;
var text_intro_41;
var key_resp_15;
var reminder_1Clock;
var horse_left_18;
var key_resp_intro_8;
var text_intro_18;
var horse_right_18;
var shape_3_img_intro_3_new;
var shape4_img_intro_3_new;
var reminder_2Clock;
var horse_right_19;
var key_resp_intro_9;
var text_intro_19;
var horse_left_19;
var shape1_img_intro_3_new;
var shape2_img_intro_3_new;
var Intro_10Clock;
var text_intro_30;
var key_resp_intro_20;
var num_accurate;
var counter;
var length_bar;
var reward;
var text_pos;
var num_completed;
var x_pos_medal_test;
var x_pos_response_test;
var repeatTrials;
var repeatRows;
var repeatIndices;
var myCount;
var msg;
var trialFlipped;
var training_trialClock;
var text_intro_42;
var key_resp_train;
var shape1_img_train;
var shape2_img_train;
var shape3_img_train;
var shape4_img_train;
var shape5_img_train;
var NumTrialRemaining_train;
var horse_left_4;
var horse_right_4;
var x_pos_medal;
var x_pos_response;
var training_trial_responseClock;
var text_intro_43;
var opac;
var shape1_img_train_2;
var shape2_img_train_2;
var shape3_img_train_2;
var shape4_img_train_2;
var shape5_img_train_2;
var NumTrialRemaining_train_2;
var horse_left_5;
var horse_right_5;
var response_indicator;
var training_feedback_2Clock;
var key_resp_train_feedback_2;
var text_feedback_train_2;
var NumTrialRemaining_trainfeedback_2;
var horse_left_14;
var horse_right_14;
var medal_3;
var response_indicator_8;
var text_intro_44;
var bonus_practice_introClock;
var text_bonus_practice;
var key_resp_bonus_practice;
var text_tra_top;
var text_tra_bold;
var text_tra_bottom;
var transition_msg1Clock;
var text_tra;
var key;
var pretesting_trialClock;
var shape1_img_test_12;
var shape2_img_test_12;
var shape3_img_test_12;
var shape4_img_test_12;
var shape5_img_test_12;
var NumTrialRemaining_test_12;
var testing_keys;
var testing_corr;
var testing_colors;
var pretesting_keys;
var pretesting_corr;
var horse_left;
var horse_right;
var key_resp_pretesting;
var text_intro1111_2;
var pretesting_trial_responseClock;
var shape1_img_test_13;
var shape2_img_test_13;
var shape3_img_test_13;
var shape4_img_test_13;
var shape5_img_test_13;
var horse_left_46;
var horse_right_46;
var response_indicator_21;
var NumTrialRemaining_test_13;
var text_intro111_2;
var pretesting_feedbackClock;
var text_feedback_test_5;
var text_pretest_bonus;
var NumTrialRemaining_testfeedback_6;
var medal_7;
var response_indicator_23;
var horse_left_47;
var horse_right_47;
var key_resp_19;
var textintro1_2;
var transition_msg2Clock;
var text_trans2_top;
var text_trans2_bold1;
var text_trans2_mid;
var text_trans2_bold2;
var text_trans2_bottom;
var key_resp_trans2;
var transition_msgClock;
var text_transition_top;
var text_transition_bold;
var text_transition_bottom;
var key_resp_18;
var testing_trialClock;
var testing_trial_maskClock;
var shape1_img_test;
var shape2_img_test;
var shape3_img_test;
var shape4_img_test;
var shape5_img_test;
var NumTrialRemaining_test;
var horse_left_7;
var horse_right_7;
var key_resp_testing;
var text_intro1111;
var testing_trial_responseClock;
var shape1_img_test_2;
var shape2_img_test_2;
var shape3_img_test_2;
var shape4_img_test_2;
var shape5_img_test_2;
var horse_left_8;
var horse_right_8;
var response_indicator_3;
var NumTrialRemaining_test_2;
var text_intro111;
var testing_feedbackClock;
var NumTrialRemaining_testfeedback;
var response_indicator_4;
var horse_left_9;
var horse_right_9;
var key_resp_6;
var textintro1;
var EndClock;
var text_end;
var key_resp_intro_10;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "risk_attitude_task_instruction"
  risk_attitude_task_instructionClock = new util.Clock();
  text_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_2',
    text: 'You will complete a task that involves making 60 decisions about money.\n\n\nEach question will ask you to decide which of two options you would prefer to receive. One option will be an amount of money that you would definitely receive, and the other will be an amount of money that you would have a 50% chance to receive.\n\nFor example, you might be asked:\n\nI would rather have:\n\n$21 for sure                                               $29 with a 50% chance     \n \nPress the left or right arrow key to select the option you prefer. The amounts will be different for each question, and the 50/50 gamble and certain amount may switch sides, so look at each option carefully.\n \nThere are no right or wrong answers in this experiment. You only need to respond according to which options you would prefer.\n \nAlthough you will not actually be receiving any of these amounts, please look at each option carefully and choose as if one of the choices would be randomly selected and paid out.\n\nPress SPACE BAR to continue',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_4 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "risk_task"
  risk_taskClock = new util.Clock();
  key_resp_17 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  Header = new visual.TextStim({
    win: psychoJS.window,
    name: 'Header',
    text: 'I would rather have:',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.25], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -2.0 
  });
  
  Left_Option = new visual.TextStim({
    win: psychoJS.window,
    name: 'Left_Option',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [(- 0.35), 0], draggable: false, height: 0.06,  wrapWidth: 0.4, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -3.0 
  });
  
  text_4 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_4',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0.35, 0], draggable: false, height: 0.06,  wrapWidth: 0.4, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -4.0 
  });
  
  Instructions = new visual.TextStim({
    win: psychoJS.window,
    name: 'Instructions',
    text: 'Press the LEFT arrow key to choose the left option, or the RIGHT arrow key to choose the right option.',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.3)], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -5.0 
  });
  
  Response_Indicator = new visual.ShapeStim ({
    win: psychoJS.window, name: 'Response_Indicator', 
    vertices: [[-[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [+[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [0, [0.05, 0.05][1]/2.0]],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: 1.0, 
    depth: -6, 
    interpolate: true, 
  });
  
  // Initialize components for Routine "risk_to_main_bridge"
  risk_to_main_bridgeClock = new util.Clock();
  text_risk_bridge = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_risk_bridge',
    text: 'Now we will move on to the main experiment.\n\nPress SPACE to continue.',
    font: 'Arial',
    units: undefined,
    pos: [0, 0], draggable: false, height: 0.05, wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'), opacity: undefined,
    depth: 0.0
  });
  key_resp_bridge = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});

  // Initialize components for Routine "screening"
  screeningClock = new util.Clock();
  text_screening = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_screening',
    text: 'Calculating your results, please wait...',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  // Initialize components for Routine "screen_out"
  screen_outClock = new util.Clock();
  text_12 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_12',
    text: 'Thank you for your time. You will now be redirected.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  // Initialize components for Routine "Intro"
  IntroClock = new util.Clock();
  // Run 'Begin Experiment' code from shape_assignment_store
  psychoJS.experiment.addData("shape_1_assignment", shape_dict["shape_1"]);
  psychoJS.experiment.addData("shape_2_assignment", shape_dict["shape_2"]);
  psychoJS.experiment.addData("shape_3_assignment", shape_dict["shape_3"]);
  psychoJS.experiment.addData("shape_4_assignment", shape_dict["shape_4"]);
  psychoJS.experiment.addData("dist1_loc", location_dict[1]);
  psychoJS.experiment.addData("dist2_loc", location_dict[2]);
  psychoJS.experiment.addData("dist1_color", color_dict[1]);
  psychoJS.experiment.addData("dist2_color", color_dict[2]);
  
  // Run 'Begin Experiment' code from match_distr_color
  const reverse_arr = Object
    .entries(location_dict)
    .map(([key, value]) => [value, key]);
  
  const reverse_dict = Object
    .fromEntries(reverse_arr);
    
  left_distr = reverse_dict["left"];
  right_distr = reverse_dict["right"];
  
  psychoJS.experiment.addData("left_distr", left_distr);
  psychoJS.experiment.addData("right_distr", right_distr);
  
  text_intro = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro',
    text: 'Please do NOT exit full screen for the duration of the experiment.\n\nImagine that you are a tarot card reader. Every day there is a race between two horses, one green and one purple. Every morning you predict the outcome of the race before placing a bet.\n \nPlease look at each option and choose carefully as one of the choices would be randomly selected and paid out.\n\nPress space key to continue.',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.04,  wrapWidth: 1.6, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -3.0 
  });
  
  key_resp_intro = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Run 'Begin Experiment' code from toggle_mode
  mode = 1;
  trial_length = 2.0;
  if ((mode === 0)) {
      train_path = "mini/ew_mini.xlsx";
      test_path = "mini/ew_mini.xlsx";
      pre_test_path = "mini/ew_mini.xlsx";
      pre_test_num = 10;
      test_num = 10;
      num_total = 20;
  } else {
      train_path = "actual/train_original.xlsx";
      test_path = "actual/600_test_original.xlsx";
      test_num = 600;
      num_total = 700;
  }
  
  // Run 'Begin Experiment' code from shape_placement
  place1 = [0, 0.2];
  place2 = [0.19, 0.06];
  place3 = [0.12, (- 0.16)];
  place4 = [(- 0.12), (- 0.16)];
  place5 = [(- 0.19), 0.06];
  size = [0.16, 0.2];
  
  // Initialize components for Routine "Intro_2"
  Intro_2Clock = new util.Clock();
  text_intro_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_2',
    text: 'You have 4 tarot cards that will help you predict the outcome of the race. Press space to continue.',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.15], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: 0.0 
  });
  
  horse_left_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.6), 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  horse_right_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.6, 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape1_img_intro = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_intro', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [0.2, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape2_img_intro = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_intro', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [0.2, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape3_img_intro = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_intro', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [0.2, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape4_img_intro = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_intro', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [0.2, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  key_resp_intro_2 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Run 'Begin Experiment' code from opac_assignment
  if ((location_dict[1] === "left")) {
      x_loc_shape_1 = 0.6;
      x_loc_shape_2 = 0.2;
      x_loc_shape_3 = (- 0.2);
      x_loc_shape_4 = (- 0.6);
  } else {
      x_loc_shape_1 = (- 0.6);
      x_loc_shape_2 = (- 0.2);
      x_loc_shape_3 = 0.2;
      x_loc_shape_4 = 0.6;
  }
  
  // Initialize components for Routine "Intro_dist1"
  Intro_dist1Clock = new util.Clock();
  horse_left_15 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_15', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.6), 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  key_resp_intro_6 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  text_intro_14 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_14',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.15], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -3.0 
  });
  
  horse_right_16 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_16', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.6, 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape3_img_intro_new = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_intro_new', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [0.2, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape4_img_intro_new = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_intro_new', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [0.2, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  // Initialize components for Routine "Intro_dist2"
  Intro_dist2Clock = new util.Clock();
  horse_right_15 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_15', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.6, 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  key_resp_intro_7 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  text_intro_15 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_15',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.15], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -3.0 
  });
  
  horse_left_16 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_16', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.6), 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape1_img_intro_new = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_intro_new', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [0.2, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape2_img_intro_new = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_intro_new', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [0.2, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  // Initialize components for Routine "Intro_4"
  Intro_4Clock = new util.Clock();
  text_intro_5 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_5',
    text: 'On each trial you will see 5 cards shown, and you will predict which horse will win the race by pressing the left or right arrow key. ',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.4], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: 0.0 
  });
  
  horse_left_10 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_10', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.6), 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  horse_right_10 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_10', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.6, 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  key_resp_demo = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  shape1_img_demo = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_demo', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape2_img_demo = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_demo', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape3_img_demo = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_demo', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  shape4_img_demo = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_demo', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -7.0 
  });
  shape5_img_demo = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_demo', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -8.0 
  });
  text_intro_7 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_7',
    text: 'Press the left or right arrow key to make a prediction.',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -10.0 
  });
  
  // Initialize components for Routine "Intro_5"
  Intro_5Clock = new util.Clock();
  horse_left_11 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_11', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.6), 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  horse_right_11 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_11', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.6, 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  shape1_img_demo_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_demo_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape2_img_demo_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_demo_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape3_img_demo_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_demo_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape4_img_demo_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_demo_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape5_img_demo_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_demo_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  response_indicator_5 = new visual.ShapeStim ({
    win: psychoJS.window, name: 'response_indicator_5', 
    vertices: [[-[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [+[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [0, [0.05, 0.05][1]/2.0]],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: 1.0, 
    depth: -7, 
    interpolate: true, 
  });
  
  text_intro_6 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_6',
    text: 'After you made your choice, you will see a triangle appear under the horse that you predicted would win the race.',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.4], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -8.0 
  });
  
  key_resp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  text_intro_13 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_13',
    text: 'Press space to continue.',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -10.0 
  });
  
  // Initialize components for Routine "Intro_8"
  Intro_8Clock = new util.Clock();
  horse_left_40 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_40', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.6), 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  horse_right_40 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_40', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.6, 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  shape1_img_demo_10 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_demo_10', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape2_img_demo_10 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_demo_10', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape3_img_demo_10 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_demo_10', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape4_img_demo_10 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_demo_10', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape5_img_demo_10 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_demo_10', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  text_intro_12 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_12',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.4], draggable: false, height: 0.04,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -7.0 
  });
  
  text_intro_24 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_24',
    text: 'Press space to continue.\n',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -8.0 
  });
  
  key_resp_13 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  response_indicator_19 = new visual.ShapeStim ({
    win: psychoJS.window, name: 'response_indicator_19', 
    vertices: [[-[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [+[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [0, [0.05, 0.05][1]/2.0]],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: 1.0, 
    depth: -10, 
    interpolate: true, 
  });
  
  // Initialize components for Routine "Intro_9"
  Intro_9Clock = new util.Clock();
  horse_left_42 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_42', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.6), 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  horse_right_42 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_42', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.6, 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  shape1_img_demo_12 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_demo_12', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape2_img_demo_12 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_demo_12', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape3_img_demo_12 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_demo_12', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape4_img_demo_12 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_demo_12', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape5_img_demo_12 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_demo_12', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  text_intro_17 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_17',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.38], draggable: false, height: 0.04,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -7.0 
  });
  
  text_intro_41 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_41',
    text: 'As this example illustrates, the best way to make your prediction is to compare the strength of the cards for one horse against the strength of the cards for the other horse. Press space to continue.',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.035,  wrapWidth: 1.4, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -8.0 
  });
  
  key_resp_15 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "reminder_1"
  reminder_1Clock = new util.Clock();
  horse_left_18 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_18', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.6), 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  key_resp_intro_8 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  text_intro_18 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_18',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.15], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -3.0 
  });
  
  horse_right_18 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_18', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.6, 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape_3_img_intro_3_new = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape_3_img_intro_3_new', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [0.2, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape4_img_intro_3_new = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_intro_3_new', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [0.2, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  // Initialize components for Routine "reminder_2"
  reminder_2Clock = new util.Clock();
  horse_right_19 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_19', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.6, 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  key_resp_intro_9 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  text_intro_19 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_19',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.15], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -3.0 
  });
  
  horse_left_19 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_19', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.6), 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape1_img_intro_3_new = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_intro_3_new', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [0.2, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape2_img_intro_3_new = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_intro_3_new', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [0.2, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  // Initialize components for Routine "Intro_10"
  Intro_10Clock = new util.Clock();
  text_intro_30 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_30',
    text: 'We will now complete 100 training trials as Part 1 of the two-part training. In these trials, you have unlimited time to view the cards and you get feedback after each trial. \n\nAs shown before, press the left/right keys to indicate your choice and press space to proceed to the next trial. \n\nPress space to start the training trials.',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_intro_20 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Run 'Begin Experiment' code from code_2
  num_accurate = 0;
  counter = 0;
  length_bar = 1.05;
  reward = 0;
  text_pos = 0.605;
  num_completed = 0;
  x_pos_medal_test = 0;
  x_pos_response_test = 0;
  repeatTrials = 1;
  repeatRows = [];
  repeatIndices = function () {
      var _pj_a = [], _pj_b = util.range(0, test_num);
      for (var _pj_c = 0, _pj_d = _pj_b.length; (_pj_c < _pj_d); _pj_c += 1) {
          var i = _pj_b[_pj_c];
          _pj_a.push(i);
      }
      return _pj_a;
  }
  .call(this);
  myCount = 0;
  msg = "";
  
  // Initialize components for Routine "training_trial"
  training_trialClock = new util.Clock();
  text_intro_42 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_42',
    text: 'Press left or right to make a prediction. ',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.4], draggable: false, height: 0.04,  wrapWidth: 0.9, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_train = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  shape1_img_train = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_train', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [place1[0], place1[1]], 
    draggable: false,
    size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape2_img_train = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_train', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [place2[0], place2[1]], 
    draggable: false,
    size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape3_img_train = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_train', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [place3[0], place3[1]], 
    draggable: false,
    size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape4_img_train = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_train', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [place4[0], place4[1]], 
    draggable: false,
    size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape5_img_train = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_train', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [place5[0], place5[1]], 
    draggable: false,
    size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  NumTrialRemaining_train = new visual.TextStim({
    win: psychoJS.window,
    name: 'NumTrialRemaining_train',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -7.0 
  });
  
  horse_left_4 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_4', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.6), 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -9.0 
  });
  horse_right_4 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_4', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.6, 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -10.0 
  });
  // Run 'Begin Experiment' code from place_assignment
  x_pos_medal = 0;
  x_pos_response = 0;
  
  // Initialize components for Routine "training_trial_response"
  training_trial_responseClock = new util.Clock();
  text_intro_43 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_43',
    text: 'Press left or right to make a prediction. ',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.4], draggable: false, height: 0.04,  wrapWidth: 0.9, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: 0.0 
  });
  
  // Run 'Begin Experiment' code from code_train_feedback_3
  msg = " ";
  opac = 0;
  
  shape1_img_train_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_train_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [place1[0], place1[1]], 
    draggable: false,
    size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape2_img_train_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_train_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [place2[0], place2[1]], 
    draggable: false,
    size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape3_img_train_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_train_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [place3[0], place3[1]], 
    draggable: false,
    size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape4_img_train_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_train_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [place4[0], place4[1]], 
    draggable: false,
    size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape5_img_train_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_train_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [place5[0], place5[1]], 
    draggable: false,
    size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  NumTrialRemaining_train_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'NumTrialRemaining_train_2',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -7.0 
  });
  
  horse_left_5 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_5', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.6), 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -8.0 
  });
  horse_right_5 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_5', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.6, 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -9.0 
  });
  response_indicator = new visual.ShapeStim ({
    win: psychoJS.window, name: 'response_indicator', 
    vertices: [[-[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [+[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [0, [0.05, 0.05][1]/2.0]],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: 1.0, 
    depth: -10, 
    interpolate: true, 
  });
  
  // Initialize components for Routine "training_feedback_2"
  training_feedback_2Clock = new util.Clock();
  // Run 'Begin Experiment' code from code_testfeedback
  msg = "";
  
  key_resp_train_feedback_2 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  text_feedback_train_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_feedback_train_2',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -2.0 
  });
  
  NumTrialRemaining_trainfeedback_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'NumTrialRemaining_trainfeedback_2',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -3.0 
  });
  
  horse_left_14 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_14', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.6), 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  horse_right_14 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_14', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.6, 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  medal_3 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'medal_3', units : undefined, 
    image : 'task/stimuli/medal/medal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [0.25, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  response_indicator_8 = new visual.ShapeStim ({
    win: psychoJS.window, name: 'response_indicator_8', 
    vertices: [[-[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [+[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [0, [0.05, 0.05][1]/2.0]],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: 1.0, 
    depth: -7, 
    interpolate: true, 
  });
  
  text_intro_44 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_44',
    text: 'Press space to proceed to the next trial. ',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.4], draggable: false, height: 0.04,  wrapWidth: 0.9, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -8.0 
  });
  
  // Initialize components for Routine "bonus_practice_intro"
  bonus_practice_introClock = new util.Clock();
  text_bonus_practice = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_bonus_practice',
    text: 'You will now complete 25 training trials for Part 2, so you can practice making choices with this payout structure in mind.\n\nAfter each prediction, you will see what your bonus payment would have been had that trial been the one selected in the real experiment.\n\nPress space to begin.',
    font: 'Arial',
    units: undefined,
    pos: [0, 0], draggable: false, height: 0.04, wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'), opacity: undefined,
    depth: 0.0
  });
  key_resp_bonus_practice = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});

  // Initialize components for Routine "transition_msg1"
  transition_msg1Clock = new util.Clock();
  text_tra_top = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_tra_top',
    text: 'Great job completing Part 1 of the two-part training!\n\nIn the real experiment, you will make 600 predictions.',
    font: 'Arial',
    units: undefined,
    pos: [0, 0.15], draggable: false, height: 0.03, wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'), opacity: undefined,
    depth: 0.0
  });
  text_tra_bold = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_tra_bold',
    text: 'We will randomly select one of these predictions and give you a bonus payment based on the choice you made.\n\nIf you selected the green horse, you will receive $5 regardless of which horse actually won. \n\nIf you selected the purple horse, you will receive $10 if the purple horse won. However, you will receive $0 if the green horse won.',
    font: 'Arial',
    units: undefined,
    pos: [0, 0], draggable: false, height: 0.03, wrapWidth: 1.2, ori: 0.0,
    bold: true,
    languageStyle: 'LTR',
    color: new util.Color('white'), opacity: undefined,
    depth: -0.1
  });
  text_tra_bottom = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_tra_bottom',
    text: 'In other words, choosing the green horse is a safe bet to win $5, while choosing the purple horse is a risky bet to win $10 or nothing. By using the shape cards, you can determine how likely you are to receive $10 if you choose the purple horse.\n\nPress space to continue.',
    font: 'Arial',
    units: undefined,
    pos: [0, -0.2], draggable: false, height: 0.03, wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'), opacity: undefined,
    depth: -0.2
  });

  
  key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "pretesting_trial"
  pretesting_trialClock = new util.Clock();
  shape1_img_test_12 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_test_12', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  shape2_img_test_12 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_test_12', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  shape3_img_test_12 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_test_12', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape4_img_test_12 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_test_12', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape5_img_test_12 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_test_12', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  NumTrialRemaining_test_12 = new visual.TextStim({
    win: psychoJS.window,
    name: 'NumTrialRemaining_test_12',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -5.0 
  });
  
  // Run 'Begin Experiment' code from code_16
  testing_keys = [];
  testing_corr = [];
  testing_colors = [];
  pretesting_keys = [];
  pretesting_corr = [];
  
  horse_left = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.6), 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -7.0 
  });
  horse_right = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.6, 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -8.0 
  });
  key_resp_pretesting = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  text_intro1111_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro1111_2',
    text: 'Press left or right to make a prediction. ',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.4], draggable: false, height: 0.04,  wrapWidth: 0.9, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -10.0 
  });
  
  // Initialize components for Routine "pretesting_trial_response"
  pretesting_trial_responseClock = new util.Clock();
  shape1_img_test_13 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_test_13', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  shape2_img_test_13 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_test_13', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  shape3_img_test_13 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_test_13', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape4_img_test_13 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_test_13', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape5_img_test_13 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_test_13', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  horse_left_46 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_46', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.6), 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  horse_right_46 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_46', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.6, 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  response_indicator_21 = new visual.ShapeStim ({
    win: psychoJS.window, name: 'response_indicator_21', 
    vertices: [[-[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [+[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [0, [0.05, 0.05][1]/2.0]],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: 1.0, 
    depth: -7, 
    interpolate: true, 
  });
  
  NumTrialRemaining_test_13 = new visual.TextStim({
    win: psychoJS.window,
    name: 'NumTrialRemaining_test_13',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -8.0 
  });
  
  text_intro111_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro111_2',
    text: 'Press left or right to make a prediction. ',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.4], draggable: false, height: 0.04,  wrapWidth: 0.9, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -9.0 
  });
  
  // Run 'Begin Experiment' code from codetrainfeedback_2
  msg = " ";
  opac = 0;
  
  // Initialize components for Routine "pretesting_feedback"
  pretesting_feedbackClock = new util.Clock();
  // Run 'Begin Experiment' code from code_test_feedback_5
  msg = "";
  
  text_feedback_test_5 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_feedback_test_5',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -1.0 
  });
  
  text_pretest_bonus = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_pretest_bonus',
    text: '',
    font: 'Open Sans',
    units: undefined,
    pos: [0, -0.25], draggable: false, height: 0.04, wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]), opacity: undefined,
    depth: -9.0
  });
  
  NumTrialRemaining_testfeedback_6 = new visual.TextStim({
    win: psychoJS.window,
    name: 'NumTrialRemaining_testfeedback_6',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -2.0 
  });
  
  medal_7 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'medal_7', units : undefined, 
    image : 'task/stimuli/medal/medal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : [0.25, 0.25],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  response_indicator_23 = new visual.ShapeStim ({
    win: psychoJS.window, name: 'response_indicator_23', 
    vertices: [[-[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [+[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [0, [0.05, 0.05][1]/2.0]],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: 1.0, 
    depth: -4, 
    interpolate: true, 
  });
  
  horse_left_47 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_47', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.6), 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  horse_right_47 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_47', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.6, 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  key_resp_19 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  textintro1_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'textintro1_2',
    text: 'Press space to proceed to the next trial. ',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.4], draggable: false, height: 0.04,  wrapWidth: 0.9, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -8.0 
  });
  
  // Initialize components for Routine "transition_msg"
  transition_msgClock = new util.Clock();
  text_transition_top = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_transition_top',
    text: 'Training completed!\n\nWe are now moving to the testing phase.',
    font: 'Arial',
    units: undefined,
    pos: [0, 0.1], draggable: false, height: 0.03, wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'), opacity: undefined,
    depth: 0.0
  });
  text_transition_bold = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_transition_bold',
    text: 'There will be no feedback after each trial.',
    font: 'Arial',
    units: undefined,
    pos: [0, 0], draggable: false, height: 0.03, wrapWidth: 1.2, ori: 0.0,
    bold: true,
    languageStyle: 'LTR',
    color: new util.Color('white'), opacity: undefined,
    depth: -0.1
  });
  text_transition_bottom = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_transition_bottom',
    text: 'From now on, your choices matter. One of these trials will be randomly selected, and your choice on that trial determines the bonus you will be paid.\n\nPress space to continue.',
    font: 'Arial',
    units: undefined,
    pos: [0, -0.1], draggable: false, height: 0.03, wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'), opacity: undefined,
    depth: -0.2
  });
  
  key_resp_18 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "transition_msg2"
  transition_msg2Clock = new util.Clock();
  text_trans2_top = new visual.TextStim({
    win: psychoJS.window, name: 'text_trans2_top',
    text: 'On each trial, you will have 2 seconds to view the cards. After 2 seconds, the cards will be flipped face-down and you will have 0.5 more seconds to respond.',
    font: 'Arial', units: undefined,
    pos: [0, 0.2], draggable: false, height: 0.03, wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR', color: new util.Color('white'), opacity: undefined, depth: 0.0
  });
  text_trans2_bold1 = new visual.TextStim({
    win: psychoJS.window, name: 'text_trans2_bold1',
    text: 'If you do not respond in time, the trial will be marked as Elapsed.',
    font: 'Arial', units: undefined,
    pos: [0, 0.1], draggable: false, height: 0.03, wrapWidth: 1.2, ori: 0.0,
    bold: true,
    languageStyle: 'LTR', color: new util.Color('white'), opacity: undefined, depth: -0.1
  });
  text_trans2_mid = new visual.TextStim({
    win: psychoJS.window, name: 'text_trans2_mid',
    text: 'Press space to continue to the next trial. Elapsed trials will be repeated at the end.',
    font: 'Arial', units: undefined,
    pos: [0, 0], draggable: false, height: 0.03, wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR', color: new util.Color('white'), opacity: undefined, depth: -0.2
  });
  text_trans2_bold2 = new visual.TextStim({
    win: psychoJS.window, name: 'text_trans2_bold2',
    text: 'Please look at each option carefully and choose as if every trial could be the one that counts.',
    font: 'Arial', units: undefined,
    pos: [0, -0.1], draggable: false, height: 0.03, wrapWidth: 1.2, ori: 0.0,
    bold: true,
    languageStyle: 'LTR', color: new util.Color('white'), opacity: undefined, depth: -0.3
  });
  text_trans2_bottom = new visual.TextStim({
    win: psychoJS.window, name: 'text_trans2_bottom',
    text: 'Press space to continue.',
    font: 'Arial', units: undefined,
    pos: [0, -0.2], draggable: false, height: 0.03, wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR', color: new util.Color('white'), opacity: undefined, depth: -0.4
  });
  key_resp_trans2 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});

  // Initialize components for Routine "testing_trial"
  testing_trialClock = new util.Clock();
  testing_trial_maskClock = new util.Clock();
  shape1_img_test = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_test', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  shape2_img_test = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_test', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  shape3_img_test = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_test', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape4_img_test = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_test', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape5_img_test = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_test', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  NumTrialRemaining_test = new visual.TextStim({
    win: psychoJS.window,
    name: 'NumTrialRemaining_test',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -5.0 
  });
  
  // Run 'Begin Experiment' code from code_4
  testing_keys = [];
  testing_corr = [];
  testing_colors = [];
  
  horse_left_7 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_7', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.6), 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -7.0 
  });
  horse_right_7 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_7', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.6, 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -8.0 
  });
  key_resp_testing = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  text_intro1111 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro1111',
    text: 'Press left or right to make a prediction. ',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.4], draggable: false, height: 0.04,  wrapWidth: 0.9, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -10.0 
  });
  
  // Initialize components for Routine "testing_trial_response"
  testing_trial_responseClock = new util.Clock();
  shape1_img_test_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_test_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  shape2_img_test_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_test_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  shape3_img_test_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_test_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape4_img_test_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_test_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape5_img_test_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_test_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  horse_left_8 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_8', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.6), 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  horse_right_8 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_8', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.6, 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  response_indicator_3 = new visual.ShapeStim ({
    win: psychoJS.window, name: 'response_indicator_3', 
    vertices: [[-[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [+[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [0, [0.05, 0.05][1]/2.0]],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: 1.0, 
    depth: -7, 
    interpolate: true, 
  });
  
  NumTrialRemaining_test_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'NumTrialRemaining_test_2',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -8.0 
  });
  
  text_intro111 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro111',
    text: 'Press left or right to make a prediction. ',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.4], draggable: false, height: 0.04,  wrapWidth: 0.9, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -9.0 
  });
  
  // Run 'Begin Experiment' code from codetrainfeedback
  msg = " ";
  opac = 0;
  
  // Initialize components for Routine "testing_feedback"
  testing_feedbackClock = new util.Clock();
  // Run 'Begin Experiment' code from code_test_feedback
  msg = "";
  
  NumTrialRemaining_testfeedback = new visual.TextStim({
    win: psychoJS.window,
    name: 'NumTrialRemaining_testfeedback',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -1.0 
  });
  
  response_indicator_4 = new visual.ShapeStim ({
    win: psychoJS.window, name: 'response_indicator_4', 
    vertices: [[-[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [+[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [0, [0.05, 0.05][1]/2.0]],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: 1.0, 
    depth: -2, 
    interpolate: true, 
  });
  
  horse_left_9 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_9', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.6), 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  horse_right_9 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_9', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.6, 0], 
    draggable: false,
    size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  key_resp_6 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  textintro1 = new visual.TextStim({
    win: psychoJS.window,
    name: 'textintro1',
    text: 'Press space to proceed to the next trial. ',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.4], draggable: false, height: 0.04,  wrapWidth: 0.9, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -6.0 
  });
  
  // Initialize components for Routine "End"
  EndClock = new util.Clock();
  text_end = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_end',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  key_resp_intro_10 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var info_survey;
var info_surveyClock;
function info_surveyRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'info_survey' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    //--- Starting Routine 'info_survey' ---
    info_survey = new visual.Survey({
        win: psychoJS.window,
        name: 'info_survey',
        surveyId: '6e006b71-c12d-4067-ba64-23a46542b42b',
    });
    info_surveyClock = new util.Clock();
    info_survey.setAutoDraw(true);
    info_survey.status = PsychoJS.Status.STARTED;
    info_survey.isFinished = false;
    info_survey.tStart = t;  // (not accounting for frame time here)
    info_survey.frameNStart = frameN;  // exact frame index
    return Scheduler.Event.NEXT;
  }
}


function info_surveyRoutineEachFrame() {
  return async function () {
    t = info_surveyClock.getTime();
    frameN = frameN + 1;  // number of completed frames (so 0 is the first frame)
    // if info_survey is completed, move on
    if (info_survey.isFinished) {
      info_survey.setAutoDraw(false);
      info_survey.status = PsychoJS.Status.FINISHED;
      // survey routines are not non-slip safe, so reset the non-slip timer
      routineTimer.reset();
      return Scheduler.Event.NEXT;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    return Scheduler.Event.FLIP_REPEAT;
  }
}


function info_surveyRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'info_survey' ---
    // get data from info_survey
    const info_surveyResponse =  info_survey.getResponse();
    function addRecursively(resp, name) {
        if (resp.constructor === Object) {
            // if resp is an object, add each part as a column
            for (let subquestion in resp) {
                addRecursively(resp[subquestion], `${name}.${subquestion}`);
            }
        } else {
            psychoJS.experiment.addData(name, resp);
        }
    }
    // recursively add survey responses
    addRecursively(info_surveyResponse, 'info_survey');
    await info_survey.save();
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var routineForceEnded;
var risk_attitude_task_instructionMaxDurationReached;
var _key_resp_4_allKeys;
var risk_attitude_task_instructionMaxDuration;
var risk_attitude_task_instructionComponents;
function risk_attitude_task_instructionRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'risk_attitude_task_instruction' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    risk_attitude_task_instructionClock.reset();
    routineTimer.reset();
    risk_attitude_task_instructionMaxDurationReached = false;
    // update component parameters for each repeat
    key_resp_4.keys = undefined;
    key_resp_4.rt = undefined;
    _key_resp_4_allKeys = [];
    psychoJS.experiment.addData('risk_attitude_task_instruction.started', globalClock.getTime());
    risk_attitude_task_instructionMaxDuration = null
    // keep track of which components have finished
    risk_attitude_task_instructionComponents = [];
    risk_attitude_task_instructionComponents.push(text_2);
    risk_attitude_task_instructionComponents.push(key_resp_4);
    
    risk_attitude_task_instructionComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function risk_attitude_task_instructionRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'risk_attitude_task_instruction' ---
    // get current time
    t = risk_attitude_task_instructionClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_2* updates
    if (t >= 0.0 && text_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_2.tStart = t;  // (not accounting for frame time here)
      text_2.frameNStart = frameN;  // exact frame index
      
      text_2.setAutoDraw(true);
    }
    
    
    // if text_2 is active this frame...
    if (text_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_4* updates
    if (t >= 0.0 && key_resp_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_4.tStart = t;  // (not accounting for frame time here)
      key_resp_4.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_4.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_4.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_4.clearEvents(); });
    }
    
    // if key_resp_4 is active this frame...
    if (key_resp_4.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_4.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_4_allKeys = _key_resp_4_allKeys.concat(theseKeys);
      if (_key_resp_4_allKeys.length > 0) {
        key_resp_4.keys = _key_resp_4_allKeys[_key_resp_4_allKeys.length - 1].name;  // just the last key pressed
        key_resp_4.rt = _key_resp_4_allKeys[_key_resp_4_allKeys.length - 1].rt;
        key_resp_4.duration = _key_resp_4_allKeys[_key_resp_4_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    risk_attitude_task_instructionComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function risk_attitude_task_instructionRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'risk_attitude_task_instruction' ---
    risk_attitude_task_instructionComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('risk_attitude_task_instruction.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_4.corr, level);
    }
    psychoJS.experiment.addData('key_resp_4.keys', key_resp_4.keys);
    if (typeof key_resp_4.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_4.rt', key_resp_4.rt);
        psychoJS.experiment.addData('key_resp_4.duration', key_resp_4.duration);
        routineTimer.reset();
        }
    
    key_resp_4.stop();
    // the Routine "risk_attitude_task_instruction" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var risk_trials;
function risk_trialsLoopBegin(risk_trialsLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    risk_trials = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'risk_conditions.xlsx',
      seed: undefined, name: 'risk_trials'
    });
    psychoJS.experiment.addLoop(risk_trials); // add the loop to the experiment
    currentLoop = risk_trials;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    risk_trials.forEach(function() {
      snapshot = risk_trials.getSnapshot();
    
      risk_trialsLoopScheduler.add(importConditions(snapshot));
      risk_trialsLoopScheduler.add(risk_taskRoutineBegin(snapshot));
      risk_trialsLoopScheduler.add(risk_taskRoutineEachFrame());
      risk_trialsLoopScheduler.add(risk_taskRoutineEnd(snapshot));
      risk_trialsLoopScheduler.add(risk_trialsLoopEndIteration(risk_trialsLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function risk_trialsLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(risk_trials);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function risk_trialsLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var trials;
function trialsLoopBegin(trialsLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    trials = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: ("task/trial-sequences/" + train_path),
      seed: undefined, name: 'trials'
    });
    psychoJS.experiment.addLoop(trials); // add the loop to the experiment
    currentLoop = trials;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    trials.forEach(function() {
      snapshot = trials.getSnapshot();
    
      trialsLoopScheduler.add(importConditions(snapshot));
      trialsLoopScheduler.add(training_trialRoutineBegin(snapshot));
      trialsLoopScheduler.add(training_trialRoutineEachFrame());
      trialsLoopScheduler.add(training_trialRoutineEnd(snapshot));
      trialsLoopScheduler.add(training_trial_responseRoutineBegin(snapshot));
      trialsLoopScheduler.add(training_trial_responseRoutineEachFrame());
      trialsLoopScheduler.add(training_trial_responseRoutineEnd(snapshot));
      trialsLoopScheduler.add(training_feedback_2RoutineBegin(snapshot));
      trialsLoopScheduler.add(training_feedback_2RoutineEachFrame());
      trialsLoopScheduler.add(training_feedback_2RoutineEnd(snapshot));
      trialsLoopScheduler.add(trialsLoopEndIteration(trialsLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function trialsLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(trials);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function trialsLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var pretesting_trials;
function pretesting_trialsLoopBegin(pretesting_trialsLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    pretesting_trials = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'task/trial-sequences/actual/pretesting_25.xlsx',
      seed: undefined, name: 'pretesting_trials'
    });
    psychoJS.experiment.addLoop(pretesting_trials); // add the loop to the experiment
    currentLoop = pretesting_trials;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    pretesting_trials.forEach(function() {
      snapshot = pretesting_trials.getSnapshot();
    
      pretesting_trialsLoopScheduler.add(importConditions(snapshot));
      pretesting_trialsLoopScheduler.add(pretesting_trialRoutineBegin(snapshot));
      pretesting_trialsLoopScheduler.add(pretesting_trialRoutineEachFrame());
      pretesting_trialsLoopScheduler.add(pretesting_trialRoutineEnd(snapshot));
      pretesting_trialsLoopScheduler.add(pretesting_trial_responseRoutineBegin(snapshot));
      pretesting_trialsLoopScheduler.add(pretesting_trial_responseRoutineEachFrame());
      pretesting_trialsLoopScheduler.add(pretesting_trial_responseRoutineEnd(snapshot));
      pretesting_trialsLoopScheduler.add(pretesting_feedbackRoutineBegin(snapshot));
      pretesting_trialsLoopScheduler.add(pretesting_feedbackRoutineEachFrame());
      pretesting_trialsLoopScheduler.add(pretesting_feedbackRoutineEnd(snapshot));
      pretesting_trialsLoopScheduler.add(pretesting_trialsLoopEndIteration(pretesting_trialsLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function pretesting_trialsLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(pretesting_trials);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function pretesting_trialsLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}



var transition_msg2MaxDurationReached;
var _key_resp_trans2_allKeys;
var transition_msg2MaxDuration;
var transition_msg2Components;
function transition_msg2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot);
    t = 0; frameN = -1; continueRoutine = true; routineForceEnded = false;
    transition_msg2Clock.reset(); routineTimer.reset();
    transition_msg2MaxDurationReached = false;
    key_resp_trans2.keys = undefined; key_resp_trans2.rt = undefined; _key_resp_trans2_allKeys = [];
    psychoJS.experiment.addData('transition_msg2.started', globalClock.getTime());
    transition_msg2MaxDuration = null;
    transition_msg2Components = [];
    transition_msg2Components.push(text_trans2_top);
    transition_msg2Components.push(text_trans2_bold1);
    transition_msg2Components.push(text_trans2_mid);
    transition_msg2Components.push(text_trans2_bold2);
    transition_msg2Components.push(text_trans2_bottom);
    transition_msg2Components.push(key_resp_trans2);
    for (const thisComponent of transition_msg2Components)
      if ('status' in thisComponent) thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}

function transition_msg2RoutineEachFrame() {
  return async function () {
    t = transition_msg2Clock.getTime(); frameN = frameN + 1;
    for (const stim of [text_trans2_top, text_trans2_bold1, text_trans2_mid, text_trans2_bold2, text_trans2_bottom]) {
      if (t >= 0.0 && stim.status === PsychoJS.Status.NOT_STARTED) {
        stim.tStart = t; stim.frameNStart = frameN; stim.setAutoDraw(true);
      }
    }
    if (t >= 0.0 && key_resp_trans2.status === PsychoJS.Status.NOT_STARTED) {
      key_resp_trans2.tStart = t; key_resp_trans2.frameNStart = frameN;
      psychoJS.window.callOnFlip(function() { key_resp_trans2.clock.reset(); });
      psychoJS.window.callOnFlip(function() { key_resp_trans2.start(); });
      psychoJS.window.callOnFlip(function() { key_resp_trans2.clearEvents(); });
    }
    if (key_resp_trans2.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_trans2.getKeys({keyList: ['space'], waitRelease: false});
      _key_resp_trans2_allKeys = _key_resp_trans2_allKeys.concat(theseKeys);
      if (_key_resp_trans2_allKeys.length > 0) {
        key_resp_trans2.keys = _key_resp_trans2_allKeys[_key_resp_trans2_allKeys.length - 1].name;
        key_resp_trans2.rt  = _key_resp_trans2_allKeys[_key_resp_trans2_allKeys.length - 1].rt;
        key_resp_trans2.duration = _key_resp_trans2_allKeys[_key_resp_trans2_allKeys.length - 1].duration;
        continueRoutine = false;
      }
    }
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0)
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    if (!continueRoutine) { routineForceEnded = true; return Scheduler.Event.NEXT; }
    continueRoutine = false;
    for (const thisComponent of transition_msg2Components)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) { continueRoutine = true; break; }
    return continueRoutine ? Scheduler.Event.FLIP_REPEAT : Scheduler.Event.NEXT;
  };
}

function transition_msg2RoutineEnd(snapshot) {
  return async function () {
    for (const thisComponent of transition_msg2Components)
      if (typeof thisComponent.setAutoDraw === 'function') thisComponent.setAutoDraw(false);
    psychoJS.experiment.addData('transition_msg2.stopped', globalClock.getTime());
    psychoJS.experiment.addData('key_resp_trans2.keys', key_resp_trans2.keys);
    if (typeof key_resp_trans2.keys !== 'undefined') {
      psychoJS.experiment.addData('key_resp_trans2.rt', key_resp_trans2.rt);
      routineTimer.reset();
    }
    key_resp_trans2.stop(); routineTimer.reset();
    if (currentLoop === psychoJS.experiment) psychoJS.experiment.nextEntry(snapshot);
    return Scheduler.Event.NEXT;
  }
}

var testing_trials;
function testing_trialsLoopBegin(testing_trialsLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    testing_trials = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: TrialHandler.importConditions(psychoJS.serverManager, ("task/trial-sequences/" + test_path), repeatIndices),
      seed: undefined, name: 'testing_trials'
    });
    psychoJS.experiment.addLoop(testing_trials); // add the loop to the experiment
    currentLoop = testing_trials;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    testing_trials.forEach(function() {
      snapshot = testing_trials.getSnapshot();
    
      testing_trialsLoopScheduler.add(importConditions(snapshot));
      testing_trialsLoopScheduler.add(testing_trialRoutineBegin(snapshot));
      testing_trialsLoopScheduler.add(testing_trialRoutineEachFrame());
      testing_trialsLoopScheduler.add(testing_trialRoutineEnd(snapshot));
      testing_trialsLoopScheduler.add(testing_trial_maskRoutineBegin(snapshot));
      testing_trialsLoopScheduler.add(testing_trial_maskRoutineEachFrame());
      testing_trialsLoopScheduler.add(testing_trial_maskRoutineEnd(snapshot));
      testing_trialsLoopScheduler.add(testing_feedbackRoutineBegin(snapshot));
      testing_trialsLoopScheduler.add(testing_feedbackRoutineEachFrame());
      testing_trialsLoopScheduler.add(testing_feedbackRoutineEnd(snapshot));
      testing_trialsLoopScheduler.add(testing_trialsLoopEndIteration(testing_trialsLoopScheduler, snapshot));
    });
    
    // Add a repeat-check at the end of the loop's own scheduler.
    function scheduleRepeatIfNeeded() {
      return async function() {
        myCount = myCount + 1;
        psychoJS.experiment.addData('repeatRows_at_check', repeatRows.slice());
        if (repeatRows.length > 0 && myCount <= 3) {
          repeatIndices = repeatRows.slice();
          repeatRows = [];
          
          psychoJS.experiment.removeLoop(testing_trials);
          testing_trials = new TrialHandler({
            psychoJS: psychoJS,
            nReps: 1, method: TrialHandler.Method.RANDOM,
            extraInfo: expInfo, originPath: undefined,
            trialList: TrialHandler.importConditions(psychoJS.serverManager, ("task/trial-sequences/" + test_path), repeatIndices),
            seed: undefined, name: 'testing_trials'
          });
          psychoJS.experiment.addLoop(testing_trials);
          currentLoop = testing_trials;
          
          testing_trials.forEach(function() {
            var snap = testing_trials.getSnapshot();
            testing_trialsLoopScheduler.add(importConditions(snap));
            testing_trialsLoopScheduler.add(testing_trialRoutineBegin(snap));
            testing_trialsLoopScheduler.add(testing_trialRoutineEachFrame());
            testing_trialsLoopScheduler.add(testing_trialRoutineEnd(snap));
            testing_trialsLoopScheduler.add(testing_trial_maskRoutineBegin(snap));
            testing_trialsLoopScheduler.add(testing_trial_maskRoutineEachFrame());
            testing_trialsLoopScheduler.add(testing_trial_maskRoutineEnd(snap));
            testing_trialsLoopScheduler.add(testing_feedbackRoutineBegin(snap));
            testing_trialsLoopScheduler.add(testing_feedbackRoutineEachFrame());
            testing_trialsLoopScheduler.add(testing_feedbackRoutineEnd(snap));
            testing_trialsLoopScheduler.add(testing_trialsLoopEndIteration(testing_trialsLoopScheduler, snap));
          });
          
          testing_trialsLoopScheduler.add(scheduleRepeatIfNeeded());
        }
        return Scheduler.Event.NEXT;
      };
    }
    testing_trialsLoopScheduler.add(scheduleRepeatIfNeeded());
    
    return Scheduler.Event.NEXT;
  }
}


async function testing_trialsLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(testing_trials);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment

  return Scheduler.Event.NEXT;
}


function testing_trialsLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var risk_taskMaxDurationReached;
var _key_resp_17_allKeys;
var certain_left;
var left_text;
var right_text;
var response_made;
var response_time;
var x_pos_risk_response;
var risk_opac;
var risk_taskMaxDuration;
var risk_taskComponents;
function risk_taskRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'risk_task' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    risk_taskClock.reset();
    routineTimer.reset();
    risk_taskMaxDurationReached = false;
    // update component parameters for each repeat
    key_resp_17.keys = undefined;
    key_resp_17.rt = undefined;
    _key_resp_17_allKeys = [];
    // Run 'Begin Routine' code from code_10
    certain_left = (Math.random() < 0.5);
    if (certain_left) {
        left_text = "$" + certain_amount.toString() + " for sure";
        right_text = "$" + gamble_amount.toString() + " with a 50% chance";
    } else {
        left_text = "$" + gamble_amount.toString() + " with a 50% chance";
        right_text = "$" + certain_amount.toString() + " for sure";
    }
    
    response_made = false;
    response_time = null;
    x_pos_risk_response = 0;
    risk_opac = 0;
    Left_Option.setText(left_text);
    text_4.setText(right_text);
    psychoJS.experiment.addData('risk_task.started', globalClock.getTime());
    risk_taskMaxDuration = null
    // keep track of which components have finished
    risk_taskComponents = [];
    risk_taskComponents.push(key_resp_17);
    risk_taskComponents.push(Header);
    risk_taskComponents.push(Left_Option);
    risk_taskComponents.push(text_4);
    risk_taskComponents.push(Instructions);
    risk_taskComponents.push(Response_Indicator);
    
    risk_taskComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function risk_taskRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'risk_task' ---
    // get current time
    t = risk_taskClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *key_resp_17* updates
    if (t >= 0.0 && key_resp_17.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_17.tStart = t;  // (not accounting for frame time here)
      key_resp_17.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_17.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_17.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_17.clearEvents(); });
    }
    
    // if key_resp_17 is active this frame...
    if (key_resp_17.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_17.getKeys({
        keyList: typeof ['left','right'] === 'string' ? [['left','right']] : ['left','right'], 
        waitRelease: false
      });
      _key_resp_17_allKeys = _key_resp_17_allKeys.concat(theseKeys);
      if (_key_resp_17_allKeys.length > 0) {
        key_resp_17.keys = _key_resp_17_allKeys[_key_resp_17_allKeys.length - 1].name;  // just the last key pressed
        key_resp_17.rt = _key_resp_17_allKeys[_key_resp_17_allKeys.length - 1].rt;
        key_resp_17.duration = _key_resp_17_allKeys[_key_resp_17_allKeys.length - 1].duration;
      }
    }
    
    // Run 'Each Frame' code from code_10
    if (key_resp_17.keys && !response_made) {
        response_made = true;
        response_time = t;
        x_pos_risk_response = (key_resp_17.keys === 'left') ? -0.35 : 0.35;
        risk_opac = 1;
    }
    if (response_made && t >= response_time + 1.0) {
        continueRoutine = false;
    }
    
    // *Header* updates
    if (t >= 0.0 && Header.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Header.tStart = t;  // (not accounting for frame time here)
      Header.frameNStart = frameN;  // exact frame index
      
      Header.setAutoDraw(true);
    }
    
    
    // if Header is active this frame...
    if (Header.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *Left_Option* updates
    if (t >= 0.0 && Left_Option.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Left_Option.tStart = t;  // (not accounting for frame time here)
      Left_Option.frameNStart = frameN;  // exact frame index
      
      Left_Option.setAutoDraw(true);
    }
    
    
    // if Left_Option is active this frame...
    if (Left_Option.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *text_4* updates
    if (t >= 0.0 && text_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_4.tStart = t;  // (not accounting for frame time here)
      text_4.frameNStart = frameN;  // exact frame index
      
      text_4.setAutoDraw(true);
    }
    
    
    // if text_4 is active this frame...
    if (text_4.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *Instructions* updates
    if (t >= 0.0 && Instructions.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Instructions.tStart = t;  // (not accounting for frame time here)
      Instructions.frameNStart = frameN;  // exact frame index
      
      Instructions.setAutoDraw(true);
    }
    
    
    // if Instructions is active this frame...
    if (Instructions.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *Response_Indicator* updates
    if (t >= 0.0 && Response_Indicator.status === PsychoJS.Status.NOT_STARTED) {
      // update params
      Response_Indicator.setOpacity(risk_opac, false);
      Response_Indicator.setPos([x_pos_risk_response, (- 0.15)], false);
      // keep track of start time/frame for later
      Response_Indicator.tStart = t;  // (not accounting for frame time here)
      Response_Indicator.frameNStart = frameN;  // exact frame index
      
      Response_Indicator.setAutoDraw(true);
    }
    
    
    // if Response_Indicator is active this frame...
    if (Response_Indicator.status === PsychoJS.Status.STARTED) {
      // update params
      Response_Indicator.setOpacity(risk_opac, false);
      Response_Indicator.setPos([x_pos_risk_response, (- 0.15)], false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    risk_taskComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


var chose_certain;
function risk_taskRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'risk_task' ---
    risk_taskComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('risk_task.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_17.corr, level);
    }
    psychoJS.experiment.addData('key_resp_17.keys', key_resp_17.keys);
    if (typeof key_resp_17.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_17.rt', key_resp_17.rt);
        psychoJS.experiment.addData('key_resp_17.duration', key_resp_17.duration);
        }
    
    key_resp_17.stop();
    // Run 'End Routine' code from code_10
    chose_certain = ((key_resp_17.keys === "left") === certain_left) ? 1 : 0;
    risk_choices.push(chose_certain);
    risk_certain.push(certain_amount);
    risk_gamble.push(gamble_amount);
    risk_certain_left.push(certain_left ? 1 : 0);
    // the Routine "risk_task" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var screeningMaxDurationReached;
var passed_screening;
var screeningMaxDuration;
var screeningComponents;
function screeningRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'screening' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    screeningClock.reset(routineTimer.getTime());
    routineTimer.add(0.500000);
    screeningMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from code_11
    let best_alpha = 0;
    let best_ll = -999999;
    
    for (let a_int = 1; a_int <= 300; a_int++) {
        let alpha = a_int / 100.0;
        let ll = 0;
        for (let i = 0; i < risk_choices.length; i++) {
            let v_certain = Math.pow(risk_certain[i], alpha);
            let v_gamble = 0.5 * Math.pow(risk_gamble[i], alpha);
            let diff = v_certain - v_gamble;
            diff = Math.max(-500, Math.min(500, diff));
            let p_certain = 1.0 / (1.0 + Math.exp(-0.05 * diff));
            p_certain = Math.max(0.001, Math.min(0.999, p_certain));
            if (risk_choices[i] === 1) {
                ll += Math.log(p_certain);
            } else {
                ll += Math.log(1.0 - p_certain);
            }
        }
        if (ll > best_ll) {
            best_ll = ll;
            best_alpha = alpha;
        }
    }
    
    psychoJS.experiment.addData('crra_alpha', best_alpha + '_' + `"${risk_certain_left.join('')}"`);
    passed_screening = (best_alpha >= 0.3 && best_alpha <= 1.5);
    psychoJS.experiment.addData('passed_screening', passed_screening);
    psychoJS.experiment.addData('screening.started', globalClock.getTime());
    screeningMaxDuration = 0.5
    // keep track of which components have finished
    screeningComponents = [];
    screeningComponents.push(text_screening);
    
    screeningComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


var frameRemains;
function screeningRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'screening' ---
    // get current time
    t = screeningClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // is it time to end the Routine? (based on local clock)
    if (t > screeningMaxDuration) {
        screeningMaxDurationReached = true
        continueRoutine = false
    }
    
    // *text_screening* updates
    if (t >= 0.0 && text_screening.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_screening.tStart = t;  // (not accounting for frame time here)
      text_screening.frameNStart = frameN;  // exact frame index
      
      text_screening.setAutoDraw(true);
    }
    
    
    // if text_screening is active this frame...
    if (text_screening.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (text_screening.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      text_screening.tStop = t;  // not accounting for scr refresh
      text_screening.frameNStop = frameN;  // exact frame index
      // update status
      text_screening.status = PsychoJS.Status.FINISHED;
      text_screening.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    screeningComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function screeningRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'screening' ---
    screeningComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('screening.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (screeningMaxDurationReached) {
        screeningClock.add(screeningMaxDuration);
    } else {
        screeningClock.add(0.500000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var screen_outMaxDurationReached;
var screen_outMaxDuration;
var screen_outComponents;
function screen_outRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'screen_out' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    screen_outClock.reset(routineTimer.getTime());
    routineTimer.add(3.000000);
    screen_outMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from code_12
    if (passed_screening) {
        continueRoutine = false;
    }
    
    psychoJS.experiment.addData('screen_out.started', globalClock.getTime());
    screen_outMaxDuration = null
    // keep track of which components have finished
    screen_outComponents = [];
    screen_outComponents.push(text_12);
    
    screen_outComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function screen_outRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'screen_out' ---
    // get current time
    t = screen_outClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_12* updates
    if (t >= 0.0 && text_12.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_12.tStart = t;  // (not accounting for frame time here)
      text_12.frameNStart = frameN;  // exact frame index
      
      text_12.setAutoDraw(true);
    }
    
    
    // if text_12 is active this frame...
    if (text_12.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 3.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (text_12.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      text_12.tStop = t;  // not accounting for scr refresh
      text_12.frameNStop = frameN;  // exact frame index
      // update status
      text_12.status = PsychoJS.Status.FINISHED;
      text_12.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    screen_outComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function screen_outRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'screen_out' ---
    screen_outComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('screen_out.stopped', globalClock.getTime());
    // Run 'End Routine' code from code_12
    if (!passed_screening) {
        psychoJS.setRedirectUrls('https://app.prolific.com/submissions/complete?cc=C16X3OCV', '');
        psychoJS.quit({message: 'You do not meet the eligibility criteria. You will be redirected shortly.', isCompleted: true, showOK: false});
    }
    if (routineForceEnded) {
        routineTimer.reset();} else if (screen_outMaxDurationReached) {
        screen_outClock.add(screen_outMaxDuration);
    } else {
        screen_outClock.add(3.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var risk_to_main_bridgeMaxDurationReached;
var _key_resp_bridge_allKeys;
var risk_to_main_bridgeMaxDuration;
var risk_to_main_bridgeComponents;
function risk_to_main_bridgeRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot);
    t = 0;
    frameN = -1;
    continueRoutine = true;
    routineForceEnded = false;
    risk_to_main_bridgeClock.reset();
    routineTimer.reset();
    risk_to_main_bridgeMaxDurationReached = false;
    key_resp_bridge.keys = undefined;
    key_resp_bridge.rt = undefined;
    _key_resp_bridge_allKeys = [];
    psychoJS.experiment.addData('risk_to_main_bridge.started', globalClock.getTime());
    risk_to_main_bridgeMaxDuration = null;
    risk_to_main_bridgeComponents = [];
    risk_to_main_bridgeComponents.push(text_risk_bridge);
    risk_to_main_bridgeComponents.push(key_resp_bridge);
    for (const thisComponent of risk_to_main_bridgeComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}

function risk_to_main_bridgeRoutineEachFrame() {
  return async function () {
    t = risk_to_main_bridgeClock.getTime();
    frameN = frameN + 1;
    if (t >= 0.0 && text_risk_bridge.status === PsychoJS.Status.NOT_STARTED) {
      text_risk_bridge.tStart = t;
      text_risk_bridge.frameNStart = frameN;
      text_risk_bridge.setAutoDraw(true);
    }
    if (t >= 0.0 && key_resp_bridge.status === PsychoJS.Status.NOT_STARTED) {
      key_resp_bridge.tStart = t;
      key_resp_bridge.frameNStart = frameN;
      psychoJS.window.callOnFlip(function() { key_resp_bridge.clock.reset(); });
      psychoJS.window.callOnFlip(function() { key_resp_bridge.start(); });
      psychoJS.window.callOnFlip(function() { key_resp_bridge.clearEvents(); });
    }
    if (key_resp_bridge.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_bridge.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space',
        waitRelease: false
      });
      _key_resp_bridge_allKeys = _key_resp_bridge_allKeys.concat(theseKeys);
      if (_key_resp_bridge_allKeys.length > 0) {
        key_resp_bridge.keys = _key_resp_bridge_allKeys[_key_resp_bridge_allKeys.length - 1].name;
        key_resp_bridge.rt = _key_resp_bridge_allKeys[_key_resp_bridge_allKeys.length - 1].rt;
        key_resp_bridge.duration = _key_resp_bridge_allKeys[_key_resp_bridge_allKeys.length - 1].duration;
        continueRoutine = false;
      }
    }
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    if (!continueRoutine) {
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    continueRoutine = false;
    for (const thisComponent of risk_to_main_bridgeComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}

function risk_to_main_bridgeRoutineEnd(snapshot) {
  return async function () {
    for (const thisComponent of risk_to_main_bridgeComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('risk_to_main_bridge.stopped', globalClock.getTime());
    psychoJS.experiment.addData('key_resp_bridge.keys', key_resp_bridge.keys);
    if (typeof key_resp_bridge.keys !== 'undefined') {
      psychoJS.experiment.addData('key_resp_bridge.rt', key_resp_bridge.rt);
      routineTimer.reset();
    }
    key_resp_bridge.stop();
    routineTimer.reset();
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var IntroMaxDurationReached;
var _key_resp_intro_allKeys;
var IntroMaxDuration;
var IntroComponents;
function IntroRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Intro' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    IntroClock.reset();
    routineTimer.reset();
    IntroMaxDurationReached = false;
    // update component parameters for each repeat
    key_resp_intro.keys = undefined;
    key_resp_intro.rt = undefined;
    _key_resp_intro_allKeys = [];
    psychoJS.experiment.addData('Intro.started', globalClock.getTime());
    IntroMaxDuration = null
    // keep track of which components have finished
    IntroComponents = [];
    IntroComponents.push(text_intro);
    IntroComponents.push(key_resp_intro);
    
    IntroComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function IntroRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Intro' ---
    // get current time
    t = IntroClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_intro* updates
    if (t >= 0.0 && text_intro.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro.tStart = t;  // (not accounting for frame time here)
      text_intro.frameNStart = frameN;  // exact frame index
      
      text_intro.setAutoDraw(true);
    }
    
    
    // if text_intro is active this frame...
    if (text_intro.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_intro* updates
    if (t >= 0.0 && key_resp_intro.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_intro.tStart = t;  // (not accounting for frame time here)
      key_resp_intro.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_intro.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_intro.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_intro.clearEvents(); });
    }
    
    // if key_resp_intro is active this frame...
    if (key_resp_intro.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_intro.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_intro_allKeys = _key_resp_intro_allKeys.concat(theseKeys);
      if (_key_resp_intro_allKeys.length > 0) {
        key_resp_intro.keys = _key_resp_intro_allKeys[_key_resp_intro_allKeys.length - 1].name;  // just the last key pressed
        key_resp_intro.rt = _key_resp_intro_allKeys[_key_resp_intro_allKeys.length - 1].rt;
        key_resp_intro.duration = _key_resp_intro_allKeys[_key_resp_intro_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    IntroComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function IntroRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Intro' ---
    IntroComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Intro.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_intro.corr, level);
    }
    psychoJS.experiment.addData('key_resp_intro.keys', key_resp_intro.keys);
    if (typeof key_resp_intro.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_intro.rt', key_resp_intro.rt);
        psychoJS.experiment.addData('key_resp_intro.duration', key_resp_intro.duration);
        routineTimer.reset();
        }
    
    key_resp_intro.stop();
    // the Routine "Intro" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Intro_2MaxDurationReached;
var _key_resp_intro_2_allKeys;
var Intro_2MaxDuration;
var Intro_2Components;
function Intro_2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Intro_2' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Intro_2Clock.reset();
    routineTimer.reset();
    Intro_2MaxDurationReached = false;
    // update component parameters for each repeat
    horse_left_2.setImage((("task/stimuli/horses/" + color_dict[left_distr]) + ".png"));
    horse_right_2.setImage((("task/stimuli/horses/" + color_dict[right_distr]) + ".png"));
    shape1_img_intro.setPos([x_loc_shape_1, (- 0.3)]);
    shape1_img_intro.setImage((("task/stimuli/shapes/" + shape_1) + ".png"));
    shape2_img_intro.setPos([x_loc_shape_2, (- 0.3)]);
    shape2_img_intro.setImage((("task/stimuli/shapes/" + shape_2) + ".png"));
    shape3_img_intro.setPos([x_loc_shape_3, (- 0.3)]);
    shape3_img_intro.setImage((("task/stimuli/shapes/" + shape_3) + ".png"));
    shape4_img_intro.setPos([x_loc_shape_4, (- 0.3)]);
    shape4_img_intro.setImage((("task/stimuli/shapes/" + shape_4) + ".png"));
    key_resp_intro_2.keys = undefined;
    key_resp_intro_2.rt = undefined;
    _key_resp_intro_2_allKeys = [];
    psychoJS.experiment.addData('Intro_2.started', globalClock.getTime());
    Intro_2MaxDuration = null
    // keep track of which components have finished
    Intro_2Components = [];
    Intro_2Components.push(text_intro_2);
    Intro_2Components.push(horse_left_2);
    Intro_2Components.push(horse_right_2);
    Intro_2Components.push(shape1_img_intro);
    Intro_2Components.push(shape2_img_intro);
    Intro_2Components.push(shape3_img_intro);
    Intro_2Components.push(shape4_img_intro);
    Intro_2Components.push(key_resp_intro_2);
    
    Intro_2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function Intro_2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Intro_2' ---
    // get current time
    t = Intro_2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_intro_2* updates
    if (t >= 0.0 && text_intro_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_2.tStart = t;  // (not accounting for frame time here)
      text_intro_2.frameNStart = frameN;  // exact frame index
      
      text_intro_2.setAutoDraw(true);
    }
    
    
    // if text_intro_2 is active this frame...
    if (text_intro_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *horse_left_2* updates
    if (t >= 0.0 && horse_left_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_2.tStart = t;  // (not accounting for frame time here)
      horse_left_2.frameNStart = frameN;  // exact frame index
      
      horse_left_2.setAutoDraw(true);
    }
    
    
    // if horse_left_2 is active this frame...
    if (horse_left_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *horse_right_2* updates
    if (t >= 0.0 && horse_right_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_2.tStart = t;  // (not accounting for frame time here)
      horse_right_2.frameNStart = frameN;  // exact frame index
      
      horse_right_2.setAutoDraw(true);
    }
    
    
    // if horse_right_2 is active this frame...
    if (horse_right_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape1_img_intro* updates
    if (t >= 0.0 && shape1_img_intro.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_intro.tStart = t;  // (not accounting for frame time here)
      shape1_img_intro.frameNStart = frameN;  // exact frame index
      
      shape1_img_intro.setAutoDraw(true);
    }
    
    
    // if shape1_img_intro is active this frame...
    if (shape1_img_intro.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape2_img_intro* updates
    if (t >= 0.0 && shape2_img_intro.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_intro.tStart = t;  // (not accounting for frame time here)
      shape2_img_intro.frameNStart = frameN;  // exact frame index
      
      shape2_img_intro.setAutoDraw(true);
    }
    
    
    // if shape2_img_intro is active this frame...
    if (shape2_img_intro.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape3_img_intro* updates
    if (t >= 0.0 && shape3_img_intro.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_intro.tStart = t;  // (not accounting for frame time here)
      shape3_img_intro.frameNStart = frameN;  // exact frame index
      
      shape3_img_intro.setAutoDraw(true);
    }
    
    
    // if shape3_img_intro is active this frame...
    if (shape3_img_intro.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape4_img_intro* updates
    if (t >= 0.0 && shape4_img_intro.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_intro.tStart = t;  // (not accounting for frame time here)
      shape4_img_intro.frameNStart = frameN;  // exact frame index
      
      shape4_img_intro.setAutoDraw(true);
    }
    
    
    // if shape4_img_intro is active this frame...
    if (shape4_img_intro.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_intro_2* updates
    if (t >= 0.0 && key_resp_intro_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_intro_2.tStart = t;  // (not accounting for frame time here)
      key_resp_intro_2.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_intro_2.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_intro_2.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_intro_2.clearEvents(); });
    }
    
    // if key_resp_intro_2 is active this frame...
    if (key_resp_intro_2.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_intro_2.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_intro_2_allKeys = _key_resp_intro_2_allKeys.concat(theseKeys);
      if (_key_resp_intro_2_allKeys.length > 0) {
        key_resp_intro_2.keys = _key_resp_intro_2_allKeys[_key_resp_intro_2_allKeys.length - 1].name;  // just the last key pressed
        key_resp_intro_2.rt = _key_resp_intro_2_allKeys[_key_resp_intro_2_allKeys.length - 1].rt;
        key_resp_intro_2.duration = _key_resp_intro_2_allKeys[_key_resp_intro_2_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Intro_2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Intro_2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Intro_2' ---
    Intro_2Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Intro_2.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_intro_2.corr, level);
    }
    psychoJS.experiment.addData('key_resp_intro_2.keys', key_resp_intro_2.keys);
    if (typeof key_resp_intro_2.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_intro_2.rt', key_resp_intro_2.rt);
        psychoJS.experiment.addData('key_resp_intro_2.duration', key_resp_intro_2.duration);
        routineTimer.reset();
        }
    
    key_resp_intro_2.stop();
    // the Routine "Intro_2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Intro_dist1MaxDurationReached;
var opac_left;
var opac_right;
var _key_resp_intro_6_allKeys;
var Intro_dist1MaxDuration;
var Intro_dist1Components;
function Intro_dist1RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Intro_dist1' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Intro_dist1Clock.reset();
    routineTimer.reset();
    Intro_dist1MaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from adj_opac_1
    if ((location_dict[1] === "left")) {
        opac_left = 1;
        opac_right = 0;
    } else {
        opac_left = 0;
        opac_right = 1;
    }
    
    horse_left_15.setOpacity(opac_left);
    horse_left_15.setImage((("task/stimuli/horses/" + color_dict[left_distr]) + ".png"));
    key_resp_intro_6.keys = undefined;
    key_resp_intro_6.rt = undefined;
    _key_resp_intro_6_allKeys = [];
    text_intro_14.setText((((((((((("The " + shape_4) + " card is a strong indicator that the ") + color_dict[1]) + " horse is going to win. The ") + shape_3) + " card is also an indicator that the ") + color_dict[1]) + " horse is going to win, but is not as strong of an indicator as the ") + shape_4) + " card. Press the space key to continue."));
    horse_right_16.setOpacity(opac_right);
    horse_right_16.setImage((("task/stimuli/horses/" + color_dict[right_distr]) + ".png"));
    shape3_img_intro_new.setPos([x_loc_shape_3, (- 0.3)]);
    shape3_img_intro_new.setImage((("task/stimuli/shapes/" + shape_3) + ".png"));
    shape4_img_intro_new.setPos([x_loc_shape_4, (- 0.3)]);
    shape4_img_intro_new.setImage((("task/stimuli/shapes/" + shape_4) + ".png"));
    psychoJS.experiment.addData('Intro_dist1.started', globalClock.getTime());
    Intro_dist1MaxDuration = null
    // keep track of which components have finished
    Intro_dist1Components = [];
    Intro_dist1Components.push(horse_left_15);
    Intro_dist1Components.push(key_resp_intro_6);
    Intro_dist1Components.push(text_intro_14);
    Intro_dist1Components.push(horse_right_16);
    Intro_dist1Components.push(shape3_img_intro_new);
    Intro_dist1Components.push(shape4_img_intro_new);
    
    Intro_dist1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function Intro_dist1RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Intro_dist1' ---
    // get current time
    t = Intro_dist1Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *horse_left_15* updates
    if (t >= 0.0 && horse_left_15.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_15.tStart = t;  // (not accounting for frame time here)
      horse_left_15.frameNStart = frameN;  // exact frame index
      
      horse_left_15.setAutoDraw(true);
    }
    
    
    // if horse_left_15 is active this frame...
    if (horse_left_15.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_intro_6* updates
    if (t >= 0.0 && key_resp_intro_6.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_intro_6.tStart = t;  // (not accounting for frame time here)
      key_resp_intro_6.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_intro_6.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_intro_6.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_intro_6.clearEvents(); });
    }
    
    // if key_resp_intro_6 is active this frame...
    if (key_resp_intro_6.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_intro_6.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_intro_6_allKeys = _key_resp_intro_6_allKeys.concat(theseKeys);
      if (_key_resp_intro_6_allKeys.length > 0) {
        key_resp_intro_6.keys = _key_resp_intro_6_allKeys[_key_resp_intro_6_allKeys.length - 1].name;  // just the last key pressed
        key_resp_intro_6.rt = _key_resp_intro_6_allKeys[_key_resp_intro_6_allKeys.length - 1].rt;
        key_resp_intro_6.duration = _key_resp_intro_6_allKeys[_key_resp_intro_6_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *text_intro_14* updates
    if (t >= 0.0 && text_intro_14.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_14.tStart = t;  // (not accounting for frame time here)
      text_intro_14.frameNStart = frameN;  // exact frame index
      
      text_intro_14.setAutoDraw(true);
    }
    
    
    // if text_intro_14 is active this frame...
    if (text_intro_14.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *horse_right_16* updates
    if (t >= 0.0 && horse_right_16.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_16.tStart = t;  // (not accounting for frame time here)
      horse_right_16.frameNStart = frameN;  // exact frame index
      
      horse_right_16.setAutoDraw(true);
    }
    
    
    // if horse_right_16 is active this frame...
    if (horse_right_16.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape3_img_intro_new* updates
    if (t >= 0.0 && shape3_img_intro_new.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_intro_new.tStart = t;  // (not accounting for frame time here)
      shape3_img_intro_new.frameNStart = frameN;  // exact frame index
      
      shape3_img_intro_new.setAutoDraw(true);
    }
    
    
    // if shape3_img_intro_new is active this frame...
    if (shape3_img_intro_new.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape4_img_intro_new* updates
    if (t >= 0.0 && shape4_img_intro_new.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_intro_new.tStart = t;  // (not accounting for frame time here)
      shape4_img_intro_new.frameNStart = frameN;  // exact frame index
      
      shape4_img_intro_new.setAutoDraw(true);
    }
    
    
    // if shape4_img_intro_new is active this frame...
    if (shape4_img_intro_new.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Intro_dist1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Intro_dist1RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Intro_dist1' ---
    Intro_dist1Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Intro_dist1.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_intro_6.corr, level);
    }
    psychoJS.experiment.addData('key_resp_intro_6.keys', key_resp_intro_6.keys);
    if (typeof key_resp_intro_6.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_intro_6.rt', key_resp_intro_6.rt);
        psychoJS.experiment.addData('key_resp_intro_6.duration', key_resp_intro_6.duration);
        routineTimer.reset();
        }
    
    key_resp_intro_6.stop();
    // the Routine "Intro_dist1" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Intro_dist2MaxDurationReached;
var _key_resp_intro_7_allKeys;
var Intro_dist2MaxDuration;
var Intro_dist2Components;
function Intro_dist2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Intro_dist2' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Intro_dist2Clock.reset();
    routineTimer.reset();
    Intro_dist2MaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from adj_opac
    if ((location_dict[2] === "left")) {
        opac_left = 1;
        opac_right = 0;
    } else {
        opac_left = 0;
        opac_right = 1;
    }
    
    horse_right_15.setOpacity(opac_right);
    horse_right_15.setImage((("task/stimuli/horses/" + color_dict[right_distr]) + ".png"));
    key_resp_intro_7.keys = undefined;
    key_resp_intro_7.rt = undefined;
    _key_resp_intro_7_allKeys = [];
    text_intro_15.setText((((((((((("The " + shape_1) + " card is a strong indicator that the ") + color_dict[2]) + " horse is going to win. The ") + shape_2) + " card is also an indicator that the ") + color_dict[2]) + " horse is going to win, but is not as strong of an indicator as the ") + shape_1) + " card. Press the space key to continue."));
    horse_left_16.setOpacity(opac_left);
    horse_left_16.setImage((("task/stimuli/horses/" + color_dict[left_distr]) + ".png"));
    shape1_img_intro_new.setPos([x_loc_shape_1, (- 0.3)]);
    shape1_img_intro_new.setImage((("task/stimuli/shapes/" + shape_1) + ".png"));
    shape2_img_intro_new.setPos([x_loc_shape_2, (- 0.3)]);
    shape2_img_intro_new.setImage((("task/stimuli/shapes/" + shape_2) + ".png"));
    psychoJS.experiment.addData('Intro_dist2.started', globalClock.getTime());
    Intro_dist2MaxDuration = null
    // keep track of which components have finished
    Intro_dist2Components = [];
    Intro_dist2Components.push(horse_right_15);
    Intro_dist2Components.push(key_resp_intro_7);
    Intro_dist2Components.push(text_intro_15);
    Intro_dist2Components.push(horse_left_16);
    Intro_dist2Components.push(shape1_img_intro_new);
    Intro_dist2Components.push(shape2_img_intro_new);
    
    Intro_dist2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function Intro_dist2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Intro_dist2' ---
    // get current time
    t = Intro_dist2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *horse_right_15* updates
    if (t >= 0.0 && horse_right_15.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_15.tStart = t;  // (not accounting for frame time here)
      horse_right_15.frameNStart = frameN;  // exact frame index
      
      horse_right_15.setAutoDraw(true);
    }
    
    
    // if horse_right_15 is active this frame...
    if (horse_right_15.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_intro_7* updates
    if (t >= 0.0 && key_resp_intro_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_intro_7.tStart = t;  // (not accounting for frame time here)
      key_resp_intro_7.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_intro_7.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_intro_7.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_intro_7.clearEvents(); });
    }
    
    // if key_resp_intro_7 is active this frame...
    if (key_resp_intro_7.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_intro_7.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_intro_7_allKeys = _key_resp_intro_7_allKeys.concat(theseKeys);
      if (_key_resp_intro_7_allKeys.length > 0) {
        key_resp_intro_7.keys = _key_resp_intro_7_allKeys[_key_resp_intro_7_allKeys.length - 1].name;  // just the last key pressed
        key_resp_intro_7.rt = _key_resp_intro_7_allKeys[_key_resp_intro_7_allKeys.length - 1].rt;
        key_resp_intro_7.duration = _key_resp_intro_7_allKeys[_key_resp_intro_7_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *text_intro_15* updates
    if (t >= 0.0 && text_intro_15.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_15.tStart = t;  // (not accounting for frame time here)
      text_intro_15.frameNStart = frameN;  // exact frame index
      
      text_intro_15.setAutoDraw(true);
    }
    
    
    // if text_intro_15 is active this frame...
    if (text_intro_15.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *horse_left_16* updates
    if (t >= 0.0 && horse_left_16.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_16.tStart = t;  // (not accounting for frame time here)
      horse_left_16.frameNStart = frameN;  // exact frame index
      
      horse_left_16.setAutoDraw(true);
    }
    
    
    // if horse_left_16 is active this frame...
    if (horse_left_16.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape1_img_intro_new* updates
    if (t >= 0.0 && shape1_img_intro_new.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_intro_new.tStart = t;  // (not accounting for frame time here)
      shape1_img_intro_new.frameNStart = frameN;  // exact frame index
      
      shape1_img_intro_new.setAutoDraw(true);
    }
    
    
    // if shape1_img_intro_new is active this frame...
    if (shape1_img_intro_new.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape2_img_intro_new* updates
    if (t >= 0.0 && shape2_img_intro_new.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_intro_new.tStart = t;  // (not accounting for frame time here)
      shape2_img_intro_new.frameNStart = frameN;  // exact frame index
      
      shape2_img_intro_new.setAutoDraw(true);
    }
    
    
    // if shape2_img_intro_new is active this frame...
    if (shape2_img_intro_new.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Intro_dist2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Intro_dist2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Intro_dist2' ---
    Intro_dist2Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Intro_dist2.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_intro_7.corr, level);
    }
    psychoJS.experiment.addData('key_resp_intro_7.keys', key_resp_intro_7.keys);
    if (typeof key_resp_intro_7.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_intro_7.rt', key_resp_intro_7.rt);
        psychoJS.experiment.addData('key_resp_intro_7.duration', key_resp_intro_7.duration);
        routineTimer.reset();
        }
    
    key_resp_intro_7.stop();
    // the Routine "Intro_dist2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Intro_4MaxDurationReached;
var _key_resp_demo_allKeys;
var x_pos_demo_response;
var x_pos_demo_medal;
var x_pos_demo_flipped;
var Intro_4MaxDuration;
var Intro_4Components;
function Intro_4RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Intro_4' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Intro_4Clock.reset();
    routineTimer.reset();
    Intro_4MaxDurationReached = false;
    // update component parameters for each repeat
    horse_left_10.setImage((("task/stimuli/horses/" + color_dict[left_distr]) + ".png"));
    horse_right_10.setImage((("task/stimuli/horses/" + color_dict[right_distr]) + ".png"));
    key_resp_demo.keys = undefined;
    key_resp_demo.rt = undefined;
    _key_resp_demo_allKeys = [];
    shape1_img_demo.setPos([place1[0], place1[1]]);
    shape1_img_demo.setSize([size[0], size[1]]);
    shape1_img_demo.setImage((("task/stimuli/shapes/" + shape_2) + ".png"));
    shape2_img_demo.setPos([place2[0], place2[1]]);
    shape2_img_demo.setSize([size[0], size[1]]);
    shape2_img_demo.setImage((("task/stimuli/shapes/" + shape_3) + ".png"));
    shape3_img_demo.setPos([place3[0], place3[1]]);
    shape3_img_demo.setSize([size[0], size[1]]);
    shape3_img_demo.setImage((("task/stimuli/shapes/" + shape_1) + ".png"));
    shape4_img_demo.setPos([place4[0], place4[1]]);
    shape4_img_demo.setSize([size[0], size[1]]);
    shape4_img_demo.setImage((("task/stimuli/shapes/" + shape_1) + ".png"));
    shape5_img_demo.setPos([place5[0], place5[1]]);
    shape5_img_demo.setSize([size[0], size[1]]);
    shape5_img_demo.setImage((("task/stimuli/shapes/" + shape_2) + ".png"));
    // Run 'Begin Routine' code from demo_response
    x_pos_demo_response = 0;
    if ((location_dict[2] === "left")) {
        x_pos_demo_medal = (- 0.6);
        x_pos_demo_flipped = 0.6;
    } else {
        x_pos_demo_medal = 0.6;
        x_pos_demo_flipped = (- 0.6);
    }
    
    psychoJS.experiment.addData('Intro_4.started', globalClock.getTime());
    Intro_4MaxDuration = null
    // keep track of which components have finished
    Intro_4Components = [];
    Intro_4Components.push(text_intro_5);
    Intro_4Components.push(horse_left_10);
    Intro_4Components.push(horse_right_10);
    Intro_4Components.push(key_resp_demo);
    Intro_4Components.push(shape1_img_demo);
    Intro_4Components.push(shape2_img_demo);
    Intro_4Components.push(shape3_img_demo);
    Intro_4Components.push(shape4_img_demo);
    Intro_4Components.push(shape5_img_demo);
    Intro_4Components.push(text_intro_7);
    
    Intro_4Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function Intro_4RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Intro_4' ---
    // get current time
    t = Intro_4Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_intro_5* updates
    if (t >= 0.0 && text_intro_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_5.tStart = t;  // (not accounting for frame time here)
      text_intro_5.frameNStart = frameN;  // exact frame index
      
      text_intro_5.setAutoDraw(true);
    }
    
    
    // if text_intro_5 is active this frame...
    if (text_intro_5.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *horse_left_10* updates
    if (t >= 0.0 && horse_left_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_10.tStart = t;  // (not accounting for frame time here)
      horse_left_10.frameNStart = frameN;  // exact frame index
      
      horse_left_10.setAutoDraw(true);
    }
    
    
    // if horse_left_10 is active this frame...
    if (horse_left_10.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *horse_right_10* updates
    if (t >= 0.0 && horse_right_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_10.tStart = t;  // (not accounting for frame time here)
      horse_right_10.frameNStart = frameN;  // exact frame index
      
      horse_right_10.setAutoDraw(true);
    }
    
    
    // if horse_right_10 is active this frame...
    if (horse_right_10.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_demo* updates
    if (t >= 0.0 && key_resp_demo.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_demo.tStart = t;  // (not accounting for frame time here)
      key_resp_demo.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_demo.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_demo.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_demo.clearEvents(); });
    }
    
    // if key_resp_demo is active this frame...
    if (key_resp_demo.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_demo.getKeys({
        keyList: typeof ['left','right'] === 'string' ? [['left','right']] : ['left','right'], 
        waitRelease: false
      });
      _key_resp_demo_allKeys = _key_resp_demo_allKeys.concat(theseKeys);
      if (_key_resp_demo_allKeys.length > 0) {
        key_resp_demo.keys = _key_resp_demo_allKeys[_key_resp_demo_allKeys.length - 1].name;  // just the last key pressed
        key_resp_demo.rt = _key_resp_demo_allKeys[_key_resp_demo_allKeys.length - 1].rt;
        key_resp_demo.duration = _key_resp_demo_allKeys[_key_resp_demo_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *shape1_img_demo* updates
    if (t >= 0.0 && shape1_img_demo.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_demo.tStart = t;  // (not accounting for frame time here)
      shape1_img_demo.frameNStart = frameN;  // exact frame index
      
      shape1_img_demo.setAutoDraw(true);
    }
    
    
    // if shape1_img_demo is active this frame...
    if (shape1_img_demo.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape2_img_demo* updates
    if (t >= 0.0 && shape2_img_demo.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_demo.tStart = t;  // (not accounting for frame time here)
      shape2_img_demo.frameNStart = frameN;  // exact frame index
      
      shape2_img_demo.setAutoDraw(true);
    }
    
    
    // if shape2_img_demo is active this frame...
    if (shape2_img_demo.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape3_img_demo* updates
    if (t >= 0.0 && shape3_img_demo.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_demo.tStart = t;  // (not accounting for frame time here)
      shape3_img_demo.frameNStart = frameN;  // exact frame index
      
      shape3_img_demo.setAutoDraw(true);
    }
    
    
    // if shape3_img_demo is active this frame...
    if (shape3_img_demo.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape4_img_demo* updates
    if (t >= 0.0 && shape4_img_demo.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_demo.tStart = t;  // (not accounting for frame time here)
      shape4_img_demo.frameNStart = frameN;  // exact frame index
      
      shape4_img_demo.setAutoDraw(true);
    }
    
    
    // if shape4_img_demo is active this frame...
    if (shape4_img_demo.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape5_img_demo* updates
    if (t >= 0.0 && shape5_img_demo.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_demo.tStart = t;  // (not accounting for frame time here)
      shape5_img_demo.frameNStart = frameN;  // exact frame index
      
      shape5_img_demo.setAutoDraw(true);
    }
    
    
    // if shape5_img_demo is active this frame...
    if (shape5_img_demo.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *text_intro_7* updates
    if (t >= 0.0 && text_intro_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_7.tStart = t;  // (not accounting for frame time here)
      text_intro_7.frameNStart = frameN;  // exact frame index
      
      text_intro_7.setAutoDraw(true);
    }
    
    
    // if text_intro_7 is active this frame...
    if (text_intro_7.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Intro_4Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Intro_4RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Intro_4' ---
    Intro_4Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Intro_4.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_demo.corr, level);
    }
    psychoJS.experiment.addData('key_resp_demo.keys', key_resp_demo.keys);
    if (typeof key_resp_demo.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_demo.rt', key_resp_demo.rt);
        psychoJS.experiment.addData('key_resp_demo.duration', key_resp_demo.duration);
        routineTimer.reset();
        }
    
    key_resp_demo.stop();
    // Run 'End Routine' code from demo_response
    if ((key_resp_demo.keys === "left")) {
        x_pos_demo_response = (- 0.6);
    } else {
        x_pos_demo_response = 0.6;
    }
    
    // the Routine "Intro_4" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Intro_5MaxDurationReached;
var _key_resp_allKeys;
var Intro_5MaxDuration;
var Intro_5Components;
function Intro_5RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Intro_5' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Intro_5Clock.reset();
    routineTimer.reset();
    Intro_5MaxDurationReached = false;
    // update component parameters for each repeat
    horse_left_11.setImage((("task/stimuli/horses/" + color_dict[left_distr]) + ".png"));
    shape1_img_demo_2.setPos([place1[0], place1[1]]);
    shape1_img_demo_2.setSize([size[0], size[1]]);
    shape1_img_demo_2.setImage((("task/stimuli/shapes/" + shape_2) + ".png"));
    shape2_img_demo_2.setPos([place2[0], place2[1]]);
    shape2_img_demo_2.setSize([size[0], size[1]]);
    shape2_img_demo_2.setImage((("task/stimuli/shapes/" + shape_3) + ".png"));
    shape3_img_demo_2.setPos([place3[0], place3[1]]);
    shape3_img_demo_2.setSize([size[0], size[1]]);
    shape3_img_demo_2.setImage((("task/stimuli/shapes/" + shape_1) + ".png"));
    shape4_img_demo_2.setPos([place4[0], place4[1]]);
    shape4_img_demo_2.setSize([size[0], size[1]]);
    shape4_img_demo_2.setImage((("task/stimuli/shapes/" + shape_1) + ".png"));
    shape5_img_demo_2.setPos([place5[0], place5[1]]);
    shape5_img_demo_2.setSize([size[0], size[1]]);
    shape5_img_demo_2.setImage((("task/stimuli/shapes/" + shape_2) + ".png"));
    response_indicator_5.setOpacity(1.0);
    response_indicator_5.setPos([x_pos_demo_response, (- 0.2)]);
    key_resp.keys = undefined;
    key_resp.rt = undefined;
    _key_resp_allKeys = [];
    psychoJS.experiment.addData('Intro_5.started', globalClock.getTime());
    Intro_5MaxDuration = null
    // keep track of which components have finished
    Intro_5Components = [];
    Intro_5Components.push(horse_left_11);
    Intro_5Components.push(horse_right_11);
    Intro_5Components.push(shape1_img_demo_2);
    Intro_5Components.push(shape2_img_demo_2);
    Intro_5Components.push(shape3_img_demo_2);
    Intro_5Components.push(shape4_img_demo_2);
    Intro_5Components.push(shape5_img_demo_2);
    Intro_5Components.push(response_indicator_5);
    Intro_5Components.push(text_intro_6);
    Intro_5Components.push(key_resp);
    Intro_5Components.push(text_intro_13);
    
    Intro_5Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function Intro_5RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Intro_5' ---
    // get current time
    t = Intro_5Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *horse_left_11* updates
    if (t >= 0.0 && horse_left_11.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_11.tStart = t;  // (not accounting for frame time here)
      horse_left_11.frameNStart = frameN;  // exact frame index
      
      horse_left_11.setAutoDraw(true);
    }
    
    
    // if horse_left_11 is active this frame...
    if (horse_left_11.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *horse_right_11* updates
    if (t >= 0.0 && horse_right_11.status === PsychoJS.Status.NOT_STARTED) {
      // update params
      horse_right_11.setImage((("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), false);
      // keep track of start time/frame for later
      horse_right_11.tStart = t;  // (not accounting for frame time here)
      horse_right_11.frameNStart = frameN;  // exact frame index
      
      horse_right_11.setAutoDraw(true);
    }
    
    
    // if horse_right_11 is active this frame...
    if (horse_right_11.status === PsychoJS.Status.STARTED) {
      // update params
      horse_right_11.setImage((("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), false);
    }
    
    
    // *shape1_img_demo_2* updates
    if (t >= 0.0 && shape1_img_demo_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_demo_2.tStart = t;  // (not accounting for frame time here)
      shape1_img_demo_2.frameNStart = frameN;  // exact frame index
      
      shape1_img_demo_2.setAutoDraw(true);
    }
    
    
    // if shape1_img_demo_2 is active this frame...
    if (shape1_img_demo_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape2_img_demo_2* updates
    if (t >= 0.0 && shape2_img_demo_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_demo_2.tStart = t;  // (not accounting for frame time here)
      shape2_img_demo_2.frameNStart = frameN;  // exact frame index
      
      shape2_img_demo_2.setAutoDraw(true);
    }
    
    
    // if shape2_img_demo_2 is active this frame...
    if (shape2_img_demo_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape3_img_demo_2* updates
    if (t >= 0.0 && shape3_img_demo_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_demo_2.tStart = t;  // (not accounting for frame time here)
      shape3_img_demo_2.frameNStart = frameN;  // exact frame index
      
      shape3_img_demo_2.setAutoDraw(true);
    }
    
    
    // if shape3_img_demo_2 is active this frame...
    if (shape3_img_demo_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape4_img_demo_2* updates
    if (t >= 0.0 && shape4_img_demo_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_demo_2.tStart = t;  // (not accounting for frame time here)
      shape4_img_demo_2.frameNStart = frameN;  // exact frame index
      
      shape4_img_demo_2.setAutoDraw(true);
    }
    
    
    // if shape4_img_demo_2 is active this frame...
    if (shape4_img_demo_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape5_img_demo_2* updates
    if (t >= 0.0 && shape5_img_demo_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_demo_2.tStart = t;  // (not accounting for frame time here)
      shape5_img_demo_2.frameNStart = frameN;  // exact frame index
      
      shape5_img_demo_2.setAutoDraw(true);
    }
    
    
    // if shape5_img_demo_2 is active this frame...
    if (shape5_img_demo_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *response_indicator_5* updates
    if (t >= 0.0 && response_indicator_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      response_indicator_5.tStart = t;  // (not accounting for frame time here)
      response_indicator_5.frameNStart = frameN;  // exact frame index
      
      response_indicator_5.setAutoDraw(true);
    }
    
    
    // if response_indicator_5 is active this frame...
    if (response_indicator_5.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *text_intro_6* updates
    if (t >= 0.0 && text_intro_6.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_6.tStart = t;  // (not accounting for frame time here)
      text_intro_6.frameNStart = frameN;  // exact frame index
      
      text_intro_6.setAutoDraw(true);
    }
    
    
    // if text_intro_6 is active this frame...
    if (text_intro_6.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp* updates
    if (t >= 0.0 && key_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp.tStart = t;  // (not accounting for frame time here)
      key_resp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp.clearEvents(); });
    }
    
    // if key_resp is active this frame...
    if (key_resp.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_allKeys = _key_resp_allKeys.concat(theseKeys);
      if (_key_resp_allKeys.length > 0) {
        key_resp.keys = _key_resp_allKeys[_key_resp_allKeys.length - 1].name;  // just the last key pressed
        key_resp.rt = _key_resp_allKeys[_key_resp_allKeys.length - 1].rt;
        key_resp.duration = _key_resp_allKeys[_key_resp_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *text_intro_13* updates
    if (t >= 0.0 && text_intro_13.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_13.tStart = t;  // (not accounting for frame time here)
      text_intro_13.frameNStart = frameN;  // exact frame index
      
      text_intro_13.setAutoDraw(true);
    }
    
    
    // if text_intro_13 is active this frame...
    if (text_intro_13.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Intro_5Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Intro_5RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Intro_5' ---
    Intro_5Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Intro_5.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp.corr, level);
    }
    psychoJS.experiment.addData('key_resp.keys', key_resp.keys);
    if (typeof key_resp.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp.rt', key_resp.rt);
        psychoJS.experiment.addData('key_resp.duration', key_resp.duration);
        routineTimer.reset();
        }
    
    key_resp.stop();
    // the Routine "Intro_5" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Intro_8MaxDurationReached;
var _key_resp_13_allKeys;
var Intro_8MaxDuration;
var Intro_8Components;
function Intro_8RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Intro_8' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Intro_8Clock.reset();
    routineTimer.reset();
    Intro_8MaxDurationReached = false;
    // update component parameters for each repeat
    horse_left_40.setImage((("task/stimuli/horses/" + color_dict[left_distr]) + ".png"));
    horse_right_40.setImage((("task/stimuli/horses/" + color_dict[right_distr]) + ".png"));
    shape1_img_demo_10.setPos([place1[0], place1[1]]);
    shape1_img_demo_10.setSize([size[0], size[1]]);
    shape1_img_demo_10.setImage((("task/stimuli/shapes/" + shape_2) + ".png"));
    shape2_img_demo_10.setPos([place2[0], place2[1]]);
    shape2_img_demo_10.setSize([size[0], size[1]]);
    shape2_img_demo_10.setImage((("task/stimuli/shapes/" + shape_3) + ".png"));
    shape3_img_demo_10.setPos([place3[0], place3[1]]);
    shape3_img_demo_10.setSize([size[0], size[1]]);
    shape3_img_demo_10.setImage((("task/stimuli/shapes/" + shape_1) + ".png"));
    shape4_img_demo_10.setPos([place4[0], place4[1]]);
    shape4_img_demo_10.setSize([size[0], size[1]]);
    shape4_img_demo_10.setImage((("task/stimuli/shapes/" + shape_1) + ".png"));
    shape5_img_demo_10.setPos([place5[0], place5[1]]);
    shape5_img_demo_10.setSize([size[0], size[1]]);
    shape5_img_demo_10.setImage((("task/stimuli/shapes/" + shape_2) + ".png"));
    text_intro_12.setText((((("For example, this set of cards provides a lot of evidence that the " + color_dict[2]) + " horse will win. More often than not, the ") + color_dict[2]) + " horse will win when you see these cards."));
    key_resp_13.keys = undefined;
    key_resp_13.rt = undefined;
    _key_resp_13_allKeys = [];
    response_indicator_19.setOpacity(1.0);
    response_indicator_19.setPos([x_pos_demo_response, (- 0.2)]);
    psychoJS.experiment.addData('Intro_8.started', globalClock.getTime());
    Intro_8MaxDuration = null
    // keep track of which components have finished
    Intro_8Components = [];
    Intro_8Components.push(horse_left_40);
    Intro_8Components.push(horse_right_40);
    Intro_8Components.push(shape1_img_demo_10);
    Intro_8Components.push(shape2_img_demo_10);
    Intro_8Components.push(shape3_img_demo_10);
    Intro_8Components.push(shape4_img_demo_10);
    Intro_8Components.push(shape5_img_demo_10);
    Intro_8Components.push(text_intro_12);
    Intro_8Components.push(text_intro_24);
    Intro_8Components.push(key_resp_13);
    Intro_8Components.push(response_indicator_19);
    
    Intro_8Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function Intro_8RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Intro_8' ---
    // get current time
    t = Intro_8Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *horse_left_40* updates
    if (t >= 0.0 && horse_left_40.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_40.tStart = t;  // (not accounting for frame time here)
      horse_left_40.frameNStart = frameN;  // exact frame index
      
      horse_left_40.setAutoDraw(true);
    }
    
    
    // if horse_left_40 is active this frame...
    if (horse_left_40.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *horse_right_40* updates
    if (t >= 0.0 && horse_right_40.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_40.tStart = t;  // (not accounting for frame time here)
      horse_right_40.frameNStart = frameN;  // exact frame index
      
      horse_right_40.setAutoDraw(true);
    }
    
    
    // if horse_right_40 is active this frame...
    if (horse_right_40.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape1_img_demo_10* updates
    if (t >= 0.0 && shape1_img_demo_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_demo_10.tStart = t;  // (not accounting for frame time here)
      shape1_img_demo_10.frameNStart = frameN;  // exact frame index
      
      shape1_img_demo_10.setAutoDraw(true);
    }
    
    
    // if shape1_img_demo_10 is active this frame...
    if (shape1_img_demo_10.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape2_img_demo_10* updates
    if (t >= 0.0 && shape2_img_demo_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_demo_10.tStart = t;  // (not accounting for frame time here)
      shape2_img_demo_10.frameNStart = frameN;  // exact frame index
      
      shape2_img_demo_10.setAutoDraw(true);
    }
    
    
    // if shape2_img_demo_10 is active this frame...
    if (shape2_img_demo_10.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape3_img_demo_10* updates
    if (t >= 0.0 && shape3_img_demo_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_demo_10.tStart = t;  // (not accounting for frame time here)
      shape3_img_demo_10.frameNStart = frameN;  // exact frame index
      
      shape3_img_demo_10.setAutoDraw(true);
    }
    
    
    // if shape3_img_demo_10 is active this frame...
    if (shape3_img_demo_10.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape4_img_demo_10* updates
    if (t >= 0.0 && shape4_img_demo_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_demo_10.tStart = t;  // (not accounting for frame time here)
      shape4_img_demo_10.frameNStart = frameN;  // exact frame index
      
      shape4_img_demo_10.setAutoDraw(true);
    }
    
    
    // if shape4_img_demo_10 is active this frame...
    if (shape4_img_demo_10.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape5_img_demo_10* updates
    if (t >= 0.0 && shape5_img_demo_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_demo_10.tStart = t;  // (not accounting for frame time here)
      shape5_img_demo_10.frameNStart = frameN;  // exact frame index
      
      shape5_img_demo_10.setAutoDraw(true);
    }
    
    
    // if shape5_img_demo_10 is active this frame...
    if (shape5_img_demo_10.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *text_intro_12* updates
    if (t >= 0.0 && text_intro_12.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_12.tStart = t;  // (not accounting for frame time here)
      text_intro_12.frameNStart = frameN;  // exact frame index
      
      text_intro_12.setAutoDraw(true);
    }
    
    
    // if text_intro_12 is active this frame...
    if (text_intro_12.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *text_intro_24* updates
    if (t >= 0.0 && text_intro_24.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_24.tStart = t;  // (not accounting for frame time here)
      text_intro_24.frameNStart = frameN;  // exact frame index
      
      text_intro_24.setAutoDraw(true);
    }
    
    
    // if text_intro_24 is active this frame...
    if (text_intro_24.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_13* updates
    if (t >= 0.0 && key_resp_13.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_13.tStart = t;  // (not accounting for frame time here)
      key_resp_13.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_13.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_13.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_13.clearEvents(); });
    }
    
    // if key_resp_13 is active this frame...
    if (key_resp_13.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_13.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_13_allKeys = _key_resp_13_allKeys.concat(theseKeys);
      if (_key_resp_13_allKeys.length > 0) {
        key_resp_13.keys = _key_resp_13_allKeys[_key_resp_13_allKeys.length - 1].name;  // just the last key pressed
        key_resp_13.rt = _key_resp_13_allKeys[_key_resp_13_allKeys.length - 1].rt;
        key_resp_13.duration = _key_resp_13_allKeys[_key_resp_13_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *response_indicator_19* updates
    if (t >= 0.0 && response_indicator_19.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      response_indicator_19.tStart = t;  // (not accounting for frame time here)
      response_indicator_19.frameNStart = frameN;  // exact frame index
      
      response_indicator_19.setAutoDraw(true);
    }
    
    
    // if response_indicator_19 is active this frame...
    if (response_indicator_19.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Intro_8Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Intro_8RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Intro_8' ---
    Intro_8Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Intro_8.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_13.corr, level);
    }
    psychoJS.experiment.addData('key_resp_13.keys', key_resp_13.keys);
    if (typeof key_resp_13.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_13.rt', key_resp_13.rt);
        psychoJS.experiment.addData('key_resp_13.duration', key_resp_13.duration);
        routineTimer.reset();
        }
    
    key_resp_13.stop();
    // the Routine "Intro_8" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Intro_9MaxDurationReached;
var _key_resp_15_allKeys;
var Intro_9MaxDuration;
var Intro_9Components;
function Intro_9RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Intro_9' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Intro_9Clock.reset();
    routineTimer.reset();
    Intro_9MaxDurationReached = false;
    // update component parameters for each repeat
    horse_left_42.setImage((("task/stimuli/horses/" + color_dict[left_distr]) + ".png"));
    horse_right_42.setImage((("task/stimuli/horses/" + color_dict[right_distr]) + ".png"));
    shape1_img_demo_12.setPos([place1[0], place1[1]]);
    shape1_img_demo_12.setSize([size[0], size[1]]);
    shape1_img_demo_12.setImage((("task/stimuli/shapes/" + shape_2) + ".png"));
    shape2_img_demo_12.setPos([place2[0], place2[1]]);
    shape2_img_demo_12.setSize([size[0], size[1]]);
    shape2_img_demo_12.setImage((("task/stimuli/shapes/" + shape_3) + ".png"));
    shape3_img_demo_12.setPos([place3[0], place3[1]]);
    shape3_img_demo_12.setSize([size[0], size[1]]);
    shape3_img_demo_12.setImage((("task/stimuli/shapes/" + shape_1) + ".png"));
    shape4_img_demo_12.setPos([place4[0], place4[1]]);
    shape4_img_demo_12.setSize([size[0], size[1]]);
    shape4_img_demo_12.setImage((("task/stimuli/shapes/" + shape_1) + ".png"));
    shape5_img_demo_12.setPos([place5[0], place5[1]]);
    shape5_img_demo_12.setSize([size[0], size[1]]);
    shape5_img_demo_12.setImage((("task/stimuli/shapes/" + shape_2) + ".png"));
    text_intro_17.setText((("However, sometimes the " + color_dict[1]) + " horse will win by chance when you see these cards."));
    key_resp_15.keys = undefined;
    key_resp_15.rt = undefined;
    _key_resp_15_allKeys = [];
    psychoJS.experiment.addData('Intro_9.started', globalClock.getTime());
    Intro_9MaxDuration = null
    // keep track of which components have finished
    Intro_9Components = [];
    Intro_9Components.push(horse_left_42);
    Intro_9Components.push(horse_right_42);
    Intro_9Components.push(shape1_img_demo_12);
    Intro_9Components.push(shape2_img_demo_12);
    Intro_9Components.push(shape3_img_demo_12);
    Intro_9Components.push(shape4_img_demo_12);
    Intro_9Components.push(shape5_img_demo_12);
    Intro_9Components.push(text_intro_17);
    Intro_9Components.push(text_intro_41);
    Intro_9Components.push(key_resp_15);
    
    Intro_9Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function Intro_9RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Intro_9' ---
    // get current time
    t = Intro_9Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *horse_left_42* updates
    if (t >= 0.0 && horse_left_42.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_42.tStart = t;  // (not accounting for frame time here)
      horse_left_42.frameNStart = frameN;  // exact frame index
      
      horse_left_42.setAutoDraw(true);
    }
    
    
    // if horse_left_42 is active this frame...
    if (horse_left_42.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *horse_right_42* updates
    if (t >= 0.0 && horse_right_42.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_42.tStart = t;  // (not accounting for frame time here)
      horse_right_42.frameNStart = frameN;  // exact frame index
      
      horse_right_42.setAutoDraw(true);
    }
    
    
    // if horse_right_42 is active this frame...
    if (horse_right_42.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape1_img_demo_12* updates
    if (t >= 0.0 && shape1_img_demo_12.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_demo_12.tStart = t;  // (not accounting for frame time here)
      shape1_img_demo_12.frameNStart = frameN;  // exact frame index
      
      shape1_img_demo_12.setAutoDraw(true);
    }
    
    
    // if shape1_img_demo_12 is active this frame...
    if (shape1_img_demo_12.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape2_img_demo_12* updates
    if (t >= 0.0 && shape2_img_demo_12.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_demo_12.tStart = t;  // (not accounting for frame time here)
      shape2_img_demo_12.frameNStart = frameN;  // exact frame index
      
      shape2_img_demo_12.setAutoDraw(true);
    }
    
    
    // if shape2_img_demo_12 is active this frame...
    if (shape2_img_demo_12.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape3_img_demo_12* updates
    if (t >= 0.0 && shape3_img_demo_12.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_demo_12.tStart = t;  // (not accounting for frame time here)
      shape3_img_demo_12.frameNStart = frameN;  // exact frame index
      
      shape3_img_demo_12.setAutoDraw(true);
    }
    
    
    // if shape3_img_demo_12 is active this frame...
    if (shape3_img_demo_12.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape4_img_demo_12* updates
    if (t >= 0.0 && shape4_img_demo_12.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_demo_12.tStart = t;  // (not accounting for frame time here)
      shape4_img_demo_12.frameNStart = frameN;  // exact frame index
      
      shape4_img_demo_12.setAutoDraw(true);
    }
    
    
    // if shape4_img_demo_12 is active this frame...
    if (shape4_img_demo_12.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape5_img_demo_12* updates
    if (t >= 0.0 && shape5_img_demo_12.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_demo_12.tStart = t;  // (not accounting for frame time here)
      shape5_img_demo_12.frameNStart = frameN;  // exact frame index
      
      shape5_img_demo_12.setAutoDraw(true);
    }
    
    
    // if shape5_img_demo_12 is active this frame...
    if (shape5_img_demo_12.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *text_intro_17* updates
    if (t >= 0.0 && text_intro_17.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_17.tStart = t;  // (not accounting for frame time here)
      text_intro_17.frameNStart = frameN;  // exact frame index
      
      text_intro_17.setAutoDraw(true);
    }
    
    
    // if text_intro_17 is active this frame...
    if (text_intro_17.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *text_intro_41* updates
    if (t >= 0.0 && text_intro_41.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_41.tStart = t;  // (not accounting for frame time here)
      text_intro_41.frameNStart = frameN;  // exact frame index
      
      text_intro_41.setAutoDraw(true);
    }
    
    
    // if text_intro_41 is active this frame...
    if (text_intro_41.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_15* updates
    if (t >= 0.0 && key_resp_15.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_15.tStart = t;  // (not accounting for frame time here)
      key_resp_15.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_15.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_15.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_15.clearEvents(); });
    }
    
    // if key_resp_15 is active this frame...
    if (key_resp_15.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_15.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_15_allKeys = _key_resp_15_allKeys.concat(theseKeys);
      if (_key_resp_15_allKeys.length > 0) {
        key_resp_15.keys = _key_resp_15_allKeys[_key_resp_15_allKeys.length - 1].name;  // just the last key pressed
        key_resp_15.rt = _key_resp_15_allKeys[_key_resp_15_allKeys.length - 1].rt;
        key_resp_15.duration = _key_resp_15_allKeys[_key_resp_15_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Intro_9Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Intro_9RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Intro_9' ---
    Intro_9Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Intro_9.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_15.corr, level);
    }
    psychoJS.experiment.addData('key_resp_15.keys', key_resp_15.keys);
    if (typeof key_resp_15.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_15.rt', key_resp_15.rt);
        psychoJS.experiment.addData('key_resp_15.duration', key_resp_15.duration);
        routineTimer.reset();
        }
    
    key_resp_15.stop();
    // the Routine "Intro_9" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var reminder_1MaxDurationReached;
var _key_resp_intro_8_allKeys;
var reminder_1MaxDuration;
var reminder_1Components;
function reminder_1RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'reminder_1' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    reminder_1Clock.reset();
    routineTimer.reset();
    reminder_1MaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from adj_opac_1_reminder
    if ((location_dict[1] === "left")) {
        opac_left = 1;
        opac_right = 0;
    } else {
        opac_left = 0;
        opac_right = 1;
    }
    
    horse_left_18.setOpacity(opac_left);
    horse_left_18.setImage((("task/stimuli/horses/" + color_dict[left_distr]) + ".png"));
    key_resp_intro_8.keys = undefined;
    key_resp_intro_8.rt = undefined;
    _key_resp_intro_8_allKeys = [];
    text_intro_18.setText((((((((((("As a reminder, the " + shape_4) + " card is a strong indicator that the ") + color_dict[1]) + " horse is going to win. The ") + shape_3) + " card is also an indicator that the ") + color_dict[1]) + " horse is going to win, but is not as strong of an indicator as the ") + shape_4) + " card. Press the space key to continue."));
    horse_right_18.setOpacity(opac_right);
    horse_right_18.setImage((("task/stimuli/horses/" + color_dict[right_distr]) + ".png"));
    shape_3_img_intro_3_new.setPos([x_loc_shape_3, (- 0.3)]);
    shape_3_img_intro_3_new.setImage((("task/stimuli/shapes/" + shape_3) + ".png"));
    shape4_img_intro_3_new.setPos([x_loc_shape_4, (- 0.3)]);
    shape4_img_intro_3_new.setImage((("task/stimuli/shapes/" + shape_4) + ".png"));
    psychoJS.experiment.addData('reminder_1.started', globalClock.getTime());
    reminder_1MaxDuration = null
    // keep track of which components have finished
    reminder_1Components = [];
    reminder_1Components.push(horse_left_18);
    reminder_1Components.push(key_resp_intro_8);
    reminder_1Components.push(text_intro_18);
    reminder_1Components.push(horse_right_18);
    reminder_1Components.push(shape_3_img_intro_3_new);
    reminder_1Components.push(shape4_img_intro_3_new);
    
    reminder_1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function reminder_1RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'reminder_1' ---
    // get current time
    t = reminder_1Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *horse_left_18* updates
    if (t >= 0.0 && horse_left_18.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_18.tStart = t;  // (not accounting for frame time here)
      horse_left_18.frameNStart = frameN;  // exact frame index
      
      horse_left_18.setAutoDraw(true);
    }
    
    
    // if horse_left_18 is active this frame...
    if (horse_left_18.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_intro_8* updates
    if (t >= 0.0 && key_resp_intro_8.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_intro_8.tStart = t;  // (not accounting for frame time here)
      key_resp_intro_8.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_intro_8.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_intro_8.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_intro_8.clearEvents(); });
    }
    
    // if key_resp_intro_8 is active this frame...
    if (key_resp_intro_8.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_intro_8.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_intro_8_allKeys = _key_resp_intro_8_allKeys.concat(theseKeys);
      if (_key_resp_intro_8_allKeys.length > 0) {
        key_resp_intro_8.keys = _key_resp_intro_8_allKeys[_key_resp_intro_8_allKeys.length - 1].name;  // just the last key pressed
        key_resp_intro_8.rt = _key_resp_intro_8_allKeys[_key_resp_intro_8_allKeys.length - 1].rt;
        key_resp_intro_8.duration = _key_resp_intro_8_allKeys[_key_resp_intro_8_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *text_intro_18* updates
    if (t >= 0.0 && text_intro_18.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_18.tStart = t;  // (not accounting for frame time here)
      text_intro_18.frameNStart = frameN;  // exact frame index
      
      text_intro_18.setAutoDraw(true);
    }
    
    
    // if text_intro_18 is active this frame...
    if (text_intro_18.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *horse_right_18* updates
    if (t >= 0.0 && horse_right_18.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_18.tStart = t;  // (not accounting for frame time here)
      horse_right_18.frameNStart = frameN;  // exact frame index
      
      horse_right_18.setAutoDraw(true);
    }
    
    
    // if horse_right_18 is active this frame...
    if (horse_right_18.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape_3_img_intro_3_new* updates
    if (t >= 0.0 && shape_3_img_intro_3_new.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape_3_img_intro_3_new.tStart = t;  // (not accounting for frame time here)
      shape_3_img_intro_3_new.frameNStart = frameN;  // exact frame index
      
      shape_3_img_intro_3_new.setAutoDraw(true);
    }
    
    
    // if shape_3_img_intro_3_new is active this frame...
    if (shape_3_img_intro_3_new.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape4_img_intro_3_new* updates
    if (t >= 0.0 && shape4_img_intro_3_new.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_intro_3_new.tStart = t;  // (not accounting for frame time here)
      shape4_img_intro_3_new.frameNStart = frameN;  // exact frame index
      
      shape4_img_intro_3_new.setAutoDraw(true);
    }
    
    
    // if shape4_img_intro_3_new is active this frame...
    if (shape4_img_intro_3_new.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    reminder_1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function reminder_1RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'reminder_1' ---
    reminder_1Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('reminder_1.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_intro_8.corr, level);
    }
    psychoJS.experiment.addData('key_resp_intro_8.keys', key_resp_intro_8.keys);
    if (typeof key_resp_intro_8.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_intro_8.rt', key_resp_intro_8.rt);
        psychoJS.experiment.addData('key_resp_intro_8.duration', key_resp_intro_8.duration);
        routineTimer.reset();
        }
    
    key_resp_intro_8.stop();
    // the Routine "reminder_1" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var reminder_2MaxDurationReached;
var _key_resp_intro_9_allKeys;
var reminder_2MaxDuration;
var reminder_2Components;
function reminder_2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'reminder_2' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    reminder_2Clock.reset();
    routineTimer.reset();
    reminder_2MaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from adj_opac_reminder
    if ((location_dict[2] === "left")) {
        opac_left = 1;
        opac_right = 0;
    } else {
        opac_left = 0;
        opac_right = 1;
    }
    
    horse_right_19.setOpacity(opac_right);
    horse_right_19.setImage((("task/stimuli/horses/" + color_dict[right_distr]) + ".png"));
    key_resp_intro_9.keys = undefined;
    key_resp_intro_9.rt = undefined;
    _key_resp_intro_9_allKeys = [];
    text_intro_19.setText((((((((((("As a reminder, the " + shape_1) + " card is a strong indicator that the ") + color_dict[2]) + " horse is going to win. The ") + shape_2) + " card is also an indicator that the ") + color_dict[2]) + " horse is going to win, but is not as strong of an indicator as the ") + shape_1) + " card. Press the space key to continue."));
    horse_left_19.setOpacity(opac_left);
    horse_left_19.setImage((("task/stimuli/horses/" + color_dict[left_distr]) + ".png"));
    shape1_img_intro_3_new.setPos([x_loc_shape_1, (- 0.3)]);
    shape1_img_intro_3_new.setImage((("task/stimuli/shapes/" + shape_1) + ".png"));
    shape2_img_intro_3_new.setPos([x_loc_shape_2, (- 0.3)]);
    shape2_img_intro_3_new.setImage((("task/stimuli/shapes/" + shape_2) + ".png"));
    psychoJS.experiment.addData('reminder_2.started', globalClock.getTime());
    reminder_2MaxDuration = null
    // keep track of which components have finished
    reminder_2Components = [];
    reminder_2Components.push(horse_right_19);
    reminder_2Components.push(key_resp_intro_9);
    reminder_2Components.push(text_intro_19);
    reminder_2Components.push(horse_left_19);
    reminder_2Components.push(shape1_img_intro_3_new);
    reminder_2Components.push(shape2_img_intro_3_new);
    
    reminder_2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function reminder_2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'reminder_2' ---
    // get current time
    t = reminder_2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *horse_right_19* updates
    if (t >= 0.0 && horse_right_19.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_19.tStart = t;  // (not accounting for frame time here)
      horse_right_19.frameNStart = frameN;  // exact frame index
      
      horse_right_19.setAutoDraw(true);
    }
    
    
    // if horse_right_19 is active this frame...
    if (horse_right_19.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_intro_9* updates
    if (t >= 0.0 && key_resp_intro_9.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_intro_9.tStart = t;  // (not accounting for frame time here)
      key_resp_intro_9.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_intro_9.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_intro_9.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_intro_9.clearEvents(); });
    }
    
    // if key_resp_intro_9 is active this frame...
    if (key_resp_intro_9.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_intro_9.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_intro_9_allKeys = _key_resp_intro_9_allKeys.concat(theseKeys);
      if (_key_resp_intro_9_allKeys.length > 0) {
        key_resp_intro_9.keys = _key_resp_intro_9_allKeys[_key_resp_intro_9_allKeys.length - 1].name;  // just the last key pressed
        key_resp_intro_9.rt = _key_resp_intro_9_allKeys[_key_resp_intro_9_allKeys.length - 1].rt;
        key_resp_intro_9.duration = _key_resp_intro_9_allKeys[_key_resp_intro_9_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *text_intro_19* updates
    if (t >= 0.0 && text_intro_19.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_19.tStart = t;  // (not accounting for frame time here)
      text_intro_19.frameNStart = frameN;  // exact frame index
      
      text_intro_19.setAutoDraw(true);
    }
    
    
    // if text_intro_19 is active this frame...
    if (text_intro_19.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *horse_left_19* updates
    if (t >= 0.0 && horse_left_19.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_19.tStart = t;  // (not accounting for frame time here)
      horse_left_19.frameNStart = frameN;  // exact frame index
      
      horse_left_19.setAutoDraw(true);
    }
    
    
    // if horse_left_19 is active this frame...
    if (horse_left_19.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape1_img_intro_3_new* updates
    if (t >= 0.0 && shape1_img_intro_3_new.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_intro_3_new.tStart = t;  // (not accounting for frame time here)
      shape1_img_intro_3_new.frameNStart = frameN;  // exact frame index
      
      shape1_img_intro_3_new.setAutoDraw(true);
    }
    
    
    // if shape1_img_intro_3_new is active this frame...
    if (shape1_img_intro_3_new.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape2_img_intro_3_new* updates
    if (t >= 0.0 && shape2_img_intro_3_new.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_intro_3_new.tStart = t;  // (not accounting for frame time here)
      shape2_img_intro_3_new.frameNStart = frameN;  // exact frame index
      
      shape2_img_intro_3_new.setAutoDraw(true);
    }
    
    
    // if shape2_img_intro_3_new is active this frame...
    if (shape2_img_intro_3_new.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    reminder_2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function reminder_2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'reminder_2' ---
    reminder_2Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('reminder_2.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_intro_9.corr, level);
    }
    psychoJS.experiment.addData('key_resp_intro_9.keys', key_resp_intro_9.keys);
    if (typeof key_resp_intro_9.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_intro_9.rt', key_resp_intro_9.rt);
        psychoJS.experiment.addData('key_resp_intro_9.duration', key_resp_intro_9.duration);
        routineTimer.reset();
        }
    
    key_resp_intro_9.stop();
    // the Routine "reminder_2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Intro_10MaxDurationReached;
var _key_resp_intro_20_allKeys;
var Intro_10MaxDuration;
var Intro_10Components;
function Intro_10RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Intro_10' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Intro_10Clock.reset();
    routineTimer.reset();
    Intro_10MaxDurationReached = false;
    // update component parameters for each repeat
    key_resp_intro_20.keys = undefined;
    key_resp_intro_20.rt = undefined;
    _key_resp_intro_20_allKeys = [];
    psychoJS.experiment.addData('Intro_10.started', globalClock.getTime());
    Intro_10MaxDuration = null
    // keep track of which components have finished
    Intro_10Components = [];
    Intro_10Components.push(text_intro_30);
    Intro_10Components.push(key_resp_intro_20);
    
    Intro_10Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function Intro_10RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Intro_10' ---
    // get current time
    t = Intro_10Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_intro_30* updates
    if (t >= 0.0 && text_intro_30.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_30.tStart = t;  // (not accounting for frame time here)
      text_intro_30.frameNStart = frameN;  // exact frame index
      
      text_intro_30.setAutoDraw(true);
    }
    
    
    // if text_intro_30 is active this frame...
    if (text_intro_30.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_intro_20* updates
    if (t >= 0.0 && key_resp_intro_20.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_intro_20.tStart = t;  // (not accounting for frame time here)
      key_resp_intro_20.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_intro_20.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_intro_20.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_intro_20.clearEvents(); });
    }
    
    // if key_resp_intro_20 is active this frame...
    if (key_resp_intro_20.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_intro_20.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_intro_20_allKeys = _key_resp_intro_20_allKeys.concat(theseKeys);
      if (_key_resp_intro_20_allKeys.length > 0) {
        key_resp_intro_20.keys = _key_resp_intro_20_allKeys[_key_resp_intro_20_allKeys.length - 1].name;  // just the last key pressed
        key_resp_intro_20.rt = _key_resp_intro_20_allKeys[_key_resp_intro_20_allKeys.length - 1].rt;
        key_resp_intro_20.duration = _key_resp_intro_20_allKeys[_key_resp_intro_20_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Intro_10Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Intro_10RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Intro_10' ---
    Intro_10Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Intro_10.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_intro_20.corr, level);
    }
    psychoJS.experiment.addData('key_resp_intro_20.keys', key_resp_intro_20.keys);
    if (typeof key_resp_intro_20.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_intro_20.rt', key_resp_intro_20.rt);
        psychoJS.experiment.addData('key_resp_intro_20.duration', key_resp_intro_20.duration);
        routineTimer.reset();
        }
    
    key_resp_intro_20.stop();
    // the Routine "Intro_10" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var training_trialMaxDurationReached;
var _key_resp_train_allKeys;
var training_trialMaxDuration;
var training_trialComponents;
function training_trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'training_trial' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    training_trialClock.reset();
    routineTimer.reset();
    training_trialMaxDurationReached = false;
    // update component parameters for each repeat
    key_resp_train.keys = undefined;
    key_resp_train.rt = undefined;
    _key_resp_train_allKeys = [];
    shape1_img_train.setImage((("task/stimuli/shapes/" + shape_dict[shape1]) + ".png"));
    shape2_img_train.setImage((("task/stimuli/shapes/" + shape_dict[shape2]) + ".png"));
    shape3_img_train.setImage((("task/stimuli/shapes/" + shape_dict[shape3]) + ".png"));
    shape4_img_train.setImage((("task/stimuli/shapes/" + shape_dict[shape4]) + ".png"));
    shape5_img_train.setImage((("task/stimuli/shapes/" + shape_dict[shape5]) + ".png"));
    NumTrialRemaining_train.setText((((("You are on " + (trials.thisN + 1).toString()) + " of ") + trials.trialList.length.toString()) + " training trials"));
    // Run 'Begin Routine' code from code_3
    psychoJS.experiment.addData("trial_index", trial_ind);
    psychoJS.experiment.addData("trial_count", (trials.thisN + 1));
    psychoJS.experiment.addData("type", "training");
    
    // Run 'Begin Routine' code from place_assignment
    if ((location_dict[distr] === "left")) {
        x_pos_medal = (- 0.6);
    } else {
        x_pos_medal = 0.6;
    }
    
    psychoJS.experiment.addData('training_trial.started', globalClock.getTime());
    training_trialMaxDuration = null
    // keep track of which components have finished
    training_trialComponents = [];
    training_trialComponents.push(text_intro_42);
    training_trialComponents.push(key_resp_train);
    training_trialComponents.push(shape1_img_train);
    training_trialComponents.push(shape2_img_train);
    training_trialComponents.push(shape3_img_train);
    training_trialComponents.push(shape4_img_train);
    training_trialComponents.push(shape5_img_train);
    training_trialComponents.push(NumTrialRemaining_train);
    training_trialComponents.push(horse_left_4);
    training_trialComponents.push(horse_right_4);
    
    training_trialComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function training_trialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'training_trial' ---
    // get current time
    t = training_trialClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_intro_42* updates
    if (t >= 0.0 && text_intro_42.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_42.tStart = t;  // (not accounting for frame time here)
      text_intro_42.frameNStart = frameN;  // exact frame index
      
      text_intro_42.setAutoDraw(true);
    }
    
    
    // if text_intro_42 is active this frame...
    if (text_intro_42.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_train* updates
    if (t >= 0.0 && key_resp_train.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_train.tStart = t;  // (not accounting for frame time here)
      key_resp_train.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_train.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_train.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_train.clearEvents(); });
    }
    
    // if key_resp_train is active this frame...
    if (key_resp_train.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_train.getKeys({
        keyList: typeof ['left','right'] === 'string' ? [['left','right']] : ['left','right'], 
        waitRelease: false
      });
      _key_resp_train_allKeys = _key_resp_train_allKeys.concat(theseKeys);
      if (_key_resp_train_allKeys.length > 0) {
        key_resp_train.keys = _key_resp_train_allKeys[_key_resp_train_allKeys.length - 1].name;  // just the last key pressed
        key_resp_train.rt = _key_resp_train_allKeys[_key_resp_train_allKeys.length - 1].rt;
        key_resp_train.duration = _key_resp_train_allKeys[_key_resp_train_allKeys.length - 1].duration;
        // was this correct?
        if (key_resp_train.keys == location_dict[distr]) {
            key_resp_train.corr = 1;
        } else {
            key_resp_train.corr = 0;
        }
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *shape1_img_train* updates
    if (t >= 0.0 && shape1_img_train.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_train.tStart = t;  // (not accounting for frame time here)
      shape1_img_train.frameNStart = frameN;  // exact frame index
      
      shape1_img_train.setAutoDraw(true);
    }
    
    
    // if shape1_img_train is active this frame...
    if (shape1_img_train.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape2_img_train* updates
    if (t >= 0.0 && shape2_img_train.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_train.tStart = t;  // (not accounting for frame time here)
      shape2_img_train.frameNStart = frameN;  // exact frame index
      
      shape2_img_train.setAutoDraw(true);
    }
    
    
    // if shape2_img_train is active this frame...
    if (shape2_img_train.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape3_img_train* updates
    if (t >= 0.0 && shape3_img_train.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_train.tStart = t;  // (not accounting for frame time here)
      shape3_img_train.frameNStart = frameN;  // exact frame index
      
      shape3_img_train.setAutoDraw(true);
    }
    
    
    // if shape3_img_train is active this frame...
    if (shape3_img_train.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape4_img_train* updates
    if (t >= 0.0 && shape4_img_train.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_train.tStart = t;  // (not accounting for frame time here)
      shape4_img_train.frameNStart = frameN;  // exact frame index
      
      shape4_img_train.setAutoDraw(true);
    }
    
    
    // if shape4_img_train is active this frame...
    if (shape4_img_train.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape5_img_train* updates
    if (t >= 0.0 && shape5_img_train.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_train.tStart = t;  // (not accounting for frame time here)
      shape5_img_train.frameNStart = frameN;  // exact frame index
      
      shape5_img_train.setAutoDraw(true);
    }
    
    
    // if shape5_img_train is active this frame...
    if (shape5_img_train.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *NumTrialRemaining_train* updates
    if (t >= 0.0 && NumTrialRemaining_train.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NumTrialRemaining_train.tStart = t;  // (not accounting for frame time here)
      NumTrialRemaining_train.frameNStart = frameN;  // exact frame index
      
      NumTrialRemaining_train.setAutoDraw(true);
    }
    
    
    // if NumTrialRemaining_train is active this frame...
    if (NumTrialRemaining_train.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *horse_left_4* updates
    if (t >= 0.0 && horse_left_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_4.tStart = t;  // (not accounting for frame time here)
      horse_left_4.frameNStart = frameN;  // exact frame index
      
      horse_left_4.setAutoDraw(true);
    }
    
    
    // if horse_left_4 is active this frame...
    if (horse_left_4.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *horse_right_4* updates
    if (t >= 0.0 && horse_right_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_4.tStart = t;  // (not accounting for frame time here)
      horse_right_4.frameNStart = frameN;  // exact frame index
      
      horse_right_4.setAutoDraw(true);
    }
    
    
    // if horse_right_4 is active this frame...
    if (horse_right_4.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    training_trialComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function training_trialRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'training_trial' ---
    training_trialComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('training_trial.stopped', globalClock.getTime());
    // was no response the correct answer?!
    if (key_resp_train.keys === undefined) {
      if (['None','none',undefined].includes(location_dict[distr])) {
         key_resp_train.corr = 1;  // correct non-response
      } else {
         key_resp_train.corr = 0;  // failed to respond (incorrectly)
      }
    }
    // store data for current loop
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_train.corr, level);
    }
    psychoJS.experiment.addData('key_resp_train.keys', key_resp_train.keys);
    psychoJS.experiment.addData('key_resp_train.corr', key_resp_train.corr);
    if (typeof key_resp_train.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_train.rt', key_resp_train.rt);
        psychoJS.experiment.addData('key_resp_train.duration', key_resp_train.duration);
        routineTimer.reset();
        }
    
    key_resp_train.stop();
    // Run 'End Routine' code from place_assignment
    if ((key_resp_train.keys === "left")) {
        x_pos_response = (- 0.6);
    } else {
        x_pos_response = 0.6;
    }
    
    // the Routine "training_trial" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var training_trial_responseMaxDurationReached;
var training_trial_responseMaxDuration;
var training_trial_responseComponents;
function training_trial_responseRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'training_trial_response' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    training_trial_responseClock.reset(routineTimer.getTime());
    routineTimer.add(0.100000);
    training_trial_responseMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from code_train_feedback_3
    if (key_resp_train.keys) {
        if (key_resp_train.corr) {
            msg = "";
            opac = 1;
        } else {
            msg = "";
            opac = 1;
        }
    } else {
        msg = "Elapsed";
        opac = 0;
    }
    
    shape1_img_train_2.setImage((("task/stimuli/shapes/" + shape_dict[shape1]) + ".png"));
    shape2_img_train_2.setImage((("task/stimuli/shapes/" + shape_dict[shape2]) + ".png"));
    shape3_img_train_2.setImage((("task/stimuli/shapes/" + shape_dict[shape3]) + ".png"));
    shape4_img_train_2.setImage((("task/stimuli/shapes/" + shape_dict[shape4]) + ".png"));
    shape5_img_train_2.setImage((("task/stimuli/shapes/" + shape_dict[shape5]) + ".png"));
    NumTrialRemaining_train_2.setText((((("You are on " + (trials.thisN + 1).toString()) + " of ") + trials.trialList.length.toString()) + " training trials"));
    response_indicator.setOpacity(opac);
    response_indicator.setPos([x_pos_response, (- 0.1)]);
    psychoJS.experiment.addData('training_trial_response.started', globalClock.getTime());
    training_trial_responseMaxDuration = null
    // keep track of which components have finished
    training_trial_responseComponents = [];
    training_trial_responseComponents.push(text_intro_43);
    training_trial_responseComponents.push(shape1_img_train_2);
    training_trial_responseComponents.push(shape2_img_train_2);
    training_trial_responseComponents.push(shape3_img_train_2);
    training_trial_responseComponents.push(shape4_img_train_2);
    training_trial_responseComponents.push(shape5_img_train_2);
    training_trial_responseComponents.push(NumTrialRemaining_train_2);
    training_trial_responseComponents.push(horse_left_5);
    training_trial_responseComponents.push(horse_right_5);
    training_trial_responseComponents.push(response_indicator);
    
    training_trial_responseComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function training_trial_responseRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'training_trial_response' ---
    // get current time
    t = training_trial_responseClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_intro_43* updates
    if (t >= 0.0 && text_intro_43.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_43.tStart = t;  // (not accounting for frame time here)
      text_intro_43.frameNStart = frameN;  // exact frame index
      
      text_intro_43.setAutoDraw(true);
    }
    
    
    // if text_intro_43 is active this frame...
    if (text_intro_43.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (text_intro_43.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      text_intro_43.tStop = t;  // not accounting for scr refresh
      text_intro_43.frameNStop = frameN;  // exact frame index
      // update status
      text_intro_43.status = PsychoJS.Status.FINISHED;
      text_intro_43.setAutoDraw(false);
    }
    
    
    // *shape1_img_train_2* updates
    if (t >= 0.0 && shape1_img_train_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_train_2.tStart = t;  // (not accounting for frame time here)
      shape1_img_train_2.frameNStart = frameN;  // exact frame index
      
      shape1_img_train_2.setAutoDraw(true);
    }
    
    
    // if shape1_img_train_2 is active this frame...
    if (shape1_img_train_2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (shape1_img_train_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      shape1_img_train_2.tStop = t;  // not accounting for scr refresh
      shape1_img_train_2.frameNStop = frameN;  // exact frame index
      // update status
      shape1_img_train_2.status = PsychoJS.Status.FINISHED;
      shape1_img_train_2.setAutoDraw(false);
    }
    
    
    // *shape2_img_train_2* updates
    if (t >= 0.0 && shape2_img_train_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_train_2.tStart = t;  // (not accounting for frame time here)
      shape2_img_train_2.frameNStart = frameN;  // exact frame index
      
      shape2_img_train_2.setAutoDraw(true);
    }
    
    
    // if shape2_img_train_2 is active this frame...
    if (shape2_img_train_2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (shape2_img_train_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      shape2_img_train_2.tStop = t;  // not accounting for scr refresh
      shape2_img_train_2.frameNStop = frameN;  // exact frame index
      // update status
      shape2_img_train_2.status = PsychoJS.Status.FINISHED;
      shape2_img_train_2.setAutoDraw(false);
    }
    
    
    // *shape3_img_train_2* updates
    if (t >= 0.0 && shape3_img_train_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_train_2.tStart = t;  // (not accounting for frame time here)
      shape3_img_train_2.frameNStart = frameN;  // exact frame index
      
      shape3_img_train_2.setAutoDraw(true);
    }
    
    
    // if shape3_img_train_2 is active this frame...
    if (shape3_img_train_2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (shape3_img_train_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      shape3_img_train_2.tStop = t;  // not accounting for scr refresh
      shape3_img_train_2.frameNStop = frameN;  // exact frame index
      // update status
      shape3_img_train_2.status = PsychoJS.Status.FINISHED;
      shape3_img_train_2.setAutoDraw(false);
    }
    
    
    // *shape4_img_train_2* updates
    if (t >= 0.0 && shape4_img_train_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_train_2.tStart = t;  // (not accounting for frame time here)
      shape4_img_train_2.frameNStart = frameN;  // exact frame index
      
      shape4_img_train_2.setAutoDraw(true);
    }
    
    
    // if shape4_img_train_2 is active this frame...
    if (shape4_img_train_2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (shape4_img_train_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      shape4_img_train_2.tStop = t;  // not accounting for scr refresh
      shape4_img_train_2.frameNStop = frameN;  // exact frame index
      // update status
      shape4_img_train_2.status = PsychoJS.Status.FINISHED;
      shape4_img_train_2.setAutoDraw(false);
    }
    
    
    // *shape5_img_train_2* updates
    if (t >= 0.0 && shape5_img_train_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_train_2.tStart = t;  // (not accounting for frame time here)
      shape5_img_train_2.frameNStart = frameN;  // exact frame index
      
      shape5_img_train_2.setAutoDraw(true);
    }
    
    
    // if shape5_img_train_2 is active this frame...
    if (shape5_img_train_2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (shape5_img_train_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      shape5_img_train_2.tStop = t;  // not accounting for scr refresh
      shape5_img_train_2.frameNStop = frameN;  // exact frame index
      // update status
      shape5_img_train_2.status = PsychoJS.Status.FINISHED;
      shape5_img_train_2.setAutoDraw(false);
    }
    
    
    // *NumTrialRemaining_train_2* updates
    if (t >= 0.0 && NumTrialRemaining_train_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NumTrialRemaining_train_2.tStart = t;  // (not accounting for frame time here)
      NumTrialRemaining_train_2.frameNStart = frameN;  // exact frame index
      
      NumTrialRemaining_train_2.setAutoDraw(true);
    }
    
    
    // if NumTrialRemaining_train_2 is active this frame...
    if (NumTrialRemaining_train_2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (NumTrialRemaining_train_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      NumTrialRemaining_train_2.tStop = t;  // not accounting for scr refresh
      NumTrialRemaining_train_2.frameNStop = frameN;  // exact frame index
      // update status
      NumTrialRemaining_train_2.status = PsychoJS.Status.FINISHED;
      NumTrialRemaining_train_2.setAutoDraw(false);
    }
    
    
    // *horse_left_5* updates
    if (t >= 0.0 && horse_left_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_5.tStart = t;  // (not accounting for frame time here)
      horse_left_5.frameNStart = frameN;  // exact frame index
      
      horse_left_5.setAutoDraw(true);
    }
    
    
    // if horse_left_5 is active this frame...
    if (horse_left_5.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (horse_left_5.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      horse_left_5.tStop = t;  // not accounting for scr refresh
      horse_left_5.frameNStop = frameN;  // exact frame index
      // update status
      horse_left_5.status = PsychoJS.Status.FINISHED;
      horse_left_5.setAutoDraw(false);
    }
    
    
    // *horse_right_5* updates
    if (t >= 0.0 && horse_right_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_5.tStart = t;  // (not accounting for frame time here)
      horse_right_5.frameNStart = frameN;  // exact frame index
      
      horse_right_5.setAutoDraw(true);
    }
    
    
    // if horse_right_5 is active this frame...
    if (horse_right_5.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (horse_right_5.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      horse_right_5.tStop = t;  // not accounting for scr refresh
      horse_right_5.frameNStop = frameN;  // exact frame index
      // update status
      horse_right_5.status = PsychoJS.Status.FINISHED;
      horse_right_5.setAutoDraw(false);
    }
    
    
    // *response_indicator* updates
    if (t >= 0.0 && response_indicator.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      response_indicator.tStart = t;  // (not accounting for frame time here)
      response_indicator.frameNStart = frameN;  // exact frame index
      
      response_indicator.setAutoDraw(true);
    }
    
    
    // if response_indicator is active this frame...
    if (response_indicator.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (response_indicator.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      response_indicator.tStop = t;  // not accounting for scr refresh
      response_indicator.frameNStop = frameN;  // exact frame index
      // update status
      response_indicator.status = PsychoJS.Status.FINISHED;
      response_indicator.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    training_trial_responseComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function training_trial_responseRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'training_trial_response' ---
    training_trial_responseComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('training_trial_response.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (training_trial_responseMaxDurationReached) {
        training_trial_responseClock.add(training_trial_responseMaxDuration);
    } else {
        training_trial_responseClock.add(0.100000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var training_feedback_2MaxDurationReached;
var yes_money_opac;
var _key_resp_train_feedback_2_allKeys;
var training_feedback_2MaxDuration;
var training_feedback_2Components;
function training_feedback_2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'training_feedback_2' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    training_feedback_2Clock.reset();
    routineTimer.reset();
    training_feedback_2MaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from code_testfeedback
    if (key_resp_train.keys) {
        num_completed = (num_completed + 1);
        if (key_resp_train.corr) {
            msg = "Correct";
            opac = 1;
            num_accurate = (num_accurate + 1);
            counter = (counter + 1);
            yes_money_opac = 1;
        } else {
            msg = "Incorrect";
            opac = 1;
            counter = Math.max((counter - 1), 0);
            no_money_opac = 1;
        }
    } else {
        msg = "Elapsed";
        opac = 0;
    }
    
    key_resp_train_feedback_2.keys = undefined;
    key_resp_train_feedback_2.rt = undefined;
    _key_resp_train_feedback_2_allKeys = [];
    text_feedback_train_2.setText(msg);
    NumTrialRemaining_trainfeedback_2.setText((((("You are on " + (trials.thisN + 1).toString()) + " of ") + trials.trialList.length.toString()) + " training trials"));
    medal_3.setPos([x_pos_medal, (- 0.3)]);
    response_indicator_8.setOpacity(opac);
    response_indicator_8.setPos([x_pos_response, (- 0.1)]);
    psychoJS.experiment.addData('training_feedback_2.started', globalClock.getTime());
    training_feedback_2MaxDuration = null
    // keep track of which components have finished
    training_feedback_2Components = [];
    training_feedback_2Components.push(key_resp_train_feedback_2);
    training_feedback_2Components.push(text_feedback_train_2);
    training_feedback_2Components.push(NumTrialRemaining_trainfeedback_2);
    training_feedback_2Components.push(horse_left_14);
    training_feedback_2Components.push(horse_right_14);
    training_feedback_2Components.push(medal_3);
    training_feedback_2Components.push(response_indicator_8);
    training_feedback_2Components.push(text_intro_44);
    
    training_feedback_2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function training_feedback_2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'training_feedback_2' ---
    // get current time
    t = training_feedback_2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *key_resp_train_feedback_2* updates
    if (t >= 0.0 && key_resp_train_feedback_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_train_feedback_2.tStart = t;  // (not accounting for frame time here)
      key_resp_train_feedback_2.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_train_feedback_2.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_train_feedback_2.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_train_feedback_2.clearEvents(); });
    }
    
    // if key_resp_train_feedback_2 is active this frame...
    if (key_resp_train_feedback_2.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_train_feedback_2.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_train_feedback_2_allKeys = _key_resp_train_feedback_2_allKeys.concat(theseKeys);
      if (_key_resp_train_feedback_2_allKeys.length > 0) {
        key_resp_train_feedback_2.keys = _key_resp_train_feedback_2_allKeys[_key_resp_train_feedback_2_allKeys.length - 1].name;  // just the last key pressed
        key_resp_train_feedback_2.rt = _key_resp_train_feedback_2_allKeys[_key_resp_train_feedback_2_allKeys.length - 1].rt;
        key_resp_train_feedback_2.duration = _key_resp_train_feedback_2_allKeys[_key_resp_train_feedback_2_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *text_feedback_train_2* updates
    if (t >= 0.0 && text_feedback_train_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_feedback_train_2.tStart = t;  // (not accounting for frame time here)
      text_feedback_train_2.frameNStart = frameN;  // exact frame index
      
      text_feedback_train_2.setAutoDraw(true);
    }
    
    
    // if text_feedback_train_2 is active this frame...
    if (text_feedback_train_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *NumTrialRemaining_trainfeedback_2* updates
    if (t >= 0.0 && NumTrialRemaining_trainfeedback_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NumTrialRemaining_trainfeedback_2.tStart = t;  // (not accounting for frame time here)
      NumTrialRemaining_trainfeedback_2.frameNStart = frameN;  // exact frame index
      
      NumTrialRemaining_trainfeedback_2.setAutoDraw(true);
    }
    
    
    // if NumTrialRemaining_trainfeedback_2 is active this frame...
    if (NumTrialRemaining_trainfeedback_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *horse_left_14* updates
    if (t >= 0.0 && horse_left_14.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_14.tStart = t;  // (not accounting for frame time here)
      horse_left_14.frameNStart = frameN;  // exact frame index
      
      horse_left_14.setAutoDraw(true);
    }
    
    
    // if horse_left_14 is active this frame...
    if (horse_left_14.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *horse_right_14* updates
    if (t >= 0.0 && horse_right_14.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_14.tStart = t;  // (not accounting for frame time here)
      horse_right_14.frameNStart = frameN;  // exact frame index
      
      horse_right_14.setAutoDraw(true);
    }
    
    
    // if horse_right_14 is active this frame...
    if (horse_right_14.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *medal_3* updates
    if (t >= 0.0 && medal_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      medal_3.tStart = t;  // (not accounting for frame time here)
      medal_3.frameNStart = frameN;  // exact frame index
      
      medal_3.setAutoDraw(true);
    }
    
    
    // if medal_3 is active this frame...
    if (medal_3.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *response_indicator_8* updates
    if (t >= 0.0 && response_indicator_8.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      response_indicator_8.tStart = t;  // (not accounting for frame time here)
      response_indicator_8.frameNStart = frameN;  // exact frame index
      
      response_indicator_8.setAutoDraw(true);
    }
    
    
    // if response_indicator_8 is active this frame...
    if (response_indicator_8.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *text_intro_44* updates
    if (t >= 0.0 && text_intro_44.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_44.tStart = t;  // (not accounting for frame time here)
      text_intro_44.frameNStart = frameN;  // exact frame index
      
      text_intro_44.setAutoDraw(true);
    }
    
    
    // if text_intro_44 is active this frame...
    if (text_intro_44.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    training_feedback_2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


var no_money_opac;
function training_feedback_2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'training_feedback_2' ---
    training_feedback_2Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('training_feedback_2.stopped', globalClock.getTime());
    // Run 'End Routine' code from code_testfeedback
    opac = 0;
    yes_money_opac = 0;
    no_money_opac = 0;
    
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_train_feedback_2.corr, level);
    }
    psychoJS.experiment.addData('key_resp_train_feedback_2.keys', key_resp_train_feedback_2.keys);
    if (typeof key_resp_train_feedback_2.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_train_feedback_2.rt', key_resp_train_feedback_2.rt);
        psychoJS.experiment.addData('key_resp_train_feedback_2.duration', key_resp_train_feedback_2.duration);
        routineTimer.reset();
        }
    
    key_resp_train_feedback_2.stop();
    // the Routine "training_feedback_2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var bonus_practice_introMaxDurationReached;
var _key_resp_bonus_practice_allKeys;
var bonus_practice_introMaxDuration;
var bonus_practice_introComponents;
function bonus_practice_introRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot);
    t = 0;
    frameN = -1;
    continueRoutine = true;
    routineForceEnded = false;
    bonus_practice_introClock.reset();
    routineTimer.reset();
    bonus_practice_introMaxDurationReached = false;
    key_resp_bonus_practice.keys = undefined;
    key_resp_bonus_practice.rt = undefined;
    _key_resp_bonus_practice_allKeys = [];
    psychoJS.experiment.addData('bonus_practice_intro.started', globalClock.getTime());
    bonus_practice_introMaxDuration = null;
    bonus_practice_introComponents = [];
    bonus_practice_introComponents.push(text_bonus_practice);
    bonus_practice_introComponents.push(key_resp_bonus_practice);
    for (const thisComponent of bonus_practice_introComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}

function bonus_practice_introRoutineEachFrame() {
  return async function () {
    t = bonus_practice_introClock.getTime();
    frameN = frameN + 1;
    if (t >= 0.0 && text_bonus_practice.status === PsychoJS.Status.NOT_STARTED) {
      text_bonus_practice.tStart = t;
      text_bonus_practice.frameNStart = frameN;
      text_bonus_practice.setAutoDraw(true);
    }
    if (t >= 0.0 && key_resp_bonus_practice.status === PsychoJS.Status.NOT_STARTED) {
      key_resp_bonus_practice.tStart = t;
      key_resp_bonus_practice.frameNStart = frameN;
      psychoJS.window.callOnFlip(function() { key_resp_bonus_practice.clock.reset(); });
      psychoJS.window.callOnFlip(function() { key_resp_bonus_practice.start(); });
      psychoJS.window.callOnFlip(function() { key_resp_bonus_practice.clearEvents(); });
    }
    if (key_resp_bonus_practice.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_bonus_practice.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space',
        waitRelease: false
      });
      _key_resp_bonus_practice_allKeys = _key_resp_bonus_practice_allKeys.concat(theseKeys);
      if (_key_resp_bonus_practice_allKeys.length > 0) {
        key_resp_bonus_practice.keys = _key_resp_bonus_practice_allKeys[_key_resp_bonus_practice_allKeys.length - 1].name;
        key_resp_bonus_practice.rt = _key_resp_bonus_practice_allKeys[_key_resp_bonus_practice_allKeys.length - 1].rt;
        key_resp_bonus_practice.duration = _key_resp_bonus_practice_allKeys[_key_resp_bonus_practice_allKeys.length - 1].duration;
        continueRoutine = false;
      }
    }
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    if (!continueRoutine) {
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    continueRoutine = false;
    for (const thisComponent of bonus_practice_introComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}

function bonus_practice_introRoutineEnd(snapshot) {
  return async function () {
    for (const thisComponent of bonus_practice_introComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('bonus_practice_intro.stopped', globalClock.getTime());
    psychoJS.experiment.addData('key_resp_bonus_practice.keys', key_resp_bonus_practice.keys);
    if (typeof key_resp_bonus_practice.keys !== 'undefined') {
      psychoJS.experiment.addData('key_resp_bonus_practice.rt', key_resp_bonus_practice.rt);
      routineTimer.reset();
    }
    key_resp_bonus_practice.stop();
    routineTimer.reset();
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var transition_msg1MaxDurationReached;
var _key_allKeys;
var transition_msg1MaxDuration;
var transition_msg1Components;
function transition_msg1RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'transition_msg1' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    transition_msg1Clock.reset();
    routineTimer.reset();
    transition_msg1MaxDurationReached = false;
    // update component parameters for each repeat
    key.keys = undefined;
    key.rt = undefined;
    _key_allKeys = [];
    // Run 'Begin Routine' code from code_15
    num_completed = 0;
    counter = 0;
    num_accurate = 0;
    
    psychoJS.experiment.addData('transition_msg1.started', globalClock.getTime());
    transition_msg1MaxDuration = null
    // keep track of which components have finished
    transition_msg1Components = [];
    transition_msg1Components.push(text_tra_top);
    transition_msg1Components.push(text_tra_bold);
    transition_msg1Components.push(text_tra_bottom);
    transition_msg1Components.push(key);
    
    transition_msg1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function transition_msg1RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'transition_msg1' ---
    // get current time
    t = transition_msg1Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_tra_top* updates
    if (t >= 0.0 && text_tra_top.status === PsychoJS.Status.NOT_STARTED) {
      text_tra_top.tStart = t;
      text_tra_top.frameNStart = frameN;
      text_tra_top.setAutoDraw(true);
    }
    if (text_tra_top.status === PsychoJS.Status.STARTED) {}
    
    // *text_tra_bold* updates
    if (t >= 0.0 && text_tra_bold.status === PsychoJS.Status.NOT_STARTED) {
      text_tra_bold.tStart = t;
      text_tra_bold.frameNStart = frameN;
      text_tra_bold.setAutoDraw(true);
    }
    if (text_tra_bold.status === PsychoJS.Status.STARTED) {}
    
    // *text_tra_bottom* updates
    if (t >= 0.0 && text_tra_bottom.status === PsychoJS.Status.NOT_STARTED) {
      text_tra_bottom.tStart = t;
      text_tra_bottom.frameNStart = frameN;
      text_tra_bottom.setAutoDraw(true);
    }
    if (text_tra_bottom.status === PsychoJS.Status.STARTED) {}
    
    
    // *key* updates
    if (t >= 0.0 && key.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key.tStart = t;  // (not accounting for frame time here)
      key.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key.clearEvents(); });
    }
    
    // if key is active this frame...
    if (key.status === PsychoJS.Status.STARTED) {
      let theseKeys = key.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_allKeys = _key_allKeys.concat(theseKeys);
      if (_key_allKeys.length > 0) {
        key.keys = _key_allKeys[_key_allKeys.length - 1].name;  // just the last key pressed
        key.rt = _key_allKeys[_key_allKeys.length - 1].rt;
        key.duration = _key_allKeys[_key_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    transition_msg1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function transition_msg1RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'transition_msg1' ---
    transition_msg1Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('transition_msg1.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key.corr, level);
    }
    psychoJS.experiment.addData('key.keys', key.keys);
    if (typeof key.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key.rt', key.rt);
        psychoJS.experiment.addData('key.duration', key.duration);
        routineTimer.reset();
        }
    
    key.stop();
    // the Routine "transition_msg1" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var pretesting_trialMaxDurationReached;
var _key_resp_pretesting_allKeys;
var pretesting_trialMaxDuration;
var pretesting_trialComponents;
function pretesting_trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'pretesting_trial' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    pretesting_trialClock.reset();
    routineTimer.reset();
    pretesting_trialMaxDurationReached = false;
    // update component parameters for each repeat
    shape1_img_test_12.setPos([place1[0], place1[1]]);
    shape1_img_test_12.setSize([size[0], size[1]]);
    shape1_img_test_12.setImage((("task/stimuli/shapes/" + shape_dict[shape1]) + ".png"));
    shape2_img_test_12.setPos([place2[0], place2[1]]);
    shape2_img_test_12.setSize([size[0], size[1]]);
    shape2_img_test_12.setImage((("task/stimuli/shapes/" + shape_dict[shape2]) + ".png"));
    shape3_img_test_12.setPos([place3[0], place3[1]]);
    shape3_img_test_12.setSize([size[0], size[1]]);
    shape3_img_test_12.setImage((("task/stimuli/shapes/" + shape_dict[shape3]) + ".png"));
    shape4_img_test_12.setPos([place4[0], place4[1]]);
    shape4_img_test_12.setSize([size[0], size[1]]);
    shape4_img_test_12.setImage((("task/stimuli/shapes/" + shape_dict[shape4]) + ".png"));
    shape5_img_test_12.setPos([place5[0], place5[1]]);
    shape5_img_test_12.setSize([size[0], size[1]]);
    shape5_img_test_12.setImage((("task/stimuli/shapes/" + shape_dict[shape5]) + ".png"));
    NumTrialRemaining_test_12.setText((("You are on " + (num_completed + 1).toString()) + " of 25 practice trials"));
    // Run 'Begin Routine' code from code_16
    psychoJS.experiment.addData("trial_index", trial_ind);
    psychoJS.experiment.addData("type", "600_trials");
    psychoJS.experiment.addData("num_completed", num_completed);
    psychoJS.experiment.addData("counter", counter);
    if ((location_dict[distr] === "left")) {
        x_pos_medal_test = (- 0.6);
    } else {
        x_pos_medal_test = 0.6;
    }
    
    horse_left.setImage((("task/stimuli/horses/" + color_dict[left_distr]) + "_payoff.png"));
    horse_right.setImage((("task/stimuli/horses/" + color_dict[right_distr]) + "_payoff.png"));
    key_resp_pretesting.keys = undefined;
    key_resp_pretesting.rt = undefined;
    _key_resp_pretesting_allKeys = [];
    psychoJS.experiment.addData('pretesting_trial.started', globalClock.getTime());
    pretesting_trialMaxDuration = null
    // keep track of which components have finished
    pretesting_trialComponents = [];
    pretesting_trialComponents.push(shape1_img_test_12);
    pretesting_trialComponents.push(shape2_img_test_12);
    pretesting_trialComponents.push(shape3_img_test_12);
    pretesting_trialComponents.push(shape4_img_test_12);
    pretesting_trialComponents.push(shape5_img_test_12);
    pretesting_trialComponents.push(NumTrialRemaining_test_12);
    pretesting_trialComponents.push(horse_left);
    pretesting_trialComponents.push(horse_right);
    pretesting_trialComponents.push(key_resp_pretesting);
    pretesting_trialComponents.push(text_intro1111_2);
    
    pretesting_trialComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function pretesting_trialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'pretesting_trial' ---
    // get current time
    t = pretesting_trialClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *shape1_img_test_12* updates
    if (t >= 0.0 && shape1_img_test_12.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_test_12.tStart = t;  // (not accounting for frame time here)
      shape1_img_test_12.frameNStart = frameN;  // exact frame index
      
      shape1_img_test_12.setAutoDraw(true);
    }
    
    
    // if shape1_img_test_12 is active this frame...
    if (shape1_img_test_12.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape2_img_test_12* updates
    if (t >= 0.0 && shape2_img_test_12.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_test_12.tStart = t;  // (not accounting for frame time here)
      shape2_img_test_12.frameNStart = frameN;  // exact frame index
      
      shape2_img_test_12.setAutoDraw(true);
    }
    
    
    // if shape2_img_test_12 is active this frame...
    if (shape2_img_test_12.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape3_img_test_12* updates
    if (t >= 0.0 && shape3_img_test_12.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_test_12.tStart = t;  // (not accounting for frame time here)
      shape3_img_test_12.frameNStart = frameN;  // exact frame index
      
      shape3_img_test_12.setAutoDraw(true);
    }
    
    
    // if shape3_img_test_12 is active this frame...
    if (shape3_img_test_12.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape4_img_test_12* updates
    if (t >= 0.0 && shape4_img_test_12.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_test_12.tStart = t;  // (not accounting for frame time here)
      shape4_img_test_12.frameNStart = frameN;  // exact frame index
      
      shape4_img_test_12.setAutoDraw(true);
    }
    
    
    // if shape4_img_test_12 is active this frame...
    if (shape4_img_test_12.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *shape5_img_test_12* updates
    if (t >= 0.0 && shape5_img_test_12.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_test_12.tStart = t;  // (not accounting for frame time here)
      shape5_img_test_12.frameNStart = frameN;  // exact frame index
      
      shape5_img_test_12.setAutoDraw(true);
    }
    
    
    // if shape5_img_test_12 is active this frame...
    if (shape5_img_test_12.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *NumTrialRemaining_test_12* updates
    if (t >= 0.0 && NumTrialRemaining_test_12.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NumTrialRemaining_test_12.tStart = t;  // (not accounting for frame time here)
      NumTrialRemaining_test_12.frameNStart = frameN;  // exact frame index
      
      NumTrialRemaining_test_12.setAutoDraw(true);
    }
    
    
    // if NumTrialRemaining_test_12 is active this frame...
    if (NumTrialRemaining_test_12.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *horse_left* updates
    if (t >= 0.0 && horse_left.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left.tStart = t;  // (not accounting for frame time here)
      horse_left.frameNStart = frameN;  // exact frame index
      
      horse_left.setAutoDraw(true);
    }
    
    
    // if horse_left is active this frame...
    if (horse_left.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *horse_right* updates
    if (t >= 0.0 && horse_right.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right.tStart = t;  // (not accounting for frame time here)
      horse_right.frameNStart = frameN;  // exact frame index
      
      horse_right.setAutoDraw(true);
    }
    
    
    // if horse_right is active this frame...
    if (horse_right.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_pretesting* updates
    if (t >= 0.0 && key_resp_pretesting.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_pretesting.tStart = t;  // (not accounting for frame time here)
      key_resp_pretesting.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_pretesting.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_pretesting.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_pretesting.clearEvents(); });
    }
    
    // if key_resp_pretesting is active this frame...
    if (key_resp_pretesting.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_pretesting.getKeys({
        keyList: typeof ['left','right'] === 'string' ? [['left','right']] : ['left','right'], 
        waitRelease: false
      });
      _key_resp_pretesting_allKeys = _key_resp_pretesting_allKeys.concat(theseKeys);
      if (_key_resp_pretesting_allKeys.length > 0) {
        key_resp_pretesting.keys = _key_resp_pretesting_allKeys[_key_resp_pretesting_allKeys.length - 1].name;  // just the last key pressed
        key_resp_pretesting.rt = _key_resp_pretesting_allKeys[_key_resp_pretesting_allKeys.length - 1].rt;
        key_resp_pretesting.duration = _key_resp_pretesting_allKeys[_key_resp_pretesting_allKeys.length - 1].duration;
        // was this correct?
        if (key_resp_pretesting.keys == location_dict[distr]) {
            key_resp_pretesting.corr = 1;
        } else {
            key_resp_pretesting.corr = 0;
        }
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *text_intro1111_2* updates
    if (t >= 0.0 && text_intro1111_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro1111_2.tStart = t;  // (not accounting for frame time here)
      text_intro1111_2.frameNStart = frameN;  // exact frame index
      
      text_intro1111_2.setAutoDraw(true);
    }
    
    
    // if text_intro1111_2 is active this frame...
    if (text_intro1111_2.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    pretesting_trialComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function pretesting_trialRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'pretesting_trial' ---
    pretesting_trialComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('pretesting_trial.stopped', globalClock.getTime());
    // Run 'End Routine' code from code_16
    if ((key_resp_pretesting.keys === "left")) {
        x_pos_response_test = (- 0.6);
    } else {
        x_pos_response_test = 0.6;
    }
    pretesting_keys.push(key_resp_pretesting.keys);
    pretesting_corr.push(key_resp_pretesting.corr);
    
    // was no response the correct answer?!
    if (key_resp_pretesting.keys === undefined) {
      if (['None','none',undefined].includes(location_dict[distr])) {
         key_resp_pretesting.corr = 1;  // correct non-response
      } else {
         key_resp_pretesting.corr = 0;  // failed to respond (incorrectly)
      }
    }
    // store data for current loop
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_pretesting.corr, level);
    }
    psychoJS.experiment.addData('key_resp_pretesting.keys', key_resp_pretesting.keys);
    psychoJS.experiment.addData('key_resp_pretesting.corr', key_resp_pretesting.corr);
    if (typeof key_resp_pretesting.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_pretesting.rt', key_resp_pretesting.rt);
        psychoJS.experiment.addData('key_resp_pretesting.duration', key_resp_pretesting.duration);
        routineTimer.reset();
        }
    
    key_resp_pretesting.stop();
    // the Routine "pretesting_trial" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var pretesting_trial_responseMaxDurationReached;
var pretesting_trial_responseMaxDuration;
var pretesting_trial_responseComponents;
function pretesting_trial_responseRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'pretesting_trial_response' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    pretesting_trial_responseClock.reset(routineTimer.getTime());
    routineTimer.add(0.100000);
    pretesting_trial_responseMaxDurationReached = false;
    // update component parameters for each repeat
    shape1_img_test_13.setPos([place1[0], place1[1]]);
    shape1_img_test_13.setSize([size[0], size[1]]);
    shape1_img_test_13.setImage((("task/stimuli/shapes/" + shape_dict[shape1]) + ".png"));
    shape2_img_test_13.setPos([place2[0], place2[1]]);
    shape2_img_test_13.setSize([size[0], size[1]]);
    shape2_img_test_13.setImage((("task/stimuli/shapes/" + shape_dict[shape2]) + ".png"));
    shape3_img_test_13.setPos([place3[0], place3[1]]);
    shape3_img_test_13.setSize([size[0], size[1]]);
    shape3_img_test_13.setImage((("task/stimuli/shapes/" + shape_dict[shape3]) + ".png"));
    shape4_img_test_13.setPos([place4[0], place4[1]]);
    shape4_img_test_13.setSize([size[0], size[1]]);
    shape4_img_test_13.setImage((("task/stimuli/shapes/" + shape_dict[shape4]) + ".png"));
    shape5_img_test_13.setPos([place5[0], place5[1]]);
    shape5_img_test_13.setSize([size[0], size[1]]);
    shape5_img_test_13.setImage((("task/stimuli/shapes/" + shape_dict[shape5]) + ".png"));
    horse_left_46.setImage((("task/stimuli/horses/" + color_dict[left_distr]) + "_payoff.png"));
    horse_right_46.setImage((("task/stimuli/horses/" + color_dict[right_distr]) + "_payoff.png"));
    response_indicator_21.setOpacity(opac);
    response_indicator_21.setPos([x_pos_response_test, (- 0.2)]);
    NumTrialRemaining_test_13.setText((("You are on " + (num_completed + 1).toString()) + " of 25 practice trials"));
    // Run 'Begin Routine' code from codetrainfeedback_2
    if (key_resp_pretesting.keys) {
        if (key_resp_pretesting.corr) {
            msg = "";
            opac = 1;
        } else {
            msg = "";
            opac = 1;
        }
    } else {
        msg = "Elapsed";
        opac = 0;
    }
    
    psychoJS.experiment.addData('pretesting_trial_response.started', globalClock.getTime());
    pretesting_trial_responseMaxDuration = null
    // keep track of which components have finished
    pretesting_trial_responseComponents = [];
    pretesting_trial_responseComponents.push(shape1_img_test_13);
    pretesting_trial_responseComponents.push(shape2_img_test_13);
    pretesting_trial_responseComponents.push(shape3_img_test_13);
    pretesting_trial_responseComponents.push(shape4_img_test_13);
    pretesting_trial_responseComponents.push(shape5_img_test_13);
    pretesting_trial_responseComponents.push(horse_left_46);
    pretesting_trial_responseComponents.push(horse_right_46);
    pretesting_trial_responseComponents.push(response_indicator_21);
    pretesting_trial_responseComponents.push(NumTrialRemaining_test_13);
    pretesting_trial_responseComponents.push(text_intro111_2);
    
    pre(testing_trial_responseComponents || []).forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function pretesting_trial_responseRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'pretesting_trial_response' ---
    // get current time
    t = pretesting_trial_responseClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *shape1_img_test_13* updates
    if (t >= 0.0 && shape1_img_test_13.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_test_13.tStart = t;  // (not accounting for frame time here)
      shape1_img_test_13.frameNStart = frameN;  // exact frame index
      
      shape1_img_test_13.setAutoDraw(true);
    }
    
    
    // if shape1_img_test_13 is active this frame...
    if (shape1_img_test_13.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (shape1_img_test_13.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      shape1_img_test_13.tStop = t;  // not accounting for scr refresh
      shape1_img_test_13.frameNStop = frameN;  // exact frame index
      // update status
      shape1_img_test_13.status = PsychoJS.Status.FINISHED;
      shape1_img_test_13.setAutoDraw(false);
    }
    
    
    // *shape2_img_test_13* updates
    if (t >= 0.0 && shape2_img_test_13.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_test_13.tStart = t;  // (not accounting for frame time here)
      shape2_img_test_13.frameNStart = frameN;  // exact frame index
      
      shape2_img_test_13.setAutoDraw(true);
    }
    
    
    // if shape2_img_test_13 is active this frame...
    if (shape2_img_test_13.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (shape2_img_test_13.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      shape2_img_test_13.tStop = t;  // not accounting for scr refresh
      shape2_img_test_13.frameNStop = frameN;  // exact frame index
      // update status
      shape2_img_test_13.status = PsychoJS.Status.FINISHED;
      shape2_img_test_13.setAutoDraw(false);
    }
    
    
    // *shape3_img_test_13* updates
    if (t >= 0.0 && shape3_img_test_13.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_test_13.tStart = t;  // (not accounting for frame time here)
      shape3_img_test_13.frameNStart = frameN;  // exact frame index
      
      shape3_img_test_13.setAutoDraw(true);
    }
    
    
    // if shape3_img_test_13 is active this frame...
    if (shape3_img_test_13.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (shape3_img_test_13.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      shape3_img_test_13.tStop = t;  // not accounting for scr refresh
      shape3_img_test_13.frameNStop = frameN;  // exact frame index
      // update status
      shape3_img_test_13.status = PsychoJS.Status.FINISHED;
      shape3_img_test_13.setAutoDraw(false);
    }
    
    
    // *shape4_img_test_13* updates
    if (t >= 0.0 && shape4_img_test_13.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_test_13.tStart = t;  // (not accounting for frame time here)
      shape4_img_test_13.frameNStart = frameN;  // exact frame index
      
      shape4_img_test_13.setAutoDraw(true);
    }
    
    
    // if shape4_img_test_13 is active this frame...
    if (shape4_img_test_13.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (shape4_img_test_13.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      shape4_img_test_13.tStop = t;  // not accounting for scr refresh
      shape4_img_test_13.frameNStop = frameN;  // exact frame index
      // update status
      shape4_img_test_13.status = PsychoJS.Status.FINISHED;
      shape4_img_test_13.setAutoDraw(false);
    }
    
    
    // *shape5_img_test_13* updates
    if (t >= 0.0 && shape5_img_test_13.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_test_13.tStart = t;  // (not accounting for frame time here)
      shape5_img_test_13.frameNStart = frameN;  // exact frame index
      
      shape5_img_test_13.setAutoDraw(true);
    }
    
    
    // if shape5_img_test_13 is active this frame...
    if (shape5_img_test_13.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (shape5_img_test_13.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      shape5_img_test_13.tStop = t;  // not accounting for scr refresh
      shape5_img_test_13.frameNStop = frameN;  // exact frame index
      // update status
      shape5_img_test_13.status = PsychoJS.Status.FINISHED;
      shape5_img_test_13.setAutoDraw(false);
    }
    
    
    // *horse_left_46* updates
    if (t >= 0.0 && horse_left_46.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_46.tStart = t;  // (not accounting for frame time here)
      horse_left_46.frameNStart = frameN;  // exact frame index
      
      horse_left_46.setAutoDraw(true);
    }
    
    
    // if horse_left_46 is active this frame...
    if (horse_left_46.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (horse_left_46.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      horse_left_46.tStop = t;  // not accounting for scr refresh
      horse_left_46.frameNStop = frameN;  // exact frame index
      // update status
      horse_left_46.status = PsychoJS.Status.FINISHED;
      horse_left_46.setAutoDraw(false);
    }
    
    
    // *horse_right_46* updates
    if (t >= 0.0 && horse_right_46.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_46.tStart = t;  // (not accounting for frame time here)
      horse_right_46.frameNStart = frameN;  // exact frame index
      
      horse_right_46.setAutoDraw(true);
    }
    
    
    // if horse_right_46 is active this frame...
    if (horse_right_46.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (horse_right_46.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      horse_right_46.tStop = t;  // not accounting for scr refresh
      horse_right_46.frameNStop = frameN;  // exact frame index
      // update status
      horse_right_46.status = PsychoJS.Status.FINISHED;
      horse_right_46.setAutoDraw(false);
    }
    
    
    // *response_indicator_21* updates
    if (t >= 0.0 && response_indicator_21.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      response_indicator_21.tStart = t;  // (not accounting for frame time here)
      response_indicator_21.frameNStart = frameN;  // exact frame index
      
      response_indicator_21.setAutoDraw(true);
    }
    
    
    // if response_indicator_21 is active this frame...
    if (response_indicator_21.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (response_indicator_21.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      response_indicator_21.tStop = t;  // not accounting for scr refresh
      response_indicator_21.frameNStop = frameN;  // exact frame index
      // update status
      response_indicator_21.status = PsychoJS.Status.FINISHED;
      response_indicator_21.setAutoDraw(false);
    }
    
    
    // *NumTrialRemaining_test_13* updates
    if (t >= 0.0 && NumTrialRemaining_test_13.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NumTrialRemaining_test_13.tStart = t;  // (not accounting for frame time here)
      NumTrialRemaining_test_13.frameNStart = frameN;  // exact frame index
      
      NumTrialRemaining_test_13.setAutoDraw(true);
    }
    
    
    // if NumTrialRemaining_test_13 is active this frame...
    if (NumTrialRemaining_test_13.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (NumTrialRemaining_test_13.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      NumTrialRemaining_test_13.tStop = t;  // not accounting for scr refresh
      NumTrialRemaining_test_13.frameNStop = frameN;  // exact frame index
      // update status
      NumTrialRemaining_test_13.status = PsychoJS.Status.FINISHED;
      NumTrialRemaining_test_13.setAutoDraw(false);
    }
    
    
    // *text_intro111_2* updates
    if (t >= 0.0 && text_intro111_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro111_2.tStart = t;  // (not accounting for frame time here)
      text_intro111_2.frameNStart = frameN;  // exact frame index
      
      text_intro111_2.setAutoDraw(true);
    }
    
    
    // if text_intro111_2 is active this frame...
    if (text_intro111_2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (text_intro111_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      text_intro111_2.tStop = t;  // not accounting for scr refresh
      text_intro111_2.frameNStop = frameN;  // exact frame index
      // update status
      text_intro111_2.status = PsychoJS.Status.FINISHED;
      text_intro111_2.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    pre(testing_trial_responseComponents || []).forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function pretesting_trial_responseRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'pretesting_trial_response' ---
    pre(testing_trial_responseComponents || []).forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('pretesting_trial_response.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (pretesting_trial_responseMaxDurationReached) {
        pretesting_trial_responseClock.add(pretesting_trial_responseMaxDuration);
    } else {
        pretesting_trial_responseClock.add(0.100000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var pretesting_feedbackMaxDurationReached;
var _key_resp_19_allKeys;
var pretesting_feedbackMaxDuration;
var pretesting_feedbackComponents;
function pretesting_feedbackRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'pretesting_feedback' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    pretesting_feedbackClock.reset();
    routineTimer.reset();
    pretesting_feedbackMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from code_test_feedback_5
    if (key_resp_pretesting.keys) {
        num_completed = (num_completed + 1);
        if (key_resp_pretesting.corr) {
            msg = "Correct";
            opac = 1;
            num_accurate = (num_accurate + 1);
            counter = (counter + 1);
            yes_money_opac = 1;
        } else {
            msg = "Incorrect";
            opac = 1;
            counter = Math.max((counter - 1), 0);
            no_money_opac = 1;
        }
    } else {
        msg = "Elapsed";
        opac = 0;
    }
    
    // Compute hypothetical bonus for this pretesting trial
    var pretest_bonus_msg = '';
    if (key_resp_pretesting.keys) {
        var key_pressed_side = key_resp_pretesting.keys;
        var chosen_distr_num = (key_pressed_side === location_dict[1]) ? 1 : 2;
        var chosen_color = color_dict[chosen_distr_num];
        var pretest_bonus;
        if (chosen_color === 'green') {
            pretest_bonus = 5;
        } else if (chosen_color === 'purple' && key_resp_pretesting.corr === 1) {
            pretest_bonus = 10;
        } else {
            pretest_bonus = 0;
        }
        pretest_bonus_msg = 'If this trial were selected, you would have received $' + pretest_bonus.toString() + '.';
        psychoJS.experiment.addData('pretest_hypothetical_bonus', pretest_bonus);
        psychoJS.experiment.addData('pretest_chosen_color', chosen_color);
    } else {
        pretest_bonus_msg = '';
    }
    
    text_feedback_test_5.setText(msg);
    text_pretest_bonus.setText(pretest_bonus_msg);
    NumTrialRemaining_testfeedback_6.setText((("You are on " + num_completed.toString()) + " of 25 practice trials"));
    medal_7.setOpacity(opac);
    medal_7.setPos([x_pos_medal_test, (- 0.36)]);
    response_indicator_23.setOpacity(opac);
    response_indicator_23.setPos([x_pos_response_test, (- 0.2)]);
    horse_left_47.setImage((("task/stimuli/horses/" + color_dict[left_distr]) + "_payoff.png"));
    horse_right_47.setImage((("task/stimuli/horses/" + color_dict[right_distr]) + "_payoff.png"));
    key_resp_19.keys = undefined;
    key_resp_19.rt = undefined;
    _key_resp_19_allKeys = [];
    psychoJS.experiment.addData('pretesting_feedback.started', globalClock.getTime());
    pretesting_feedbackMaxDuration = null
    // keep track of which components have finished
    pretesting_feedbackComponents = [];
    pretesting_feedbackComponents.push(text_feedback_test_5);
    pretesting_feedbackComponents.push(text_pretest_bonus);
    pretesting_feedbackComponents.push(NumTrialRemaining_testfeedback_6);
    pretesting_feedbackComponents.push(medal_7);
    pretesting_feedbackComponents.push(response_indicator_23);
    pretesting_feedbackComponents.push(horse_left_47);
    pretesting_feedbackComponents.push(horse_right_47);
    pretesting_feedbackComponents.push(key_resp_19);
    pretesting_feedbackComponents.push(textintro1_2);
    
    pretesting_feedbackComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function pretesting_feedbackRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'pretesting_feedback' ---
    // get current time
    t = pretesting_feedbackClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_feedback_test_5* updates
    if (t >= 0.0 && text_feedback_test_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_feedback_test_5.tStart = t;  // (not accounting for frame time here)
      text_feedback_test_5.frameNStart = frameN;  // exact frame index
      
      text_feedback_test_5.setAutoDraw(true);
    }
    
    
    // if text_feedback_test_5 is active this frame...
    if (text_feedback_test_5.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *text_pretest_bonus* updates
    if (t >= 0.0 && text_pretest_bonus.status === PsychoJS.Status.NOT_STARTED) {
      text_pretest_bonus.tStart = t;
      text_pretest_bonus.frameNStart = frameN;
      text_pretest_bonus.setAutoDraw(true);
    }
    if (text_pretest_bonus.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *NumTrialRemaining_testfeedback_6* updates
    if (t >= 0.0 && NumTrialRemaining_testfeedback_6.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NumTrialRemaining_testfeedback_6.tStart = t;  // (not accounting for frame time here)
      NumTrialRemaining_testfeedback_6.frameNStart = frameN;  // exact frame index
      
      NumTrialRemaining_testfeedback_6.setAutoDraw(true);
    }
    
    
    // if NumTrialRemaining_testfeedback_6 is active this frame...
    if (NumTrialRemaining_testfeedback_6.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *medal_7* updates
    if (t >= 0.0 && medal_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      medal_7.tStart = t;  // (not accounting for frame time here)
      medal_7.frameNStart = frameN;  // exact frame index
      
      medal_7.setAutoDraw(true);
    }
    
    
    // if medal_7 is active this frame...
    if (medal_7.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *response_indicator_23* updates
    if (t >= 0.0 && response_indicator_23.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      response_indicator_23.tStart = t;  // (not accounting for frame time here)
      response_indicator_23.frameNStart = frameN;  // exact frame index
      
      response_indicator_23.setAutoDraw(true);
    }
    
    
    // if response_indicator_23 is active this frame...
    if (response_indicator_23.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *horse_left_47* updates
    if (t >= 0.0 && horse_left_47.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_47.tStart = t;  // (not accounting for frame time here)
      horse_left_47.frameNStart = frameN;  // exact frame index
      
      horse_left_47.setAutoDraw(true);
    }
    
    
    // if horse_left_47 is active this frame...
    if (horse_left_47.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *horse_right_47* updates
    if (t >= 0.0 && horse_right_47.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_47.tStart = t;  // (not accounting for frame time here)
      horse_right_47.frameNStart = frameN;  // exact frame index
      
      horse_right_47.setAutoDraw(true);
    }
    
    
    // if horse_right_47 is active this frame...
    if (horse_right_47.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_19* updates
    if (t >= 0.0 && key_resp_19.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_19.tStart = t;  // (not accounting for frame time here)
      key_resp_19.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_19.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_19.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_19.clearEvents(); });
    }
    
    // if key_resp_19 is active this frame...
    if (key_resp_19.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_19.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_19_allKeys = _key_resp_19_allKeys.concat(theseKeys);
      if (_key_resp_19_allKeys.length > 0) {
        key_resp_19.keys = _key_resp_19_allKeys[_key_resp_19_allKeys.length - 1].name;  // just the last key pressed
        key_resp_19.rt = _key_resp_19_allKeys[_key_resp_19_allKeys.length - 1].rt;
        key_resp_19.duration = _key_resp_19_allKeys[_key_resp_19_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *textintro1_2* updates
    if (t >= 0.0 && textintro1_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textintro1_2.tStart = t;  // (not accounting for frame time here)
      textintro1_2.frameNStart = frameN;  // exact frame index
      
      textintro1_2.setAutoDraw(true);
    }
    
    
    // if textintro1_2 is active this frame...
    if (textintro1_2.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    pretesting_feedbackComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function pretesting_feedbackRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'pretesting_feedback' ---
    pretesting_feedbackComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('pretesting_feedback.stopped', globalClock.getTime());
    // Run 'End Routine' code from code_test_feedback_5
    opac = 0;
    yes_money_opac = 0;
    no_money_opac = 0;
    
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_19.corr, level);
    }
    psychoJS.experiment.addData('key_resp_19.keys', key_resp_19.keys);
    if (typeof key_resp_19.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_19.rt', key_resp_19.rt);
        psychoJS.experiment.addData('key_resp_19.duration', key_resp_19.duration);
        routineTimer.reset();
        }
    
    key_resp_19.stop();
    // the Routine "pretesting_feedback" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var transition_msgMaxDurationReached;
var _key_resp_18_allKeys;
var transition_msgMaxDuration;
var transition_msgComponents;
function transition_msgRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'transition_msg' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    transition_msgClock.reset();
    routineTimer.reset();
    transition_msgMaxDurationReached = false;
    // update component parameters for each repeat
    key_resp_18.keys = undefined;
    key_resp_18.rt = undefined;
    _key_resp_18_allKeys = [];
    // Run 'Begin Routine' code from code_13
    num_completed = 0;
    counter = 0;
    num_accurate = 0;
    
    psychoJS.experiment.addData('transition_msg.started', globalClock.getTime());
    transition_msgMaxDuration = null
    // keep track of which components have finished
    transition_msgComponents = [];
    transition_msgComponents.push(text_transition_top);
    transition_msgComponents.push(text_transition_bold);
    transition_msgComponents.push(text_transition_bottom);
    transition_msgComponents.push(key_resp_18);
    
    transition_msgComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function transition_msgRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'transition_msg' ---
    // get current time
    t = transition_msgClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_transition_top* updates
    if (t >= 0.0 && text_transition_top.status === PsychoJS.Status.NOT_STARTED) {
      text_transition_top.tStart = t;
      text_transition_top.frameNStart = frameN;
      text_transition_top.setAutoDraw(true);
    }
    if (text_transition_top.status === PsychoJS.Status.STARTED) {}
    
    // *text_transition_bold* updates
    if (t >= 0.0 && text_transition_bold.status === PsychoJS.Status.NOT_STARTED) {
      text_transition_bold.tStart = t;
      text_transition_bold.frameNStart = frameN;
      text_transition_bold.setAutoDraw(true);
    }
    if (text_transition_bold.status === PsychoJS.Status.STARTED) {}
    
    // *text_transition_bottom* updates
    if (t >= 0.0 && text_transition_bottom.status === PsychoJS.Status.NOT_STARTED) {
      text_transition_bottom.tStart = t;
      text_transition_bottom.frameNStart = frameN;
      text_transition_bottom.setAutoDraw(true);
    }
    if (text_transition_bottom.status === PsychoJS.Status.STARTED) {}
    
    
    // *key_resp_18* updates
    if (t >= 0.0 && key_resp_18.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_18.tStart = t;  // (not accounting for frame time here)
      key_resp_18.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_18.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_18.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_18.clearEvents(); });
    }
    
    // if key_resp_18 is active this frame...
    if (key_resp_18.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_18.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_18_allKeys = _key_resp_18_allKeys.concat(theseKeys);
      if (_key_resp_18_allKeys.length > 0) {
        key_resp_18.keys = _key_resp_18_allKeys[_key_resp_18_allKeys.length - 1].name;  // just the last key pressed
        key_resp_18.rt = _key_resp_18_allKeys[_key_resp_18_allKeys.length - 1].rt;
        key_resp_18.duration = _key_resp_18_allKeys[_key_resp_18_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    transition_msgComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function transition_msgRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'transition_msg' ---
    transition_msgComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('transition_msg.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_18.corr, level);
    }
    psychoJS.experiment.addData('key_resp_18.keys', key_resp_18.keys);
    if (typeof key_resp_18.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_18.rt', key_resp_18.rt);
        psychoJS.experiment.addData('key_resp_18.duration', key_resp_18.duration);
        routineTimer.reset();
        }
    
    key_resp_18.stop();
    // the Routine "transition_msg" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var testing_trialMaxDurationReached;
var testing_trialMaxDuration;
var testing_trialComponents;
var testing_trial_maskMaxDurationReached;
var _key_resp_testing_allKeys;
var testing_trial_maskMaxDuration;
var testing_trial_maskComponents;
function testing_trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'testing_trial' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    testing_trialClock.reset(routineTimer.getTime());
    routineTimer.add(2.000000);
    testing_trialMaxDurationReached = false;
    // update component parameters for each repeat
    shape1_img_test.setPos([place1[0], place1[1]]);
    shape1_img_test.setSize([size[0], size[1]]);
    shape1_img_test.setImage((("task/stimuli/shapes/" + shape_dict[shape1]) + ".png"));
    shape2_img_test.setPos([place2[0], place2[1]]);
    shape2_img_test.setSize([size[0], size[1]]);
    shape2_img_test.setImage((("task/stimuli/shapes/" + shape_dict[shape2]) + ".png"));
    shape3_img_test.setPos([place3[0], place3[1]]);
    shape3_img_test.setSize([size[0], size[1]]);
    shape3_img_test.setImage((("task/stimuli/shapes/" + shape_dict[shape3]) + ".png"));
    shape4_img_test.setPos([place4[0], place4[1]]);
    shape4_img_test.setSize([size[0], size[1]]);
    shape4_img_test.setImage((("task/stimuli/shapes/" + shape_dict[shape4]) + ".png"));
    shape5_img_test.setPos([place5[0], place5[1]]);
    shape5_img_test.setSize([size[0], size[1]]);
    shape5_img_test.setImage((("task/stimuli/shapes/" + shape_dict[shape5]) + ".png"));
    NumTrialRemaining_test.setText((((("You are on " + (num_completed + 1).toString()) + " of ") + (num_total - 100).toString()) + " testing trials"));
    // Run 'Begin Routine' code from code_4
    psychoJS.experiment.addData("trial_index", trial_ind);
    psychoJS.experiment.addData("type", "600_trials");
    psychoJS.experiment.addData("num_completed", num_completed);
    psychoJS.experiment.addData("counter", counter);
    if ((location_dict[distr] === "left")) {
        x_pos_medal_test = (- 0.6);
    } else {
        x_pos_medal_test = 0.6;
    }
    
    horse_left_7.setImage((("task/stimuli/horses/" + color_dict[left_distr]) + "_payoff.png"));
    horse_right_7.setImage((("task/stimuli/horses/" + color_dict[right_distr]) + "_payoff.png"));
    psychoJS.experiment.addData('testing_trial.started', globalClock.getTime());
    testing_trialMaxDuration = 2.0;
    // Reset _2 objects from previous mask to prevent bleed-through
    for (const _obj of [shape1_img_test_2, shape2_img_test_2, shape3_img_test_2, shape4_img_test_2, shape5_img_test_2,
                        horse_left_8, horse_right_8, NumTrialRemaining_test_2]) {
      _obj.setAutoDraw(false);
      _obj.status = PsychoJS.Status.NOT_STARTED;
    }
    // keep track of which components have finished
    testing_trialComponents = [];
    testing_trialComponents.push(shape1_img_test);
    testing_trialComponents.push(shape2_img_test);
    testing_trialComponents.push(shape3_img_test);
    testing_trialComponents.push(shape4_img_test);
    testing_trialComponents.push(shape5_img_test);
    testing_trialComponents.push(NumTrialRemaining_test);
    testing_trialComponents.push(horse_left_7);
    testing_trialComponents.push(horse_right_7);
    
    testing_trialComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function testing_trialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'testing_trial' ---
    // get current time
    t = testing_trialClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // is it time to end the Routine? (based on local clock)
    if (t > testing_trialMaxDuration) {
        testing_trialMaxDurationReached = true
        continueRoutine = false
    }
    
    // *shape1_img_test* updates
    if (t >= 0.0 && shape1_img_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_test.tStart = t;  // (not accounting for frame time here)
      shape1_img_test.frameNStart = frameN;  // exact frame index
      
      shape1_img_test.setAutoDraw(true);
    }
    
    
    // if shape1_img_test is active this frame...
    if (shape1_img_test.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 2.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (shape1_img_test.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape1_img_test.tStop = t;
      shape1_img_test.frameNStop = frameN;
      shape1_img_test.setImage('task/stimuli/shapes/star.png'); // swap in-place, no hide
      shape1_img_test.status = PsychoJS.Status.FINISHED;
    }
    
    
    // *shape2_img_test* updates
    if (t >= 0.0 && shape2_img_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_test.tStart = t;  // (not accounting for frame time here)
      shape2_img_test.frameNStart = frameN;  // exact frame index
      
      shape2_img_test.setAutoDraw(true);
    }
    
    
    // if shape2_img_test is active this frame...
    if (shape2_img_test.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 2.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (shape2_img_test.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape2_img_test.tStop = t;
      shape2_img_test.frameNStop = frameN;
      shape2_img_test.setImage('task/stimuli/shapes/star.png'); // swap in-place, no hide
      shape2_img_test.status = PsychoJS.Status.FINISHED;
    }
    
    
    // *shape3_img_test* updates
    if (t >= 0.0 && shape3_img_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_test.tStart = t;  // (not accounting for frame time here)
      shape3_img_test.frameNStart = frameN;  // exact frame index
      
      shape3_img_test.setAutoDraw(true);
    }
    
    
    // if shape3_img_test is active this frame...
    if (shape3_img_test.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 2.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (shape3_img_test.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape3_img_test.tStop = t;
      shape3_img_test.frameNStop = frameN;
      shape3_img_test.setImage('task/stimuli/shapes/star.png'); // swap in-place, no hide
      shape3_img_test.status = PsychoJS.Status.FINISHED;
    }
    
    
    // *shape4_img_test* updates
    if (t >= 0.0 && shape4_img_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_test.tStart = t;  // (not accounting for frame time here)
      shape4_img_test.frameNStart = frameN;  // exact frame index
      
      shape4_img_test.setAutoDraw(true);
    }
    
    
    // if shape4_img_test is active this frame...
    if (shape4_img_test.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 2.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (shape4_img_test.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape4_img_test.tStop = t;
      shape4_img_test.frameNStop = frameN;
      shape4_img_test.setImage('task/stimuli/shapes/star.png'); // swap in-place, no hide
      shape4_img_test.status = PsychoJS.Status.FINISHED;
    }
    
    
    // *shape5_img_test* updates
    if (t >= 0.0 && shape5_img_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_test.tStart = t;  // (not accounting for frame time here)
      shape5_img_test.frameNStart = frameN;  // exact frame index
      
      shape5_img_test.setAutoDraw(true);
    }
    
    
    // if shape5_img_test is active this frame...
    if (shape5_img_test.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 2.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (shape5_img_test.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape5_img_test.tStop = t;
      shape5_img_test.frameNStop = frameN;
      shape5_img_test.setImage('task/stimuli/shapes/star.png'); // swap in-place, no hide
      shape5_img_test.status = PsychoJS.Status.FINISHED;
    }
    

    
    // *NumTrialRemaining_test* updates
    if (t >= 0.0 && NumTrialRemaining_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NumTrialRemaining_test.tStart = t;  // (not accounting for frame time here)
      NumTrialRemaining_test.frameNStart = frameN;  // exact frame index
      
      NumTrialRemaining_test.setAutoDraw(true);
    }
    
    
    // if NumTrialRemaining_test is active this frame...
    if (NumTrialRemaining_test.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 2.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (NumTrialRemaining_test.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      NumTrialRemaining_test.tStop = t;
      NumTrialRemaining_test.frameNStop = frameN;
      NumTrialRemaining_test.status = PsychoJS.Status.FINISHED; // keep drawing
    }
    
    
    // *horse_left_7* updates
    if (t >= 0.0 && horse_left_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_7.tStart = t;  // (not accounting for frame time here)
      horse_left_7.frameNStart = frameN;  // exact frame index
      
      horse_left_7.setAutoDraw(true);
    }
    
    
    // if horse_left_7 is active this frame...
    if (horse_left_7.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 2.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (horse_left_7.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      horse_left_7.tStop = t;
      horse_left_7.frameNStop = frameN;
      horse_left_7.status = PsychoJS.Status.FINISHED; // keep drawing
    }
    
    
    // *horse_right_7* updates
    if (t >= 0.0 && horse_right_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_7.tStart = t;  // (not accounting for frame time here)
      horse_right_7.frameNStart = frameN;  // exact frame index
      
      horse_right_7.setAutoDraw(true);
    }
    
    
    // if horse_right_7 is active this frame...
    if (horse_right_7.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 2.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (horse_right_7.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      horse_right_7.tStop = t;
      horse_right_7.frameNStop = frameN;
      horse_right_7.status = PsychoJS.Status.FINISHED; // keep drawing
    }
    
    
          
      // *text_intro1111* updates
      if (t >= 0.0 && text_intro1111.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        text_intro1111.tStart = t;  // (not accounting for frame time here)
        text_intro1111.frameNStart = frameN;  // exact frame index
        
        text_intro1111.setAutoDraw(true);
      }
      
      
      // if text_intro1111 is active this frame...
      if (text_intro1111.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = 0.0 + 2.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (text_intro1111.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        text_intro1111.tStop = t;
        text_intro1111.frameNStop = frameN;
        text_intro1111.status = PsychoJS.Status.FINISHED; // keep drawing
      }
      
      // check for quit (typically the Esc key)
      if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
        return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
      }
      
      // check if the Routine should terminate
      if (!continueRoutine) {  // a component has requested a forced-end of Routine
        routineForceEnded = true;
        return Scheduler.Event.NEXT;
      }
      
      continueRoutine = false;  // reverts to True if at least one component still running
      testing_trialComponents.forEach( function(thisComponent) {
        if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
          continueRoutine = true;
        }
      });
      
      // refresh the screen if continuing
      if (continueRoutine && routineTimer.getTime() > 0) {
        return Scheduler.Event.FLIP_REPEAT;
      } else {
        return Scheduler.Event.NEXT;
      }
    };
  }
  
  
function testing_trialRoutineEnd(snapshot) {
    return async function () {
      //--- Ending Routine 'testing_trial' ---
      // Objects keep drawing continuously from EachFrame image swap — no hide/re-show needed
            psychoJS.experiment.addData('testing_trial.stopped', globalClock.getTime());
      if (routineForceEnded) {
          routineTimer.reset();} else if (testing_trialMaxDurationReached) {
          testing_trialClock.add(testing_trialMaxDuration);
      } else {
          testing_trialClock.add(2.000000);
      }
      // Routines running outside a loop should always advance the datafile row
      if (currentLoop === psychoJS.experiment) {
        psychoJS.experiment.nextEntry(snapshot);
      }
      return Scheduler.Event.NEXT;
    }
  }
  
  

function testing_trial_maskRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot);
    t = 0; frameN = -1; continueRoutine = true; routineForceEnded = false;
    testing_trial_maskClock.reset(routineTimer.getTime());
    routineTimer.add(0.500000);
    testing_trial_maskMaxDurationReached = false;
    shape1_img_test_2.setPos([place1[0], place1[1]]); shape1_img_test_2.setSize([size[0], size[1]]); shape1_img_test_2.setImage('task/stimuli/shapes/star.png'); shape1_img_test_2.setOpacity(1);
    shape2_img_test_2.setPos([place2[0], place2[1]]); shape2_img_test_2.setSize([size[0], size[1]]); shape2_img_test_2.setImage('task/stimuli/shapes/star.png'); shape2_img_test_2.setOpacity(1);
    shape3_img_test_2.setPos([place3[0], place3[1]]); shape3_img_test_2.setSize([size[0], size[1]]); shape3_img_test_2.setImage('task/stimuli/shapes/star.png'); shape3_img_test_2.setOpacity(1);
    shape4_img_test_2.setPos([place4[0], place4[1]]); shape4_img_test_2.setSize([size[0], size[1]]); shape4_img_test_2.setImage('task/stimuli/shapes/star.png'); shape4_img_test_2.setOpacity(1);
    shape5_img_test_2.setPos([place5[0], place5[1]]); shape5_img_test_2.setSize([size[0], size[1]]); shape5_img_test_2.setImage('task/stimuli/shapes/star.png'); shape5_img_test_2.setOpacity(1);
    horse_left_8.setImage((("task/stimuli/horses/" + color_dict[left_distr]) + "_payoff.png"));
    horse_right_8.setImage((("task/stimuli/horses/" + color_dict[right_distr]) + "_payoff.png"));
    NumTrialRemaining_test_2.setText((((("You are on " + (num_completed + 1).toString()) + " of ") + (num_total - 100).toString()) + " testing trials"));
    key_resp_testing.keys = undefined; key_resp_testing.rt = undefined; _key_resp_testing_allKeys = [];
    testing_trial_maskMaxDuration = 0.5;
    testing_trial_maskComponents = [];
    testing_trial_maskComponents.push(shape1_img_test_2); testing_trial_maskComponents.push(shape2_img_test_2);
    testing_trial_maskComponents.push(shape3_img_test_2); testing_trial_maskComponents.push(shape4_img_test_2);
    testing_trial_maskComponents.push(shape5_img_test_2); testing_trial_maskComponents.push(NumTrialRemaining_test_2);
    testing_trial_maskComponents.push(horse_left_8); testing_trial_maskComponents.push(horse_right_8);
    testing_trial_maskComponents.push(key_resp_testing); testing_trial_maskComponents.push(text_intro1111);
    for (const thisComponent of testing_trial_maskComponents)
      if ('status' in thisComponent) thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}

function testing_trial_maskRoutineEachFrame() {
  return async function () {
    t = testing_trial_maskClock.getTime(); frameN = frameN + 1;
    if (t > testing_trial_maskMaxDuration) { testing_trial_maskMaxDurationReached = true; continueRoutine = false; }
    var maskFrameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;
    for (const img of [shape1_img_test_2, shape2_img_test_2, shape3_img_test_2, shape4_img_test_2, shape5_img_test_2,
                       NumTrialRemaining_test_2, horse_left_8, horse_right_8, text_intro1111]) {
      if (t >= 0.0 && img.status === PsychoJS.Status.NOT_STARTED) {
        img.tStart = t; img.frameNStart = frameN; img.setAutoDraw(true);
      }
      if (img.status === PsychoJS.Status.STARTED && t >= maskFrameRemains) {
        img.tStop = t; img.frameNStop = frameN; img.status = PsychoJS.Status.FINISHED; img.setAutoDraw(false);
      }
    }
    if (t >= 0.0 && key_resp_testing.status === PsychoJS.Status.NOT_STARTED) {
      key_resp_testing.tStart = t; key_resp_testing.frameNStart = frameN;
      psychoJS.window.callOnFlip(function() { key_resp_testing.clock.reset(); });
      psychoJS.window.callOnFlip(function() { key_resp_testing.start(); });
      psychoJS.window.callOnFlip(function() { key_resp_testing.clearEvents(); });
    }
    if (key_resp_testing.status === PsychoJS.Status.STARTED && t >= maskFrameRemains) {
      key_resp_testing.tStop = t; key_resp_testing.frameNStop = frameN; key_resp_testing.status = PsychoJS.Status.FINISHED;
    }
    if (key_resp_testing.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_testing.getKeys({keyList: ['left','right'], waitRelease: false});
      _key_resp_testing_allKeys = _key_resp_testing_allKeys.concat(theseKeys);
      if (_key_resp_testing_allKeys.length > 0) {
        key_resp_testing.keys = _key_resp_testing_allKeys[_key_resp_testing_allKeys.length - 1].name;
        key_resp_testing.rt = _key_resp_testing_allKeys[_key_resp_testing_allKeys.length - 1].rt;
        key_resp_testing.duration = _key_resp_testing_allKeys[_key_resp_testing_allKeys.length - 1].duration;
        key_resp_testing.corr = (key_resp_testing.keys == location_dict[distr]) ? 1 : 0;
        continueRoutine = false;
      }
    }
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0)
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    if (!continueRoutine) { routineForceEnded = true; return Scheduler.Event.NEXT; }
    continueRoutine = false;
    for (const thisComponent of testing_trial_maskComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) { continueRoutine = true; break; }
    return (continueRoutine && routineTimer.getTime() > 0) ? Scheduler.Event.FLIP_REPEAT : Scheduler.Event.NEXT;
  };
}

function testing_trial_maskRoutineEnd(snapshot) {
  return async function () {
    for (const thisComponent of testing_trial_maskComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') thisComponent.setAutoDraw(false);
      if ('status' in thisComponent) thisComponent.status = PsychoJS.Status.NOT_STARTED;
    }
    // Set response indicator and opac
    if (key_resp_testing.keys === 'left') { x_pos_response_test = (- 0.6); opac = 1; }
    else if (key_resp_testing.keys === 'right') { x_pos_response_test = 0.6; opac = 1; }
    else { x_pos_response_test = 0; opac = 0; }
    // Record trial data
    testing_keys.push(key_resp_testing.keys);
    testing_corr.push(key_resp_testing.corr);
    var trial_chose_color;
    if (key_resp_testing.keys === 'left') trial_chose_color = color_dict[left_distr];
    else if (key_resp_testing.keys === 'right') trial_chose_color = color_dict[right_distr];
    else trial_chose_color = 'none';
    testing_colors.push(trial_chose_color);
    if (key_resp_testing.keys === undefined) {
      key_resp_testing.corr = (['None','none',undefined].includes(location_dict[distr])) ? 1 : 0;
    }
    if (currentLoop instanceof MultiStairHandler) currentLoop.addResponse(key_resp_testing.corr, level);
    psychoJS.experiment.addData('key_resp_testing.keys', key_resp_testing.keys);
    psychoJS.experiment.addData('key_resp_testing.corr', key_resp_testing.corr);
    if (typeof key_resp_testing.keys !== 'undefined') {
      psychoJS.experiment.addData('key_resp_testing.rt', key_resp_testing.rt);
      psychoJS.experiment.addData('key_resp_testing.duration', key_resp_testing.duration);
      routineTimer.reset();
    }
    key_resp_testing.stop();
    // Track missed trials for repeat pass
    if (!key_resp_testing.keys) {
      repeatRows.push(trial_ind - 1);
    }
    if (routineForceEnded) routineTimer.reset();
    else if (testing_trial_maskMaxDurationReached) testing_trial_maskClock.add(testing_trial_maskMaxDuration);
    else testing_trial_maskClock.add(0.500000);
    if (currentLoop === psychoJS.experiment) psychoJS.experiment.nextEntry(snapshot);
    return Scheduler.Event.NEXT;
  }
}

var testing_trial_responseMaxDurationReached;
var testing_trial_responseMaxDuration;
var testing_trial_responseComponents = [];
function testing_trial_responseRoutineBegin(snapshot) {
    return async function () {
      TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
      
      //--- Prepare to start Routine 'testing_trial_response' ---
      t = 0;
      frameN = -1;
      continueRoutine = true; // until we're told otherwise
      // keep track of whether this Routine was forcibly ended
      routineForceEnded = false;
      testing_trial_responseClock.reset(routineTimer.getTime());
      routineTimer.add(0.100000);
      testing_trial_responseMaxDurationReached = false;
      // update component parameters for each repeat
      shape1_img_test_2.setPos([place1[0], place1[1]]); shape1_img_test_2.setSize([size[0], size[1]]); shape1_img_test_2.setImage('task/stimuli/shapes/star.png'); shape1_img_test_2.setOpacity(1);
      shape2_img_test_2.setPos([place2[0], place2[1]]); shape2_img_test_2.setSize([size[0], size[1]]); shape2_img_test_2.setImage('task/stimuli/shapes/star.png'); shape2_img_test_2.setOpacity(1);
      shape3_img_test_2.setPos([place3[0], place3[1]]); shape3_img_test_2.setSize([size[0], size[1]]); shape3_img_test_2.setImage('task/stimuli/shapes/star.png'); shape3_img_test_2.setOpacity(1);
      shape4_img_test_2.setPos([place4[0], place4[1]]); shape4_img_test_2.setSize([size[0], size[1]]); shape4_img_test_2.setImage('task/stimuli/shapes/star.png'); shape4_img_test_2.setOpacity(1);
      shape5_img_test_2.setPos([place5[0], place5[1]]); shape5_img_test_2.setSize([size[0], size[1]]); shape5_img_test_2.setImage('task/stimuli/shapes/star.png'); shape5_img_test_2.setOpacity(1);
      horse_left_8.setImage((("task/stimuli/horses/" + color_dict[left_distr]) + "_payoff.png"));
      horse_right_8.setImage((("task/stimuli/horses/" + color_dict[right_distr]) + "_payoff.png"));
      response_indicator_3.setOpacity(opac);
      response_indicator_3.setPos([x_pos_response_test, (- 0.2)]);
      NumTrialRemaining_test_2.setText((((("You are on " + (num_completed + 1).toString()) + " of ") + (num_total - 100).toString()) + " testing trials"));
      // Run 'Begin Routine' code from codetrainfeedback
      // opac and x_pos_response_test already set by testing_trial_maskRoutineEnd
      
      psychoJS.experiment.addData('testing_trial_response.started', globalClock.getTime());
      testing_trial_responseMaxDuration = null
      // keep track of which components have finished
      testing_trial_responseComponents = [];
      testing_trial_responseComponents.push(shape1_img_test_2);
      testing_trial_responseComponents.push(shape2_img_test_2);
      testing_trial_responseComponents.push(shape3_img_test_2);
      testing_trial_responseComponents.push(shape4_img_test_2);
      testing_trial_responseComponents.push(shape5_img_test_2);
      testing_trial_responseComponents.push(horse_left_8);
      testing_trial_responseComponents.push(horse_right_8);
      testing_trial_responseComponents.push(response_indicator_3);
      testing_trial_responseComponents.push(NumTrialRemaining_test_2);
      testing_trial_responseComponents.push(text_intro111);
      
      (testing_trial_responseComponents || []).forEach( function(thisComponent) {
        if ('status' in thisComponent)
          thisComponent.status = PsychoJS.Status.NOT_STARTED;
         });
      return Scheduler.Event.NEXT;
    }
  }
  
  
function testing_trial_responseRoutineEachFrame() {
    return async function () {
      //--- Loop for each frame of Routine 'testing_trial_response' ---
      // get current time
      t = testing_trial_responseClock.getTime();
      frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
      // update/draw components on each frame
      
      // *shape1_img_test_2* updates
      if (t >= 0.0 && shape1_img_test_2.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        shape1_img_test_2.tStart = t;  // (not accounting for frame time here)
        shape1_img_test_2.frameNStart = frameN;  // exact frame index
        
        shape1_img_test_2.setAutoDraw(true);
      }
      
      
      // if shape1_img_test_2 is active this frame...
      if (shape1_img_test_2.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (shape1_img_test_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        shape1_img_test_2.tStop = t;  // not accounting for scr refresh
        shape1_img_test_2.frameNStop = frameN;  // exact frame index
        // update status
        shape1_img_test_2.status = PsychoJS.Status.FINISHED;
        shape1_img_test_2.setAutoDraw(false);
      }
      
      
      // *shape2_img_test_2* updates
      if (t >= 0.0 && shape2_img_test_2.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        shape2_img_test_2.tStart = t;  // (not accounting for frame time here)
        shape2_img_test_2.frameNStart = frameN;  // exact frame index
        
        shape2_img_test_2.setAutoDraw(true);
      }
      
      
      // if shape2_img_test_2 is active this frame...
      if (shape2_img_test_2.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (shape2_img_test_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        shape2_img_test_2.tStop = t;  // not accounting for scr refresh
        shape2_img_test_2.frameNStop = frameN;  // exact frame index
        // update status
        shape2_img_test_2.status = PsychoJS.Status.FINISHED;
        shape2_img_test_2.setAutoDraw(false);
      }
      
      
      // *shape3_img_test_2* updates
      if (t >= 0.0 && shape3_img_test_2.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        shape3_img_test_2.tStart = t;  // (not accounting for frame time here)
        shape3_img_test_2.frameNStart = frameN;  // exact frame index
        
        shape3_img_test_2.setAutoDraw(true);
      }
      
      
      // if shape3_img_test_2 is active this frame...
      if (shape3_img_test_2.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (shape3_img_test_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        shape3_img_test_2.tStop = t;  // not accounting for scr refresh
        shape3_img_test_2.frameNStop = frameN;  // exact frame index
        // update status
        shape3_img_test_2.status = PsychoJS.Status.FINISHED;
        shape3_img_test_2.setAutoDraw(false);
      }
      
      
      // *shape4_img_test_2* updates
      if (t >= 0.0 && shape4_img_test_2.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        shape4_img_test_2.tStart = t;  // (not accounting for frame time here)
        shape4_img_test_2.frameNStart = frameN;  // exact frame index
        
        shape4_img_test_2.setAutoDraw(true);
      }
      
      
      // if shape4_img_test_2 is active this frame...
      if (shape4_img_test_2.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (shape4_img_test_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        shape4_img_test_2.tStop = t;  // not accounting for scr refresh
        shape4_img_test_2.frameNStop = frameN;  // exact frame index
        // update status
        shape4_img_test_2.status = PsychoJS.Status.FINISHED;
        shape4_img_test_2.setAutoDraw(false);
      }
      
      
      // *shape5_img_test_2* updates
      if (t >= 0.0 && shape5_img_test_2.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        shape5_img_test_2.tStart = t;  // (not accounting for frame time here)
        shape5_img_test_2.frameNStart = frameN;  // exact frame index
        
        shape5_img_test_2.setAutoDraw(true);
      }
      
      
      // if shape5_img_test_2 is active this frame...
      if (shape5_img_test_2.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (shape5_img_test_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        shape5_img_test_2.tStop = t;  // not accounting for scr refresh
        shape5_img_test_2.frameNStop = frameN;  // exact frame index
        // update status
        shape5_img_test_2.status = PsychoJS.Status.FINISHED;
        shape5_img_test_2.setAutoDraw(false);
      }
      
      
      // *horse_left_8* updates
      if (t >= 0.0 && horse_left_8.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        horse_left_8.tStart = t;  // (not accounting for frame time here)
        horse_left_8.frameNStart = frameN;  // exact frame index
        
        horse_left_8.setAutoDraw(true);
      }
      
      
      // if horse_left_8 is active this frame...
      if (horse_left_8.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (horse_left_8.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        horse_left_8.tStop = t;  // not accounting for scr refresh
        horse_left_8.frameNStop = frameN;  // exact frame index
        // update status
        horse_left_8.status = PsychoJS.Status.FINISHED;
        horse_left_8.setAutoDraw(false);
      }
      
      
      // *horse_right_8* updates
      if (t >= 0.0 && horse_right_8.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        horse_right_8.tStart = t;  // (not accounting for frame time here)
        horse_right_8.frameNStart = frameN;  // exact frame index
        
        horse_right_8.setAutoDraw(true);
      }
      
      
      // if horse_right_8 is active this frame...
      if (horse_right_8.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (horse_right_8.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        horse_right_8.tStop = t;  // not accounting for scr refresh
        horse_right_8.frameNStop = frameN;  // exact frame index
        // update status
        horse_right_8.status = PsychoJS.Status.FINISHED;
        horse_right_8.setAutoDraw(false);
      }
      
      
      // *response_indicator_3* updates
      if (t >= 0.0 && response_indicator_3.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        response_indicator_3.tStart = t;  // (not accounting for frame time here)
        response_indicator_3.frameNStart = frameN;  // exact frame index
        
        response_indicator_3.setAutoDraw(true);
      }
      
      
      // if response_indicator_3 is active this frame...
      if (response_indicator_3.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (response_indicator_3.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        response_indicator_3.tStop = t;  // not accounting for scr refresh
        response_indicator_3.frameNStop = frameN;  // exact frame index
        // update status
        response_indicator_3.status = PsychoJS.Status.FINISHED;
        response_indicator_3.setAutoDraw(false);
      }
      
      
      // *NumTrialRemaining_test_2* updates
      if (t >= 0.0 && NumTrialRemaining_test_2.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        NumTrialRemaining_test_2.tStart = t;  // (not accounting for frame time here)
        NumTrialRemaining_test_2.frameNStart = frameN;  // exact frame index
        
        NumTrialRemaining_test_2.setAutoDraw(true);
      }
      
      
      // if NumTrialRemaining_test_2 is active this frame...
      if (NumTrialRemaining_test_2.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (NumTrialRemaining_test_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        NumTrialRemaining_test_2.tStop = t;  // not accounting for scr refresh
        NumTrialRemaining_test_2.frameNStop = frameN;  // exact frame index
        // update status
        NumTrialRemaining_test_2.status = PsychoJS.Status.FINISHED;
        NumTrialRemaining_test_2.setAutoDraw(false);
      }
      
      
      // *text_intro111* updates
      if (t >= 0.0 && text_intro111.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        text_intro111.tStart = t;  // (not accounting for frame time here)
        text_intro111.frameNStart = frameN;  // exact frame index
        
        text_intro111.setAutoDraw(true);
      }
      
      
      // if text_intro111 is active this frame...
      if (text_intro111.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (text_intro111.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        text_intro111.tStop = t;  // not accounting for scr refresh
        text_intro111.frameNStop = frameN;  // exact frame index
        // update status
        text_intro111.status = PsychoJS.Status.FINISHED;
        text_intro111.setAutoDraw(false);
      }
      
      // check for quit (typically the Esc key)
      if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
        return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
      }
      
      // check if the Routine should terminate
      if (!continueRoutine) {  // a component has requested a forced-end of Routine
        routineForceEnded = true;
        return Scheduler.Event.NEXT;
      }
      
      continueRoutine = false;  // reverts to True if at least one component still running
      (testing_trial_responseComponents || []).forEach( function(thisComponent) {
        if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
          continueRoutine = true;
        }
      });
      
      // refresh the screen if continuing
      if (continueRoutine && routineTimer.getTime() > 0) {
        return Scheduler.Event.FLIP_REPEAT;
      } else {
        return Scheduler.Event.NEXT;
      }
    };
  }
  
  
function testing_trial_responseRoutineEnd(snapshot) {
    return async function () {
      //--- Ending Routine 'testing_trial_response' ---
      (testing_trial_responseComponents || []).forEach( function(thisComponent) {
        if (typeof thisComponent.setAutoDraw === 'function') {
          thisComponent.setAutoDraw(false);
        }
      });
      psychoJS.experiment.addData('testing_trial_response.stopped', globalClock.getTime());
      // Track missed trials for repeat pass
      if (!key_resp_testing.keys) {
          repeatRows.push(trial_ind - 1);
      }
      if (routineForceEnded) {
          routineTimer.reset();} else if (testing_trial_responseMaxDurationReached) {
          testing_trial_responseClock.add(testing_trial_responseMaxDuration);
      } else {
          testing_trial_responseClock.add(0.100000);
      }
      // Routines running outside a loop should always advance the datafile row
      if (currentLoop === psychoJS.experiment) {
        psychoJS.experiment.nextEntry(snapshot);
      }
      return Scheduler.Event.NEXT;
    }
  }
  
  
var testing_feedbackMaxDurationReached;
var _key_resp_6_allKeys;
var testing_feedbackMaxDuration;
var testing_feedbackComponents;
function testing_feedbackRoutineBegin(snapshot) {
    return async function () {
      TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
      
      //--- Prepare to start Routine 'testing_feedback' ---
      t = 0;
      frameN = -1;
      continueRoutine = true; // until we're told otherwise
      // keep track of whether this Routine was forcibly ended
      routineForceEnded = false;
      testing_feedbackClock.reset();
      routineTimer.reset();
      testing_feedbackMaxDurationReached = false;
      // update component parameters for each repeat
      // Run 'Begin Routine' code from code_test_feedback
      yes_money_opac = 0;
      no_money_opac = 0;
      if (key_resp_testing.keys) {
          num_completed = (num_completed + 1);
          testing_feedbackMaxDuration = null;
          if (key_resp_testing.corr) {
              msg = "Correct";
              opac = 1;
              num_accurate = (num_accurate + 1);
              counter = (counter + 1);
              yes_money_opac = 1;
          } else {
              msg = "Incorrect";
              opac = 1;
              counter = Math.max((counter - 1), 0);
              no_money_opac = 1;
          }
          textintro1.setText('Press space to proceed to the next trial.');
      } else {
          msg = "Elapsed";
          opac = 0;
          testing_feedbackMaxDuration = null;
          textintro1.setText('Elapsed - press space to continue');
      }
      
      var _displayCompleted = key_resp_testing.keys ? num_completed : num_completed + 1;
      NumTrialRemaining_testfeedback.setText((((("You are on " + _displayCompleted.toString()) + " of ") + (num_total - 100).toString()) + " testing trials"));
      response_indicator_4.setOpacity(opac);
      response_indicator_4.setPos([x_pos_response_test, (- 0.2)]);
      horse_left_9.setImage((("task/stimuli/horses/" + color_dict[left_distr]) + "_payoff.png"));
      horse_right_9.setImage((("task/stimuli/horses/" + color_dict[right_distr]) + "_payoff.png"));
      key_resp_6.keys = undefined;
      key_resp_6.rt = undefined;
      _key_resp_6_allKeys = [];
      psychoJS.experiment.addData('testing_feedback.started', globalClock.getTime());
      testing_feedbackMaxDuration = null
      // keep track of which components have finished
      testing_feedbackComponents = [];
      testing_feedbackComponents.push(NumTrialRemaining_testfeedback);
      testing_feedbackComponents.push(response_indicator_4);
      testing_feedbackComponents.push(horse_left_9);
      testing_feedbackComponents.push(horse_right_9);
      testing_feedbackComponents.push(key_resp_6);
      testing_feedbackComponents.push(textintro1);
      
      testing_feedbackComponents.forEach( function(thisComponent) {
        if ('status' in thisComponent)
          thisComponent.status = PsychoJS.Status.NOT_STARTED;
         });
      return Scheduler.Event.NEXT;
    }
  }
  
  
function testing_feedbackRoutineEachFrame() {
    return async function () {
      //--- Loop for each frame of Routine 'testing_feedback' ---
      // get current time
      t = testing_feedbackClock.getTime();
      frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
      // update/draw components on each frame
      
      // *NumTrialRemaining_testfeedback* updates
      if (t >= 0.0 && NumTrialRemaining_testfeedback.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        NumTrialRemaining_testfeedback.tStart = t;  // (not accounting for frame time here)
        NumTrialRemaining_testfeedback.frameNStart = frameN;  // exact frame index
        
        NumTrialRemaining_testfeedback.setAutoDraw(true);
      }
      
      
      // if NumTrialRemaining_testfeedback is active this frame...
      if (NumTrialRemaining_testfeedback.status === PsychoJS.Status.STARTED) {
      }
      
      
      // *response_indicator_4* updates
      if (t >= 0.0 && response_indicator_4.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        response_indicator_4.tStart = t;  // (not accounting for frame time here)
        response_indicator_4.frameNStart = frameN;  // exact frame index
        
        response_indicator_4.setAutoDraw(true);
      }
      
      
      // if response_indicator_4 is active this frame...
      if (response_indicator_4.status === PsychoJS.Status.STARTED) {
      }
      
      
      // *horse_left_9* updates
      if (t >= 0.0 && horse_left_9.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        horse_left_9.tStart = t;  // (not accounting for frame time here)
        horse_left_9.frameNStart = frameN;  // exact frame index
        
        horse_left_9.setAutoDraw(true);
      }
      
      
      // if horse_left_9 is active this frame...
      if (horse_left_9.status === PsychoJS.Status.STARTED) {
      }
      
      
      // *horse_right_9* updates
      if (t >= 0.0 && horse_right_9.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        horse_right_9.tStart = t;  // (not accounting for frame time here)
        horse_right_9.frameNStart = frameN;  // exact frame index
        
        horse_right_9.setAutoDraw(true);
      }
      
      
      // if horse_right_9 is active this frame...
      if (horse_right_9.status === PsychoJS.Status.STARTED) {
      }
      
      
      // *key_resp_6* updates
      if (t >= 0.0 && key_resp_6.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        key_resp_6.tStart = t;  // (not accounting for frame time here)
        key_resp_6.frameNStart = frameN;  // exact frame index
        
        // keyboard checking is just starting
        psychoJS.window.callOnFlip(function() { key_resp_6.clock.reset(); });  // t=0 on next screen flip
        psychoJS.window.callOnFlip(function() { key_resp_6.start(); }); // start on screen flip
        psychoJS.window.callOnFlip(function() { key_resp_6.clearEvents(); });
      }
      
      // if key_resp_6 is active this frame...
      if (key_resp_6.status === PsychoJS.Status.STARTED) {
        let theseKeys = key_resp_6.getKeys({
          keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
          waitRelease: false
        });
        _key_resp_6_allKeys = _key_resp_6_allKeys.concat(theseKeys);
        if (_key_resp_6_allKeys.length > 0) {
          key_resp_6.keys = _key_resp_6_allKeys[_key_resp_6_allKeys.length - 1].name;  // just the last key pressed
          key_resp_6.rt = _key_resp_6_allKeys[_key_resp_6_allKeys.length - 1].rt;
          key_resp_6.duration = _key_resp_6_allKeys[_key_resp_6_allKeys.length - 1].duration;
          // a response ends the routine
          continueRoutine = false;
        }
      }
      
      
      // *textintro1* updates
      if (t >= 0.0 && textintro1.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        textintro1.tStart = t;  // (not accounting for frame time here)
        textintro1.frameNStart = frameN;  // exact frame index
        
        textintro1.setAutoDraw(true);
      }
      
      
      // if textintro1 is active this frame...
      if (textintro1.status === PsychoJS.Status.STARTED) {
      }
      
      // check for quit (typically the Esc key)
      if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
        return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
      }
      
      // check if the Routine should terminate
      if (!continueRoutine) {  // a component has requested a forced-end of Routine
        routineForceEnded = true;
        return Scheduler.Event.NEXT;
      }
      
      continueRoutine = false;  // reverts to True if at least one component still running
      testing_feedbackComponents.forEach( function(thisComponent) {
        if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
          continueRoutine = true;
        }
      });
      
      // refresh the screen if continuing
      if (continueRoutine) {
        return Scheduler.Event.FLIP_REPEAT;
      } else {
        return Scheduler.Event.NEXT;
      }
    };
  }
  
  
function testing_feedbackRoutineEnd(snapshot) {
    return async function () {
      //--- Ending Routine 'testing_feedback' ---
      testing_feedbackComponents.forEach( function(thisComponent) {
        if (typeof thisComponent.setAutoDraw === 'function') {
          thisComponent.setAutoDraw(false);
        }
      });
      psychoJS.experiment.addData('testing_feedback.stopped', globalClock.getTime());
      // Run 'End Routine' code from code_test_feedback
      opac = 0;
      yes_money_opac = 0;
      no_money_opac = 0;
      
      // update the trial handler
      if (currentLoop instanceof MultiStairHandler) {
        currentLoop.addResponse(key_resp_6.corr, level);
      }
      psychoJS.experiment.addData('key_resp_6.keys', key_resp_6.keys);
      if (typeof key_resp_6.keys !== 'undefined') {  // we had a response
          psychoJS.experiment.addData('key_resp_6.rt', key_resp_6.rt);
          psychoJS.experiment.addData('key_resp_6.duration', key_resp_6.duration);
          routineTimer.reset();
          }
      
      key_resp_6.stop();
      // the Routine "testing_feedback" was not non-slip safe, so reset the non-slip timer
      routineTimer.reset();
      
      // Routines running outside a loop should always advance the datafile row
      if (currentLoop === psychoJS.experiment) {
        psychoJS.experiment.nextEntry(snapshot);
      }
      return Scheduler.Event.NEXT;
    }
  }
  
  
var EndMaxDurationReached;
var total_earned;
var _key_resp_intro_10_allKeys;
var chose_color;
var bonus;
var EndMaxDuration;
var EndComponents;
function EndRoutineBegin(snapshot) {
    return async function () {
      TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
      
      //--- Prepare to start Routine 'End' ---
      t = 0;
      frameN = -1;
      continueRoutine = true; // until we're told otherwise
      // keep track of whether this Routine was forcibly ended
      routineForceEnded = false;
      EndClock.reset();
      routineTimer.reset();
      EndMaxDurationReached = false;
      // update component parameters for each repeat
      // Run 'Begin Routine' code from tally_up
      total_earned = util.round(((counter / num_total) * 8.4), 2);
      
      // Run 'Begin Routine' code from code_14 (compute bonus BEFORE setText)
      var bonus_color = 'none';
      if (testing_keys.length > 0) {
          var selected = Math.floor(Math.random() * testing_keys.length);
          var choice = testing_keys[selected];
          var correct = testing_corr[selected];
          var chose_color = testing_colors[selected];
          bonus_color = chose_color || 'none';
          if (chose_color === 'green') {
              bonus = 5;
          } else if (chose_color === 'purple' && correct === 1) {
              bonus = 10;
          } else {
              bonus = 0;
          }
          psychoJS.experiment.addData('selected_trial_index', selected);
          psychoJS.experiment.addData('selected_choice', choice);
          psychoJS.experiment.addData('selected_color', chose_color);
          psychoJS.experiment.addData('selected_correct', correct);
          psychoJS.experiment.addData('bonus', bonus);
      } else {
          bonus = 0;
      }
      
      text_end.setText('Thank you for completing the experiment!\n\nOne of your trials was randomly selected for your bonus. You chose the ' + bonus_color + ' horse on that trial, earning you $' + bonus.toString() + '.' + '\n\nWe will be in touch shortly. Press space to complete and return to Prolific.');
      key_resp_intro_10.keys = undefined;
      key_resp_intro_10.rt = undefined;
      _key_resp_intro_10_allKeys = [];
      // Run 'Begin Routine' code from store_correct
      psychoJS.experiment.addData("total_earned", total_earned);
      psychoJS.experiment.addData("num_accurate", num_accurate);
      psychoJS.experiment.addData("counter", counter);
      psychoJS.experiment.addData('End.started', globalClock.getTime());
      EndMaxDuration = null
      // keep track of which components have finished
      EndComponents = [];
      EndComponents.push(text_end);
      EndComponents.push(key_resp_intro_10);
      
      EndComponents.forEach( function(thisComponent) {
        if ('status' in thisComponent)
          thisComponent.status = PsychoJS.Status.NOT_STARTED;
         });
      return Scheduler.Event.NEXT;
    }
  }
  
  
function EndRoutineEachFrame() {
    return async function () {
      //--- Loop for each frame of Routine 'End' ---
      // get current time
      t = EndClock.getTime();
      frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
      // update/draw components on each frame
      
      // *text_end* updates
      if (t >= 0 && text_end.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        text_end.tStart = t;  // (not accounting for frame time here)
        text_end.frameNStart = frameN;  // exact frame index
        
        text_end.setAutoDraw(true);
      }
      
      
      // if text_end is active this frame...
      if (text_end.status === PsychoJS.Status.STARTED) {
      }
      
      
      // *key_resp_intro_10* updates
      if (t >= 0.0 && key_resp_intro_10.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        key_resp_intro_10.tStart = t;  // (not accounting for frame time here)
        key_resp_intro_10.frameNStart = frameN;  // exact frame index
        
        // keyboard checking is just starting
        psychoJS.window.callOnFlip(function() { key_resp_intro_10.clock.reset(); });  // t=0 on next screen flip
        psychoJS.window.callOnFlip(function() { key_resp_intro_10.start(); }); // start on screen flip
        psychoJS.window.callOnFlip(function() { key_resp_intro_10.clearEvents(); });
      }
      
      // if key_resp_intro_10 is active this frame...
      if (key_resp_intro_10.status === PsychoJS.Status.STARTED) {
        let theseKeys = key_resp_intro_10.getKeys({
          keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
          waitRelease: false
        });
        _key_resp_intro_10_allKeys = _key_resp_intro_10_allKeys.concat(theseKeys);
        if (_key_resp_intro_10_allKeys.length > 0) {
          key_resp_intro_10.keys = _key_resp_intro_10_allKeys[_key_resp_intro_10_allKeys.length - 1].name;  // just the last key pressed
          key_resp_intro_10.rt = _key_resp_intro_10_allKeys[_key_resp_intro_10_allKeys.length - 1].rt;
          key_resp_intro_10.duration = _key_resp_intro_10_allKeys[_key_resp_intro_10_allKeys.length - 1].duration;
          // a response ends the routine
          continueRoutine = false;
        }
      }
      
      // check for quit (typically the Esc key)
      if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
        return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
      }
      
      // check if the Routine should terminate
      if (!continueRoutine) {  // a component has requested a forced-end of Routine
        routineForceEnded = true;
        return Scheduler.Event.NEXT;
      }
      
      continueRoutine = false;  // reverts to True if at least one component still running
      EndComponents.forEach( function(thisComponent) {
        if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
          continueRoutine = true;
        }
      });
      
      // refresh the screen if continuing
      if (continueRoutine) {
        return Scheduler.Event.FLIP_REPEAT;
      } else {
        return Scheduler.Event.NEXT;
      }
    };
  }
  
  
function EndRoutineEnd(snapshot) {
    return async function () {
      //--- Ending Routine 'End' ---
      EndComponents.forEach( function(thisComponent) {
        if (typeof thisComponent.setAutoDraw === 'function') {
          thisComponent.setAutoDraw(false);
        }
      });
      psychoJS.experiment.addData('End.stopped', globalClock.getTime());
      // update the trial handler
      if (currentLoop instanceof MultiStairHandler) {
        currentLoop.addResponse(key_resp_intro_10.corr, level);
      }
      psychoJS.experiment.addData('key_resp_intro_10.keys', key_resp_intro_10.keys);
      if (typeof key_resp_intro_10.keys !== 'undefined') {  // we had a response
          psychoJS.experiment.addData('key_resp_intro_10.rt', key_resp_intro_10.rt);
          psychoJS.experiment.addData('key_resp_intro_10.duration', key_resp_intro_10.duration);
          routineTimer.reset();
          }
      
      key_resp_intro_10.stop();
      // the Routine "End" was not non-slip safe, so reset the non-slip timer
      routineTimer.reset();
      
      // Routines running outside a loop should always advance the datafile row
      if (currentLoop === psychoJS.experiment) {
        psychoJS.experiment.nextEntry(snapshot);
      }
      return Scheduler.Event.NEXT;
    }
  }
  
  
function importConditions(currentLoop) {
    return async function () {
      psychoJS.importAttributes(currentLoop.getCurrentTrial());
      return Scheduler.Event.NEXT;
      };
  }
  
  
async function quitPsychoJS(message, isCompleted) {
    // Check for and save orphaned data
    if (psychoJS.experiment.isEntryEmpty()) {
      psychoJS.experiment.nextEntry();
    }
    psychoJS.window.close();
    psychoJS.quit({message: message, isCompleted: isCompleted});
    
    return Scheduler.Event.QUIT;
  }
