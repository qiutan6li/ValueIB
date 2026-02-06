/************* 
 * Test *
 *************/


// store info about the experiment session:
let expName = 'test';  // from the Builder filename that created this script
let expInfo = {
    'participant': `${util.pad(Number.parseFloat(util.randint(0, 999999)).toFixed(0), 6)}`,
    'session': '001',
};

// Start code blocks for 'Before Experiment'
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
opac_left = 0;
opac_right = 0;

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
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); }, flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(info_surveyRoutineBegin());
flowScheduler.add(info_surveyRoutineEachFrame());
flowScheduler.add(info_surveyRoutineEnd());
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
flowScheduler.add(Intro_7RoutineBegin());
flowScheduler.add(Intro_7RoutineEachFrame());
flowScheduler.add(Intro_7RoutineEnd());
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




flowScheduler.add(test_introRoutineBegin());
flowScheduler.add(test_introRoutineEachFrame());
flowScheduler.add(test_introRoutineEnd());
flowScheduler.add(test_intro_2RoutineBegin());
flowScheduler.add(test_intro_2RoutineEachFrame());
flowScheduler.add(test_intro_2RoutineEnd());
flowScheduler.add(test_intro_3RoutineBegin());
flowScheduler.add(test_intro_3RoutineEachFrame());
flowScheduler.add(test_intro_3RoutineEnd());
flowScheduler.add(test_intro_4RoutineBegin());
flowScheduler.add(test_intro_4RoutineEachFrame());
flowScheduler.add(test_intro_4RoutineEnd());
const demo_trialsLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(demo_trialsLoopBegin(demo_trialsLoopScheduler));
flowScheduler.add(demo_trialsLoopScheduler);
flowScheduler.add(demo_trialsLoopEnd);





flowScheduler.add(bonus_explainRoutineBegin());
flowScheduler.add(bonus_explainRoutineEachFrame());
flowScheduler.add(bonus_explainRoutineEnd());
flowScheduler.add(testing_trial_startRoutineBegin());
flowScheduler.add(testing_trial_startRoutineEachFrame());
flowScheduler.add(testing_trial_startRoutineEnd());
const pre_testing_trials_repeatLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(pre_testing_trials_repeatLoopBegin(pre_testing_trials_repeatLoopScheduler));
flowScheduler.add(pre_testing_trials_repeatLoopScheduler);
flowScheduler.add(pre_testing_trials_repeatLoopEnd);








const testing_trials_repeatLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(testing_trials_repeatLoopBegin(testing_trials_repeatLoopScheduler));
flowScheduler.add(testing_trials_repeatLoopScheduler);
flowScheduler.add(testing_trials_repeatLoopEnd);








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
    {'name': 'task/trial-sequences/mini/ew_mini.xlsx', 'path': 'task/trial-sequences/mini/ew_mini.xlsx'},
    {'surveyId': '6e006b71-c12d-4067-ba64-23a46542b42b'},
    {'name': 'default.png', 'path': 'https://pavlovia.org/assets/default/default.png'},
    {'name': 'task/stimuli/medal/medal.png', 'path': 'task/stimuli/medal/medal.png'},
    {'name': 'task/stimuli/shapes/star.png', 'path': 'task/stimuli/shapes/star.png'},
    {'name': 'task/stimuli/money/yes_money_mid.png', 'path': 'task/stimuli/money/yes_money_mid.png'},
    {'name': 'task/stimuli/money/no_money_mid.png', 'path': 'task/stimuli/money/no_money_mid.png'},
    {'name': 'task/trial-sequences/mini/ew_mini.xlsx', 'path': 'task/trial-sequences/mini/ew_mini.xlsx'},
    {'name': 'task/trial-sequences/actual/ew_600_test.xlsx', 'path': 'task/trial-sequences/actual/ew_600_test.xlsx'},
    {'name': 'task/trial-sequences/actual/ew_train.xlsx', 'path': 'task/trial-sequences/actual/ew_train.xlsx'},
    {'name': 'task/stimuli/money/no_money_mid.png', 'path': 'task/stimuli/money/no_money_mid.png'},
    {'name': 'task/stimuli/money/yes_money_mid.png', 'path': 'task/stimuli/money/yes_money_mid.png'},
    {'name': 'task/stimuli/horses/green.png', 'path': 'task/stimuli/horses/green.png'},
    {'name': 'task/stimuli/horses/purple.png', 'path': 'task/stimuli/horses/purple.png'},
    {'name': 'task/stimuli/medal/medal.png', 'path': 'task/stimuli/medal/medal.png'},
    {'name': 'task/stimuli/shapes/circle.png', 'path': 'task/stimuli/shapes/circle.png'},
    {'name': 'task/stimuli/shapes/pentagon.png', 'path': 'task/stimuli/shapes/pentagon.png'},
    {'name': 'task/stimuli/shapes/square.png', 'path': 'task/stimuli/shapes/square.png'},
    {'name': 'task/stimuli/shapes/triangle.png', 'path': 'task/stimuli/shapes/triangle.png'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.EXP);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2024.1.4';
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


var IntroClock;
var text_intro;
var key_resp_intro;
var horse_left;
var horse_right;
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
var Intro_7Clock;
var horse_left_13;
var horse_right_13;
var shape1_img_demo_4;
var shape2_img_demo_4;
var shape3_img_demo_4;
var shape4_img_demo_4;
var shape5_img_demo_4;
var response_indicator_7;
var text_intro_10;
var text_intro_11;
var key_resp_3;
var medal_demo;
var Intro_8Clock;
var horse_left_40;
var horse_right_40;
var shape1_img_demo_10;
var shape2_img_demo_10;
var shape3_img_demo_10;
var shape4_img_demo_10;
var shape5_img_demo_10;
var response_indicator_19;
var text_intro_12;
var text_intro_24;
var key_resp_13;
var medal_demo_5;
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
var medal_demo_7;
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
var msg;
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
var text_intro_44;
var shape1_img_train_feedback_2;
var shape2_img_train_feedback_2;
var shape3_img_train_feedback_2;
var shape4_img_train_feedback_2;
var shape5_img_train_feedback_2;
var key_resp_train_feedback_2;
var text_feedback_train_2;
var NumTrialRemaining_trainfeedback_2;
var horse_left_14;
var horse_right_14;
var medal_3;
var response_indicator_8;
var test_introClock;
var text_intro_4;
var key_resp_intro_4;
var num_accurate;
var counter;
var length_bar;
var reward;
var text_pos;
var test_intro_2Clock;
var text_intro_31;
var horse_left_36;
var horse_right_36;
var key_resp_demo_2;
var shape1_img_demo_6;
var shape2_img_demo_6;
var shape3_img_demo_6;
var shape4_img_demo_6;
var shape5_img_demo_6;
var text_intro_32;
var test_intro_3Clock;
var text_intro_33;
var horse_left_37;
var horse_right_37;
var key_resp_demo_3;
var shape1_img_demo_7;
var shape2_img_demo_7;
var shape3_img_demo_7;
var shape4_img_demo_7;
var shape5_img_demo_7;
var text_intro_34;
var test_intro_4Clock;
var horse_left_38;
var horse_right_38;
var shape1_img_demo_8;
var shape2_img_demo_8;
var shape3_img_demo_8;
var shape4_img_demo_8;
var shape5_img_demo_8;
var response_indicator_17;
var text_intro_35;
var key_resp_11;
var text_intro_36;
var medal_demo_3;
var demo_trialClock;
var shape1_img_test_6;
var shape2_img_test_6;
var shape3_img_test_6;
var shape4_img_test_6;
var shape5_img_test_6;
var NumTrialRemaining_test_6;
var horse_left_32;
var horse_right_32;
var demo_trial_maskClock;
var text_intro_45;
var key_resp_test_3;
var shape1_img_test_7;
var shape2_img_test_7;
var shape3_img_test_7;
var shape4_img_test_7;
var shape5_img_test_7;
var NumTrialRemaining_test_7;
var x_pos_medal_demo;
var x_pos_response_demo;
var horse_left_33;
var horse_right_33;
var demo_trial_responseClock;
var text_intro_46;
var shape1_img_test_8;
var shape2_img_test_8;
var shape3_img_test_8;
var shape4_img_test_8;
var shape5_img_test_8;
var horse_left_34;
var horse_right_34;
var response_indicator_15;
var NumTrialRemaining_test_8;
var demo_feedbackClock;
var text_intro_47;
var text_feedback_test_3;
var NumTrialRemaining_testfeedback_4;
var medal_5;
var response_indicator_16;
var horse_left_35;
var horse_right_35;
var key_resp_10;
var bonus_explainClock;
var text_intro_20;
var key_resp_intro_11;
var testing_trial_startClock;
var text_intro_37;
var key_resp_intro_22;
var pre_testing_trialClock;
var shape1_img_test_9;
var shape2_img_test_9;
var shape3_img_test_9;
var shape4_img_test_9;
var shape5_img_test_9;
var NumTrialRemaining_test_9;
var horse_left_17;
var horse_right_17;
var bar_9;
var bar_progress_9;
var text_6;
var text_34;
var pre_testing_trial_maskClock;
var key_resp_test_4;
var shape1_img_test_10;
var shape2_img_test_10;
var shape3_img_test_10;
var shape4_img_test_10;
var shape5_img_test_10;
var NumTrialRemaining_test_10;
var x_pos_medal_test;
var x_pos_response_test;
var pre_repeatTrials;
var pre_repeatRows;
var pre_repeatIndices;
var horse_left_43;
var horse_right_43;
var bar_10;
var bar_progress_10;
var text_8;
var text_35;
var pre_testing_trial_responseClock;
var shape1_img_test_11;
var shape2_img_test_11;
var shape3_img_test_11;
var shape4_img_test_11;
var shape5_img_test_11;
var horse_left_44;
var horse_right_44;
var response_indicator_9;
var NumTrialRemaining_test_11;
var bar_11;
var bar_progress_11;
var text_10;
var text_36;
var pre_testing_feedbackClock;
var num_completed;
var yes_money_opac;
var no_money_opac;
var text_feedback_test_4;
var NumTrialRemaining_testfeedback_5;
var medal_6;
var response_indicator_22;
var horse_left_45;
var horse_right_45;
var bar_12;
var bar_progress_12;
var key_resp_16;
var text_11;
var text_37;
var yes_money;
var no_money;
var pre_repeatClock;
var pre_myCount;
var testing_trialClock;
var shape1_img_test;
var shape2_img_test;
var shape3_img_test;
var shape4_img_test;
var shape5_img_test;
var NumTrialRemaining_test;
var horse_left_7;
var horse_right_7;
var bar;
var bar_progress;
var text_12;
var text_38;
var testing_trial_maskClock;
var key_resp_test;
var shape1_img_test_5;
var shape2_img_test_5;
var shape3_img_test_5;
var shape4_img_test_5;
var shape5_img_test_5;
var NumTrialRemaining_test_5;
var repeatTrials;
var repeatRows;
var repeatIndices;
var horse_left_30;
var horse_right_30;
var bar_7;
var bar_progress_7;
var text_13;
var text_39;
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
var bar_2;
var bar_progress_2;
var text_14;
var text_40;
var testing_feedbackClock;
var text_feedback_test;
var NumTrialRemaining_testfeedback;
var medal_2;
var response_indicator_4;
var horse_left_9;
var horse_right_9;
var bar_3;
var bar_progress_3;
var key_resp_6;
var text_15;
var text_41;
var yes_money_3;
var no_money_3;
var repeatClock;
var myCount;
var EndClock;
var text_end;
var key_resp_intro_10;
var globalClock;
var routineTimer;
async function experimentInit() {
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
    
  const left_distr = reverse_dict["left"];
  const right_distr = reverse_dict["right"];
  
  psychoJS.experiment.addData("left_distr", left_distr);
  psychoJS.experiment.addData("right_distr", right_distr);
  
  text_intro = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro',
    text: 'Please do NOT exit full screen for the duration of the experiment.\n\nImagine that you are a tarot card reader. Every day there is a race between two horses of different colors, one on the right and one on the left. Every morning you predict the outcome of the race before placing a bet.\n\nPress space key to continue.',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -3.0 
  });
  
  key_resp_intro = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  horse_left = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  horse_right = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  // Run 'Begin Experiment' code from toggle_mode
  mode = 1;
  trial_length = 1.5;
  if ((mode === 0)) {
      train_path = "mini/ew_mini.xlsx";
      test_path = "mini/ew_mini.xlsx";
      pre_test_path = "mini/ew_mini.xlsx";
      pre_test_num = 10;
      test_num = 10;
      num_total = 20;
  } else {
      train_path = "actual/ew_train.xlsx";
      test_path = "actual/ew_600_test.xlsx";
      pre_test_path = "actual/ew_train.xlsx";
      pre_test_num = 100;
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
    pos: [0, 0.15], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: 0.0 
  });
  
  horse_left_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_2', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  horse_right_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_2', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape1_img_intro = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_intro', units : undefined, 
    image : (("task/stimuli/shapes/" + shape_1) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0, 0], size : [0.2, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape2_img_intro = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_intro', units : undefined, 
    image : (("task/stimuli/shapes/" + shape_2) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0, 0], size : [0.2, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape3_img_intro = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_intro', units : undefined, 
    image : (("task/stimuli/shapes/" + shape_3) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0, 0], size : [0.2, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape4_img_intro = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_intro', units : undefined, 
    image : (("task/stimuli/shapes/" + shape_4) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0, 0], size : [0.2, 0.25],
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
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  key_resp_intro_6 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  text_intro_14 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_14',
    text: (((((((((("The " + shape_4) + " card is a strong indicator that the ") + color_dict[1]) + " horse is going to win. The ") + shape_3) + " card is also an indicator that the ") + color_dict[1]) + " horse is going to win, but is not as strong of an indicator as the ") + shape_4) + " card. Press the space key to continue."),
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.15], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -3.0 
  });
  
  horse_right_16 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_16', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape3_img_intro_new = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_intro_new', units : undefined, 
    image : (("task/stimuli/shapes/" + shape_3) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0, 0], size : [0.2, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape4_img_intro_new = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_intro_new', units : undefined, 
    image : (("task/stimuli/shapes/" + shape_4) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0, 0], size : [0.2, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  // Initialize components for Routine "Intro_dist2"
  Intro_dist2Clock = new util.Clock();
  horse_right_15 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_15', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  key_resp_intro_7 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  text_intro_15 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_15',
    text: (((((((((("The " + shape_1) + " card is a strong indicator that the ") + color_dict[2]) + " horse is going to win. The ") + shape_2) + " card is also an indicator that the ") + color_dict[2]) + " horse is going to win, but is not as strong of an indicator as the ") + shape_1) + " card. Press the space key to continue."),
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.15], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -3.0 
  });
  
  horse_left_16 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_16', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape1_img_intro_new = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_intro_new', units : undefined, 
    image : (("task/stimuli/shapes/" + shape_1) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0, 0], size : [0.2, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape2_img_intro_new = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_intro_new', units : undefined, 
    image : (("task/stimuli/shapes/" + shape_2) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0, 0], size : [0.2, 0.25],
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
    pos: [0, 0.4], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: 0.0 
  });
  
  horse_left_10 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_10', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  horse_right_10 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_10', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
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
    ori : 0.0, pos : [place1[0], place1[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape2_img_demo = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_demo', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place2[0], place2[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape3_img_demo = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_demo', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place3[0], place3[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  shape4_img_demo = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_demo', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place4[0], place4[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -7.0 
  });
  shape5_img_demo = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_demo', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place5[0], place5[1]], size : [size[0], size[1]],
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
    pos: [0, (- 0.4)], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -10.0 
  });
  
  // Initialize components for Routine "Intro_5"
  Intro_5Clock = new util.Clock();
  horse_left_11 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_11', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  horse_right_11 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_11', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  shape1_img_demo_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_demo_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place1[0], place1[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape2_img_demo_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_demo_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place2[0], place2[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape3_img_demo_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_demo_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place3[0], place3[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape4_img_demo_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_demo_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place4[0], place4[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape5_img_demo_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_demo_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place5[0], place5[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  response_indicator_5 = new visual.ShapeStim ({
    win: psychoJS.window, name: 'response_indicator_5', 
    vertices: [[-[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [+[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [0, [0.05, 0.05][1]/2.0]],
    ori: 0.0, pos: [0, 0],
    anchor: 'center',
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color('white'),
    fillColor: 'white',
    opacity: 1.0, depth: -7, interpolate: true,
  });
  
  text_intro_6 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_6',
    text: 'After you made your choice, you will see a triangle appear under the horse that you predicted would win the race.',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.4], height: 0.04,  wrapWidth: undefined, ori: 0.0,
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
    pos: [0, (- 0.4)], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -10.0 
  });
  
  // Initialize components for Routine "Intro_7"
  Intro_7Clock = new util.Clock();
  horse_left_13 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_13', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  horse_right_13 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_13', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  shape1_img_demo_4 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_demo_4', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place1[0], place1[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape2_img_demo_4 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_demo_4', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place2[0], place2[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape3_img_demo_4 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_demo_4', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place3[0], place3[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape4_img_demo_4 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_demo_4', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place4[0], place4[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape5_img_demo_4 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_demo_4', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place5[0], place5[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  response_indicator_7 = new visual.ShapeStim ({
    win: psychoJS.window, name: 'response_indicator_7', 
    vertices: [[-[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [+[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [0, [0.05, 0.05][1]/2.0]],
    ori: 0.0, pos: [0, 0],
    anchor: 'center',
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color('white'),
    fillColor: 'white',
    opacity: 1.0, depth: -7, interpolate: true,
  });
  
  text_intro_10 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_10',
    text: 'Lastly, you will see the actual outcome of the race for that given trial. ',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.4], height: 0.04,  wrapWidth: 0.9, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -8.0 
  });
  
  text_intro_11 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_11',
    text: 'While the cards that appear will more often than not indicate which horse will win, sometimes the less favored horse will win by chance. Press space to continue.\n',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -9.0 
  });
  
  key_resp_3 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  medal_demo = new visual.ImageStim({
    win : psychoJS.window,
    name : 'medal_demo', units : undefined, 
    image : 'task/stimuli/medal/medal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0, 0], size : [0.25, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -11.0 
  });
  // Initialize components for Routine "Intro_8"
  Intro_8Clock = new util.Clock();
  horse_left_40 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_40', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  horse_right_40 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_40', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  shape1_img_demo_10 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_demo_10', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place1[0], place1[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape2_img_demo_10 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_demo_10', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place2[0], place2[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape3_img_demo_10 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_demo_10', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place3[0], place3[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape4_img_demo_10 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_demo_10', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place4[0], place4[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape5_img_demo_10 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_demo_10', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place5[0], place5[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  response_indicator_19 = new visual.ShapeStim ({
    win: psychoJS.window, name: 'response_indicator_19', 
    vertices: [[-[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [+[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [0, [0.05, 0.05][1]/2.0]],
    ori: 0.0, pos: [0, 0],
    anchor: 'center',
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color('white'),
    fillColor: 'white',
    opacity: 1.0, depth: -7, interpolate: true,
  });
  
  text_intro_12 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_12',
    text: (((("For example, this set of cards provides a lot of evidence that the " + color_dict[2]) + " horse will win. More often than not, the ") + color_dict[2]) + " horse will win when you see these cards."),
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.4], height: 0.04,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -8.0 
  });
  
  text_intro_24 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_24',
    text: 'Press space to continue.\n',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -9.0 
  });
  
  key_resp_13 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  medal_demo_5 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'medal_demo_5', units : undefined, 
    image : 'task/stimuli/medal/medal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0, 0], size : [0.25, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -11.0 
  });
  // Initialize components for Routine "Intro_9"
  Intro_9Clock = new util.Clock();
  horse_left_42 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_42', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  horse_right_42 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_42', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  shape1_img_demo_12 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_demo_12', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place1[0], place1[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape2_img_demo_12 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_demo_12', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place2[0], place2[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape3_img_demo_12 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_demo_12', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place3[0], place3[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape4_img_demo_12 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_demo_12', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place4[0], place4[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape5_img_demo_12 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_demo_12', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place5[0], place5[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  text_intro_17 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_17',
    text: (("However, sometimes the " + color_dict[1]) + " horse will win by chance when you see these cards."),
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.4], height: 0.04,  wrapWidth: 0.9, ori: 0.0,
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
    pos: [0, (- 0.4)], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -8.0 
  });
  
  key_resp_15 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  medal_demo_7 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'medal_demo_7', units : undefined, 
    image : 'task/stimuli/medal/medal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0, 0], size : [0.25, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -10.0 
  });
  // Initialize components for Routine "reminder_1"
  reminder_1Clock = new util.Clock();
  horse_left_18 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_18', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  key_resp_intro_8 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  text_intro_18 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_18',
    text: (((((((((("As a reminder, the " + shape_4) + " card is a strong indicator that the ") + color_dict[1]) + " horse is going to win. The ") + shape_3) + " card is also an indicator that the ") + color_dict[1]) + " horse is going to win, but is not as strong of an indicator as the ") + shape_4) + " card. Press the space key to continue."),
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.15], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -3.0 
  });
  
  horse_right_18 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_18', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape_3_img_intro_3_new = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape_3_img_intro_3_new', units : undefined, 
    image : (("task/stimuli/shapes/" + shape_3) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0, 0], size : [0.2, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape4_img_intro_3_new = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_intro_3_new', units : undefined, 
    image : (("task/stimuli/shapes/" + shape_4) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0, 0], size : [0.2, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  // Initialize components for Routine "reminder_2"
  reminder_2Clock = new util.Clock();
  horse_right_19 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_19', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  key_resp_intro_9 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  text_intro_19 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_19',
    text: (((((((((("As a reminder, the " + shape_1) + " card is a strong indicator that the ") + color_dict[2]) + " horse is going to win. The ") + shape_2) + " card is also an indicator that the ") + color_dict[2]) + " horse is going to win, but is not as strong of an indicator as the ") + shape_1) + " card. Press the space key to continue."),
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.15], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -3.0 
  });
  
  horse_left_19 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_19', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape1_img_intro_3_new = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_intro_3_new', units : undefined, 
    image : (("task/stimuli/shapes/" + shape_1) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0, 0], size : [0.2, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape2_img_intro_3_new = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_intro_3_new', units : undefined, 
    image : (("task/stimuli/shapes/" + shape_2) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0, 0], size : [0.2, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  // Initialize components for Routine "Intro_10"
  Intro_10Clock = new util.Clock();
  text_intro_30 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_30',
    text: 'We will now complete 100 training trials. In these trials, you have unlimited time to view the cards. \n\nAs shown before, press the left/right keys to indicate your choice and press space to proceed to the next trial. \n\nPress space to start the training trials.',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_intro_20 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "training_trial"
  training_trialClock = new util.Clock();
  text_intro_42 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_42',
    text: 'Press left or right to make a prediction. ',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.4], height: 0.04,  wrapWidth: 0.9, ori: 0.0,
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
    ori : 0.0, pos : [place1[0], place1[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape2_img_train = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_train', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place2[0], place2[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape3_img_train = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_train', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place3[0], place3[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape4_img_train = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_train', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place4[0], place4[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape5_img_train = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_train', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place5[0], place5[1]], size : [size[0], size[1]],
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
    pos: [0, (- 0.4)], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -7.0 
  });
  
  horse_left_4 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_4', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -9.0 
  });
  horse_right_4 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_4', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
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
    pos: [0, 0.4], height: 0.04,  wrapWidth: 0.9, ori: 0.0,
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
    ori : 0.0, pos : [place1[0], place1[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape2_img_train_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_train_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place2[0], place2[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape3_img_train_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_train_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place3[0], place3[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape4_img_train_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_train_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place4[0], place4[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape5_img_train_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_train_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place5[0], place5[1]], size : [size[0], size[1]],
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
    pos: [0, (- 0.4)], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -7.0 
  });
  
  horse_left_5 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_5', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -8.0 
  });
  horse_right_5 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_5', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -9.0 
  });
  response_indicator = new visual.ShapeStim ({
    win: psychoJS.window, name: 'response_indicator', 
    vertices: [[-[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [+[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [0, [0.05, 0.05][1]/2.0]],
    ori: 0.0, pos: [0, 0],
    anchor: 'center',
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color('white'),
    fillColor: 'white',
    opacity: 1.0, depth: -10, interpolate: true,
  });
  
  // Initialize components for Routine "training_feedback_2"
  training_feedback_2Clock = new util.Clock();
  text_intro_44 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_44',
    text: 'Press space to proceed to the next trial. ',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.4], height: 0.04,  wrapWidth: 0.9, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: 0.0 
  });
  
  shape1_img_train_feedback_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_train_feedback_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place1[0], place1[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  shape2_img_train_feedback_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_train_feedback_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place2[0], place2[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape3_img_train_feedback_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_train_feedback_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place3[0], place3[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape4_img_train_feedback_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_train_feedback_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place4[0], place4[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape5_img_train_feedback_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_train_feedback_2', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place5[0], place5[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  key_resp_train_feedback_2 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  text_feedback_train_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_feedback_train_2',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.4], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -7.0 
  });
  
  NumTrialRemaining_trainfeedback_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'NumTrialRemaining_trainfeedback_2',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -8.0 
  });
  
  horse_left_14 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_14', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -9.0 
  });
  horse_right_14 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_14', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -10.0 
  });
  medal_3 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'medal_3', units : undefined, 
    image : 'task/stimuli/medal/medal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0, 0], size : [0.25, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -11.0 
  });
  response_indicator_8 = new visual.ShapeStim ({
    win: psychoJS.window, name: 'response_indicator_8', 
    vertices: [[-[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [+[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [0, [0.05, 0.05][1]/2.0]],
    ori: 0.0, pos: [0, 0],
    anchor: 'center',
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color('white'),
    fillColor: 'white',
    opacity: 1.0, depth: -12, interpolate: true,
  });
  
  // Initialize components for Routine "test_intro"
  test_introClock = new util.Clock();
  text_intro_4 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_4',
    text: 'You have now finished the training trials. We will proceed to the test portion of the experiment. \n\nFrom now on, the cards will only be shown for a limited time period before they are covered.\n\nYou cannot make your decision until the cards are covered, at which point you should indicate your choice as quickly as possible before the trial elapses in 0.5 seconds.\n\nPress space key to see an example.',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_intro_4 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Run 'Begin Experiment' code from accuracy
  num_accurate = 0;
  counter = 0;
  length_bar = 1.05;
  reward = 0;
  text_pos = 0.605;
  
  // Initialize components for Routine "test_intro_2"
  test_intro_2Clock = new util.Clock();
  text_intro_31 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_31',
    text: 'As before, you will see 5 cards shown on each trial. However, they will only be shown for a short period of time.',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.4], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: 0.0 
  });
  
  horse_left_36 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_36', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  horse_right_36 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_36', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  key_resp_demo_2 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  shape1_img_demo_6 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_demo_6', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place1[0], place1[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape2_img_demo_6 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_demo_6', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place2[0], place2[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape3_img_demo_6 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_demo_6', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place3[0], place3[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  shape4_img_demo_6 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_demo_6', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place4[0], place4[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -7.0 
  });
  shape5_img_demo_6 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_demo_6', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place5[0], place5[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -8.0 
  });
  text_intro_32 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_32',
    text: 'Press space to continue. ',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -9.0 
  });
  
  // Initialize components for Routine "test_intro_3"
  test_intro_3Clock = new util.Clock();
  text_intro_33 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_33',
    text: 'When the cards are covered, you should aim to make a decision as soon as possible.',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.4], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: 0.0 
  });
  
  horse_left_37 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_37', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  horse_right_37 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_37', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  key_resp_demo_3 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  shape1_img_demo_7 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_demo_7', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place1[0], place1[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape2_img_demo_7 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_demo_7', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place2[0], place2[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape3_img_demo_7 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_demo_7', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place3[0], place3[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  shape4_img_demo_7 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_demo_7', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place4[0], place4[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -7.0 
  });
  shape5_img_demo_7 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_demo_7', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place5[0], place5[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -8.0 
  });
  text_intro_34 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_34',
    text: 'Press the left or right arrow key to make a prediction.',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -10.0 
  });
  
  // Initialize components for Routine "test_intro_4"
  test_intro_4Clock = new util.Clock();
  horse_left_38 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_38', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  horse_right_38 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_38', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  shape1_img_demo_8 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_demo_8', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place1[0], place1[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape2_img_demo_8 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_demo_8', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place2[0], place2[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape3_img_demo_8 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_demo_8', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place3[0], place3[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape4_img_demo_8 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_demo_8', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place4[0], place4[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape5_img_demo_8 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_demo_8', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place5[0], place5[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  response_indicator_17 = new visual.ShapeStim ({
    win: psychoJS.window, name: 'response_indicator_17', 
    vertices: [[-[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [+[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [0, [0.05, 0.05][1]/2.0]],
    ori: 0.0, pos: [0, 0],
    anchor: 'center',
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color('white'),
    fillColor: 'white',
    opacity: 1.0, depth: -7, interpolate: true,
  });
  
  text_intro_35 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_35',
    text: 'As before, you will see a triangle below your choice and the actual outcome of the race if you are able to respond in time. ',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.4], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -8.0 
  });
  
  key_resp_11 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  text_intro_36 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_36',
    text: 'Press space to practice on a series of 10 demo trials. ',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -10.0 
  });
  
  medal_demo_3 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'medal_demo_3', units : undefined, 
    image : 'task/stimuli/medal/medal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0, 0], size : [0.25, 0.25],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -11.0 
  });
  // Initialize components for Routine "demo_trial"
  demo_trialClock = new util.Clock();
  shape1_img_test_6 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_test_6', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place1[0], place1[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  shape2_img_test_6 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_test_6', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place2[0], place2[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  shape3_img_test_6 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_test_6', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place3[0], place3[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape4_img_test_6 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_test_6', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place4[0], place4[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape5_img_test_6 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_test_6', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place5[0], place5[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  NumTrialRemaining_test_6 = new visual.TextStim({
    win: psychoJS.window,
    name: 'NumTrialRemaining_test_6',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -5.0 
  });
  
  horse_left_32 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_32', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -7.0 
  });
  horse_right_32 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_32', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -8.0 
  });
  // Initialize components for Routine "demo_trial_mask"
  demo_trial_maskClock = new util.Clock();
  text_intro_45 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_45',
    text: 'Press left or right to make a prediction. ',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.4], height: 0.04,  wrapWidth: 0.9, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_test_3 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  shape1_img_test_7 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_test_7', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place1[0], place1[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape2_img_test_7 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_test_7', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place2[0], place2[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape3_img_test_7 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_test_7', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place3[0], place3[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape4_img_test_7 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_test_7', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place4[0], place4[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  shape5_img_test_7 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_test_7', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place5[0], place5[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  NumTrialRemaining_test_7 = new visual.TextStim({
    win: psychoJS.window,
    name: 'NumTrialRemaining_test_7',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -7.0 
  });
  
  // Run 'Begin Experiment' code from placement_5
  x_pos_medal_demo = 0;
  x_pos_response_demo = 0;
  
  horse_left_33 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_33', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -9.0 
  });
  horse_right_33 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_33', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -10.0 
  });
  // Initialize components for Routine "demo_trial_response"
  demo_trial_responseClock = new util.Clock();
  text_intro_46 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_46',
    text: 'Press left or right to make a prediction. ',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.4], height: 0.04,  wrapWidth: 0.9, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: 0.0 
  });
  
  shape1_img_test_8 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_test_8', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place1[0], place1[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  shape2_img_test_8 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_test_8', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place2[0], place2[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape3_img_test_8 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_test_8', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place3[0], place3[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape4_img_test_8 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_test_8', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place4[0], place4[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape5_img_test_8 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_test_8', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place5[0], place5[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  horse_left_34 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_34', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  horse_right_34 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_34', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -7.0 
  });
  response_indicator_15 = new visual.ShapeStim ({
    win: psychoJS.window, name: 'response_indicator_15', 
    vertices: [[-[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [+[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [0, [0.05, 0.05][1]/2.0]],
    ori: 0.0, pos: [0, 0],
    anchor: 'center',
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color('white'),
    fillColor: 'white',
    opacity: 1.0, depth: -8, interpolate: true,
  });
  
  NumTrialRemaining_test_8 = new visual.TextStim({
    win: psychoJS.window,
    name: 'NumTrialRemaining_test_8',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -9.0 
  });
  
  // Initialize components for Routine "demo_feedback"
  demo_feedbackClock = new util.Clock();
  text_intro_47 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_47',
    text: 'Press space to proceed to the next trial',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0.4], height: 0.04,  wrapWidth: 0.9, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: 0.0 
  });
  
  // Run 'Begin Experiment' code from code_test_feedback_3
  msg = "";
  
  text_feedback_test_3 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_feedback_test_3',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -2.0 
  });
  
  NumTrialRemaining_testfeedback_4 = new visual.TextStim({
    win: psychoJS.window,
    name: 'NumTrialRemaining_testfeedback_4',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -3.0 
  });
  
  medal_5 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'medal_5', units : undefined, 
    image : 'task/stimuli/medal/medal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0, 0], size : [0.25, 0.25],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  response_indicator_16 = new visual.ShapeStim ({
    win: psychoJS.window, name: 'response_indicator_16', 
    vertices: [[-[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [+[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [0, [0.05, 0.05][1]/2.0]],
    ori: 0.0, pos: [0, 0],
    anchor: 'center',
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color('white'),
    fillColor: 'white',
    opacity: 1.0, depth: -5, interpolate: true,
  });
  
  horse_left_35 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_35', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  horse_right_35 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_35', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -7.0 
  });
  key_resp_10 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "bonus_explain"
  bonus_explainClock = new util.Clock();
  text_intro_20 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_20',
    text: 'We will now move on to 700 testing trials just like the demo. Make sure to indicate your choice in time before each trial elapses, as any elapsed trials will be repeated.\n\nIn addition to the base payment of $9,  you can win a bonus payment based on how well you perform. \n\nPress space to continue.\n',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_intro_11 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "testing_trial_start"
  testing_trial_startClock = new util.Clock();
  text_intro_37 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_intro_37',
    text: 'In each of the following trials, you will be betting 1.2 cents.\n\nThis means that you will win 1.2 cents for each correct choice, and you will lose 1.2 cents for each incorrect choice. Even though you can lose money for an incorrect choice, you will never go below $0 in bonus payment. \n\nYou can earn up to $8.40 in bonus. Press space to start the testing trials. ',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_intro_22 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "pre_testing_trial"
  pre_testing_trialClock = new util.Clock();
  shape1_img_test_9 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_test_9', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place1[0], place1[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  shape2_img_test_9 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_test_9', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place2[0], place2[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  shape3_img_test_9 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_test_9', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place3[0], place3[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape4_img_test_9 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_test_9', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place4[0], place4[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape5_img_test_9 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_test_9', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place5[0], place5[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  NumTrialRemaining_test_9 = new visual.TextStim({
    win: psychoJS.window,
    name: 'NumTrialRemaining_test_9',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -5.0 
  });
  
  horse_left_17 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_17', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -7.0 
  });
  horse_right_17 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_17', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -8.0 
  });
  bar_9 = new visual.Rect ({
    win: psychoJS.window, name: 'bar_9', 
    width: [length_bar, 0.05][0], height: [length_bar, 0.05][1],
    ori: 0.0, pos: [(- (length_bar / 2)), 0.4],
    anchor: 'center-left',
    lineWidth: 2.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color([0.0039, 0.0039, 0.0039]),
    fillColor: [0.0039, 0.0039, 0.0039],
    opacity: undefined, depth: -9, interpolate: true,
  });
  
  bar_progress_9 = new visual.Rect ({
    win: psychoJS.window, name: 'bar_progress_9', 
    width: [1.0, 1.0][0], height: [1.0, 1.0][1],
    ori: 0.0, pos: [(- (length_bar / 2)), 0.4],
    anchor: 'center-left',
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color('white'),
    fillColor: 'white',
    opacity: undefined, depth: -10, interpolate: true,
  });
  
  text_6 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_6',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [text_pos, 0.4], height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -11.0 
  });
  
  text_34 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_34',
    text: 'reward earned\n',
    font: 'Arial',
    units: undefined, 
    pos: [text_pos, 0.355], height: 0.02,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -12.0 
  });
  
  // Initialize components for Routine "pre_testing_trial_mask"
  pre_testing_trial_maskClock = new util.Clock();
  key_resp_test_4 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  shape1_img_test_10 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_test_10', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place1[0], place1[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  shape2_img_test_10 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_test_10', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place2[0], place2[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape3_img_test_10 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_test_10', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place3[0], place3[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape4_img_test_10 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_test_10', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place4[0], place4[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape5_img_test_10 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_test_10', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place5[0], place5[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  NumTrialRemaining_test_10 = new visual.TextStim({
    win: psychoJS.window,
    name: 'NumTrialRemaining_test_10',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -6.0 
  });
  
  // Run 'Begin Experiment' code from placement
  x_pos_medal_test = 0;
  x_pos_response_test = 0;
  
  // Run 'Begin Experiment' code from repeat_trials_3
  pre_repeatTrials = 1;
  pre_repeatRows = [];
  pre_repeatIndices = function () {
      var _pj_a = [], _pj_b = util.range(0, pre_test_num);
      for (var _pj_c = 0, _pj_d = _pj_b.length; (_pj_c < _pj_d); _pj_c += 1) {
          var i = _pj_b[_pj_c];
          _pj_a.push(i);
      }
      return _pj_a;
  }
  .call(this);
  
  horse_left_43 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_43', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -9.0 
  });
  horse_right_43 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_43', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -10.0 
  });
  bar_10 = new visual.Rect ({
    win: psychoJS.window, name: 'bar_10', 
    width: [length_bar, 0.05][0], height: [length_bar, 0.05][1],
    ori: 0.0, pos: [(- (length_bar / 2)), 0.4],
    anchor: 'center-left',
    lineWidth: 2.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color([0.0039, 0.0039, 0.0039]),
    fillColor: [0.0039, 0.0039, 0.0039],
    opacity: undefined, depth: -11, interpolate: true,
  });
  
  bar_progress_10 = new visual.Rect ({
    win: psychoJS.window, name: 'bar_progress_10', 
    width: [1.0, 1.0][0], height: [1.0, 1.0][1],
    ori: 0.0, pos: [(- (length_bar / 2)), 0.4],
    anchor: 'center-left',
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color('white'),
    fillColor: 'white',
    opacity: undefined, depth: -12, interpolate: true,
  });
  
  text_8 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_8',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [text_pos, 0.4], height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -13.0 
  });
  
  text_35 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_35',
    text: 'reward earned\n',
    font: 'Arial',
    units: undefined, 
    pos: [text_pos, 0.355], height: 0.02,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -14.0 
  });
  
  // Initialize components for Routine "pre_testing_trial_response"
  pre_testing_trial_responseClock = new util.Clock();
  shape1_img_test_11 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_test_11', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place1[0], place1[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  shape2_img_test_11 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_test_11', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place2[0], place2[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  shape3_img_test_11 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_test_11', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place3[0], place3[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape4_img_test_11 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_test_11', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place4[0], place4[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape5_img_test_11 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_test_11', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place5[0], place5[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  horse_left_44 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_44', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  horse_right_44 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_44', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  response_indicator_9 = new visual.ShapeStim ({
    win: psychoJS.window, name: 'response_indicator_9', 
    vertices: [[-[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [+[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [0, [0.05, 0.05][1]/2.0]],
    ori: 0.0, pos: [0, 0],
    anchor: 'center',
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color('white'),
    fillColor: 'white',
    opacity: 1.0, depth: -7, interpolate: true,
  });
  
  NumTrialRemaining_test_11 = new visual.TextStim({
    win: psychoJS.window,
    name: 'NumTrialRemaining_test_11',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -8.0 
  });
  
  bar_11 = new visual.Rect ({
    win: psychoJS.window, name: 'bar_11', 
    width: [length_bar, 0.05][0], height: [length_bar, 0.05][1],
    ori: 0.0, pos: [(- (length_bar / 2)), 0.4],
    anchor: 'center-left',
    lineWidth: 2.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color([0.0039, 0.0039, 0.0039]),
    fillColor: [0.0039, 0.0039, 0.0039],
    opacity: undefined, depth: -9, interpolate: true,
  });
  
  bar_progress_11 = new visual.Rect ({
    win: psychoJS.window, name: 'bar_progress_11', 
    width: [1.0, 1.0][0], height: [1.0, 1.0][1],
    ori: 0.0, pos: [(- (length_bar / 2)), 0.4],
    anchor: 'center-left',
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color('white'),
    fillColor: 'white',
    opacity: undefined, depth: -10, interpolate: true,
  });
  
  text_10 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_10',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [text_pos, 0.4], height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -11.0 
  });
  
  text_36 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_36',
    text: 'reward earned\n',
    font: 'Arial',
    units: undefined, 
    pos: [text_pos, 0.355], height: 0.02,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -12.0 
  });
  
  // Initialize components for Routine "pre_testing_feedback"
  pre_testing_feedbackClock = new util.Clock();
  // Run 'Begin Experiment' code from code_test_feedback_4
  msg = "";
  num_completed = 0;
  yes_money_opac = 0;
  no_money_opac = 0;
  
  text_feedback_test_4 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_feedback_test_4',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -1.0 
  });
  
  NumTrialRemaining_testfeedback_5 = new visual.TextStim({
    win: psychoJS.window,
    name: 'NumTrialRemaining_testfeedback_5',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -2.0 
  });
  
  medal_6 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'medal_6', units : undefined, 
    image : 'task/stimuli/medal/medal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0, 0], size : [0.25, 0.25],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  response_indicator_22 = new visual.ShapeStim ({
    win: psychoJS.window, name: 'response_indicator_22', 
    vertices: [[-[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [+[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [0, [0.05, 0.05][1]/2.0]],
    ori: 0.0, pos: [0, 0],
    anchor: 'center',
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color('white'),
    fillColor: 'white',
    opacity: 1.0, depth: -4, interpolate: true,
  });
  
  horse_left_45 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_45', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  horse_right_45 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_45', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  bar_12 = new visual.Rect ({
    win: psychoJS.window, name: 'bar_12', 
    width: [length_bar, 0.05][0], height: [length_bar, 0.05][1],
    ori: 0.0, pos: [(- (length_bar / 2)), 0.4],
    anchor: 'center-left',
    lineWidth: 2.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color([0.0039, 0.0039, 0.0039]),
    fillColor: [0.0039, 0.0039, 0.0039],
    opacity: undefined, depth: -7, interpolate: true,
  });
  
  bar_progress_12 = new visual.Rect ({
    win: psychoJS.window, name: 'bar_progress_12', 
    width: [1.0, 1.0][0], height: [1.0, 1.0][1],
    ori: 0.0, pos: [(- (length_bar / 2)), 0.4],
    anchor: 'center-left',
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color('white'),
    fillColor: 'white',
    opacity: undefined, depth: -8, interpolate: true,
  });
  
  key_resp_16 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  text_11 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_11',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [text_pos, 0.4], height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -10.0 
  });
  
  text_37 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_37',
    text: 'reward earned\n',
    font: 'Arial',
    units: undefined, 
    pos: [text_pos, 0.355], height: 0.02,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -11.0 
  });
  
  yes_money = new visual.ImageStim({
    win : psychoJS.window,
    name : 'yes_money', units : undefined, 
    image : 'task/stimuli/money/yes_money_mid.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0, (- 0.2)], size : [0.35, 0.35],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -12.0 
  });
  no_money = new visual.ImageStim({
    win : psychoJS.window,
    name : 'no_money', units : undefined, 
    image : 'task/stimuli/money/no_money_mid.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0, (- 0.2)], size : [0.35, 0.35],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -13.0 
  });
  // Initialize components for Routine "pre_repeat"
  pre_repeatClock = new util.Clock();
  // Run 'Begin Experiment' code from repeat_5
  pre_repeatTrials = 1;
  pre_myCount = 0;
  
  // Initialize components for Routine "testing_trial"
  testing_trialClock = new util.Clock();
  shape1_img_test = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_test', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place1[0], place1[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  shape2_img_test = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_test', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place2[0], place2[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  shape3_img_test = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_test', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place3[0], place3[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape4_img_test = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_test', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place4[0], place4[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape5_img_test = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_test', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place5[0], place5[1]], size : [size[0], size[1]],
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
    pos: [0, (- 0.4)], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -5.0 
  });
  
  horse_left_7 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_7', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -7.0 
  });
  horse_right_7 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_7', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -8.0 
  });
  bar = new visual.Rect ({
    win: psychoJS.window, name: 'bar', 
    width: [length_bar, 0.05][0], height: [length_bar, 0.05][1],
    ori: 0.0, pos: [(- (length_bar / 2)), 0.4],
    anchor: 'center-left',
    lineWidth: 2.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color([0.0039, 0.0039, 0.0039]),
    fillColor: [0.0039, 0.0039, 0.0039],
    opacity: undefined, depth: -9, interpolate: true,
  });
  
  bar_progress = new visual.Rect ({
    win: psychoJS.window, name: 'bar_progress', 
    width: [1.0, 1.0][0], height: [1.0, 1.0][1],
    ori: 0.0, pos: [(- (length_bar / 2)), 0.4],
    anchor: 'center-left',
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color('white'),
    fillColor: 'white',
    opacity: undefined, depth: -10, interpolate: true,
  });
  
  text_12 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_12',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [text_pos, 0.4], height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -11.0 
  });
  
  text_38 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_38',
    text: 'reward earned\n',
    font: 'Arial',
    units: undefined, 
    pos: [text_pos, 0.355], height: 0.02,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -12.0 
  });
  
  // Initialize components for Routine "testing_trial_mask"
  testing_trial_maskClock = new util.Clock();
  key_resp_test = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  shape1_img_test_5 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_test_5', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place1[0], place1[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  shape2_img_test_5 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_test_5', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place2[0], place2[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape3_img_test_5 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_test_5', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place3[0], place3[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape4_img_test_5 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_test_5', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place4[0], place4[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  shape5_img_test_5 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_test_5', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place5[0], place5[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  NumTrialRemaining_test_5 = new visual.TextStim({
    win: psychoJS.window,
    name: 'NumTrialRemaining_test_5',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -6.0 
  });
  
  // Run 'Begin Experiment' code from placement_3
  x_pos_medal_test = 0;
  x_pos_response_test = 0;
  
  // Run 'Begin Experiment' code from repeat_trials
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
  
  horse_left_30 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_30', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -9.0 
  });
  horse_right_30 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_30', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -10.0 
  });
  bar_7 = new visual.Rect ({
    win: psychoJS.window, name: 'bar_7', 
    width: [length_bar, 0.05][0], height: [length_bar, 0.05][1],
    ori: 0.0, pos: [(- (length_bar / 2)), 0.4],
    anchor: 'center-left',
    lineWidth: 2.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color([0.0039, 0.0039, 0.0039]),
    fillColor: [0.0039, 0.0039, 0.0039],
    opacity: undefined, depth: -11, interpolate: true,
  });
  
  bar_progress_7 = new visual.Rect ({
    win: psychoJS.window, name: 'bar_progress_7', 
    width: [1.0, 1.0][0], height: [1.0, 1.0][1],
    ori: 0.0, pos: [(- (length_bar / 2)), 0.4],
    anchor: 'center-left',
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color('white'),
    fillColor: 'white',
    opacity: undefined, depth: -12, interpolate: true,
  });
  
  text_13 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_13',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [text_pos, 0.4], height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -13.0 
  });
  
  text_39 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_39',
    text: 'reward earned\n',
    font: 'Arial',
    units: undefined, 
    pos: [text_pos, 0.355], height: 0.02,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -14.0 
  });
  
  // Initialize components for Routine "testing_trial_response"
  testing_trial_responseClock = new util.Clock();
  shape1_img_test_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape1_img_test_2', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place1[0], place1[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  shape2_img_test_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape2_img_test_2', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place2[0], place2[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  shape3_img_test_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape3_img_test_2', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place3[0], place3[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  shape4_img_test_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape4_img_test_2', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place4[0], place4[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  shape5_img_test_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'shape5_img_test_2', units : undefined, 
    image : 'task/stimuli/shapes/star.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [place5[0], place5[1]], size : [size[0], size[1]],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  horse_left_8 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_8', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  horse_right_8 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_8', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  response_indicator_3 = new visual.ShapeStim ({
    win: psychoJS.window, name: 'response_indicator_3', 
    vertices: [[-[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [+[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [0, [0.05, 0.05][1]/2.0]],
    ori: 0.0, pos: [0, 0],
    anchor: 'center',
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color('white'),
    fillColor: 'white',
    opacity: 1.0, depth: -7, interpolate: true,
  });
  
  NumTrialRemaining_test_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'NumTrialRemaining_test_2',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -8.0 
  });
  
  bar_2 = new visual.Rect ({
    win: psychoJS.window, name: 'bar_2', 
    width: [length_bar, 0.05][0], height: [length_bar, 0.05][1],
    ori: 0.0, pos: [(- (length_bar / 2)), 0.4],
    anchor: 'center-left',
    lineWidth: 2.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color([0.0039, 0.0039, 0.0039]),
    fillColor: [0.0039, 0.0039, 0.0039],
    opacity: undefined, depth: -9, interpolate: true,
  });
  
  bar_progress_2 = new visual.Rect ({
    win: psychoJS.window, name: 'bar_progress_2', 
    width: [1.0, 1.0][0], height: [1.0, 1.0][1],
    ori: 0.0, pos: [(- (length_bar / 2)), 0.4],
    anchor: 'center-left',
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color('white'),
    fillColor: 'white',
    opacity: undefined, depth: -10, interpolate: true,
  });
  
  text_14 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_14',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [text_pos, 0.4], height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -11.0 
  });
  
  text_40 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_40',
    text: 'reward earned\n',
    font: 'Arial',
    units: undefined, 
    pos: [text_pos, 0.355], height: 0.02,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -12.0 
  });
  
  // Initialize components for Routine "testing_feedback"
  testing_feedbackClock = new util.Clock();
  // Run 'Begin Experiment' code from code_test_feedback
  msg = "";
  
  text_feedback_test = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_feedback_test',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, 0], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -1.0 
  });
  
  NumTrialRemaining_testfeedback = new visual.TextStim({
    win: psychoJS.window,
    name: 'NumTrialRemaining_testfeedback',
    text: '',
    font: 'Open Sans',
    units: undefined, 
    pos: [0, (- 0.4)], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([1, 1, 1]),  opacity: undefined,
    depth: -2.0 
  });
  
  medal_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'medal_2', units : undefined, 
    image : 'task/stimuli/medal/medal.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0, 0], size : [0.25, 0.25],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  response_indicator_4 = new visual.ShapeStim ({
    win: psychoJS.window, name: 'response_indicator_4', 
    vertices: [[-[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [+[0.05, 0.05][0]/2.0, -[0.05, 0.05][1]/2.0], [0, [0.05, 0.05][1]/2.0]],
    ori: 0.0, pos: [0, 0],
    anchor: 'center',
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color('white'),
    fillColor: 'white',
    opacity: 1.0, depth: -4, interpolate: true,
  });
  
  horse_left_9 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_left_9', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[left_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [(- 0.6), 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  horse_right_9 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'horse_right_9', units : undefined, 
    image : (("task/stimuli/horses/" + color_dict[right_distr]) + ".png"), mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0.6, 0], size : [0.3, 0.3],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  bar_3 = new visual.Rect ({
    win: psychoJS.window, name: 'bar_3', 
    width: [length_bar, 0.05][0], height: [length_bar, 0.05][1],
    ori: 0.0, pos: [(- (length_bar / 2)), 0.4],
    anchor: 'center-left',
    lineWidth: 2.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color([0.0039, 0.0039, 0.0039]),
    fillColor: [0.0039, 0.0039, 0.0039],
    opacity: undefined, depth: -7, interpolate: true,
  });
  
  bar_progress_3 = new visual.Rect ({
    win: psychoJS.window, name: 'bar_progress_3', 
    width: [1.0, 1.0][0], height: [1.0, 1.0][1],
    ori: 0.0, pos: [(- (length_bar / 2)), 0.4],
    anchor: 'center-left',
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color('white'),
    fillColor: 'white',
    opacity: undefined, depth: -8, interpolate: true,
  });
  
  key_resp_6 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  text_15 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_15',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [text_pos, 0.4], height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -10.0 
  });
  
  text_41 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_41',
    text: 'reward earned\n',
    font: 'Arial',
    units: undefined, 
    pos: [text_pos, 0.355], height: 0.02,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -11.0 
  });
  
  yes_money_3 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'yes_money_3', units : undefined, 
    image : 'task/stimuli/money/yes_money_mid.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0, (- 0.2)], size : [0.35, 0.35],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -12.0 
  });
  no_money_3 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'no_money_3', units : undefined, 
    image : 'task/stimuli/money/no_money_mid.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, pos : [0, (- 0.2)], size : [0.35, 0.35],
    color : new util.Color([1,1,1]), opacity : 1.0,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -13.0 
  });
  // Initialize components for Routine "repeat"
  repeatClock = new util.Clock();
  // Run 'Begin Experiment' code from repeat_3
  repeatTrials = 1;
  myCount = 0;
  
  // Initialize components for Routine "End"
  EndClock = new util.Clock();
  text_end = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_end',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], height: 0.05,  wrapWidth: undefined, ori: 0.0,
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


var _key_resp_intro_allKeys;
var IntroComponents;
function IntroRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Intro' ---
    t = 0;
    IntroClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('Intro.started', globalClock.getTime());
    key_resp_intro.keys = undefined;
    key_resp_intro.rt = undefined;
    _key_resp_intro_allKeys = [];
    // keep track of which components have finished
    IntroComponents = [];
    IntroComponents.push(text_intro);
    IntroComponents.push(key_resp_intro);
    IntroComponents.push(horse_left);
    IntroComponents.push(horse_right);
    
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
    
    if (key_resp_intro.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_intro.getKeys({keyList: ['space'], waitRelease: false});
      _key_resp_intro_allKeys = _key_resp_intro_allKeys.concat(theseKeys);
      if (_key_resp_intro_allKeys.length > 0) {
        key_resp_intro.keys = _key_resp_intro_allKeys[_key_resp_intro_allKeys.length - 1].name;  // just the last key pressed
        key_resp_intro.rt = _key_resp_intro_allKeys[_key_resp_intro_allKeys.length - 1].rt;
        key_resp_intro.duration = _key_resp_intro_allKeys[_key_resp_intro_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *horse_left* updates
    if (t >= 0.0 && horse_left.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left.tStart = t;  // (not accounting for frame time here)
      horse_left.frameNStart = frameN;  // exact frame index
      
      horse_left.setAutoDraw(true);
    }
    
    
    // *horse_right* updates
    if (t >= 0.0 && horse_right.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right.tStart = t;  // (not accounting for frame time here)
      horse_right.frameNStart = frameN;  // exact frame index
      
      horse_right.setAutoDraw(true);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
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


var _key_resp_intro_2_allKeys;
var Intro_2Components;
function Intro_2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Intro_2' ---
    t = 0;
    Intro_2Clock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('Intro_2.started', globalClock.getTime());
    shape1_img_intro.setPos([x_loc_shape_1, (- 0.3)]);
    shape2_img_intro.setPos([x_loc_shape_2, (- 0.3)]);
    shape3_img_intro.setPos([x_loc_shape_3, (- 0.3)]);
    shape4_img_intro.setPos([x_loc_shape_4, (- 0.3)]);
    key_resp_intro_2.keys = undefined;
    key_resp_intro_2.rt = undefined;
    _key_resp_intro_2_allKeys = [];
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
    
    
    // *horse_left_2* updates
    if (t >= 0.0 && horse_left_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_2.tStart = t;  // (not accounting for frame time here)
      horse_left_2.frameNStart = frameN;  // exact frame index
      
      horse_left_2.setAutoDraw(true);
    }
    
    
    // *horse_right_2* updates
    if (t >= 0.0 && horse_right_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_2.tStart = t;  // (not accounting for frame time here)
      horse_right_2.frameNStart = frameN;  // exact frame index
      
      horse_right_2.setAutoDraw(true);
    }
    
    
    // *shape1_img_intro* updates
    if (t >= 0.0 && shape1_img_intro.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_intro.tStart = t;  // (not accounting for frame time here)
      shape1_img_intro.frameNStart = frameN;  // exact frame index
      
      shape1_img_intro.setAutoDraw(true);
    }
    
    
    // *shape2_img_intro* updates
    if (t >= 0.0 && shape2_img_intro.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_intro.tStart = t;  // (not accounting for frame time here)
      shape2_img_intro.frameNStart = frameN;  // exact frame index
      
      shape2_img_intro.setAutoDraw(true);
    }
    
    
    // *shape3_img_intro* updates
    if (t >= 0.0 && shape3_img_intro.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_intro.tStart = t;  // (not accounting for frame time here)
      shape3_img_intro.frameNStart = frameN;  // exact frame index
      
      shape3_img_intro.setAutoDraw(true);
    }
    
    
    // *shape4_img_intro* updates
    if (t >= 0.0 && shape4_img_intro.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_intro.tStart = t;  // (not accounting for frame time here)
      shape4_img_intro.frameNStart = frameN;  // exact frame index
      
      shape4_img_intro.setAutoDraw(true);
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
    
    if (key_resp_intro_2.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_intro_2.getKeys({keyList: ['space'], waitRelease: false});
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


var opac_left;
var opac_right;
var _key_resp_intro_6_allKeys;
var Intro_dist1Components;
function Intro_dist1RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Intro_dist1' ---
    t = 0;
    Intro_dist1Clock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('Intro_dist1.started', globalClock.getTime());
    // Run 'Begin Routine' code from adj_opac_1
    if ((location_dict[1] === "left")) {
        opac_left = 1;
        opac_right = 0;
    } else {
        opac_left = 0;
        opac_right = 1;
    }
    
    horse_left_15.setOpacity(opac_left);
    key_resp_intro_6.keys = undefined;
    key_resp_intro_6.rt = undefined;
    _key_resp_intro_6_allKeys = [];
    horse_right_16.setOpacity(opac_right);
    shape3_img_intro_new.setPos([x_loc_shape_3, (- 0.3)]);
    shape4_img_intro_new.setPos([x_loc_shape_4, (- 0.3)]);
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
    
    if (key_resp_intro_6.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_intro_6.getKeys({keyList: ['space'], waitRelease: false});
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
    
    
    // *horse_right_16* updates
    if (t >= 0.0 && horse_right_16.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_16.tStart = t;  // (not accounting for frame time here)
      horse_right_16.frameNStart = frameN;  // exact frame index
      
      horse_right_16.setAutoDraw(true);
    }
    
    
    // *shape3_img_intro_new* updates
    if (t >= 0.0 && shape3_img_intro_new.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_intro_new.tStart = t;  // (not accounting for frame time here)
      shape3_img_intro_new.frameNStart = frameN;  // exact frame index
      
      shape3_img_intro_new.setAutoDraw(true);
    }
    
    
    // *shape4_img_intro_new* updates
    if (t >= 0.0 && shape4_img_intro_new.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_intro_new.tStart = t;  // (not accounting for frame time here)
      shape4_img_intro_new.frameNStart = frameN;  // exact frame index
      
      shape4_img_intro_new.setAutoDraw(true);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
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


var _key_resp_intro_7_allKeys;
var Intro_dist2Components;
function Intro_dist2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Intro_dist2' ---
    t = 0;
    Intro_dist2Clock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('Intro_dist2.started', globalClock.getTime());
    // Run 'Begin Routine' code from adj_opac
    if ((location_dict[2] === "left")) {
        opac_left = 1;
        opac_right = 0;
    } else {
        opac_left = 0;
        opac_right = 1;
    }
    
    horse_right_15.setOpacity(opac_right);
    key_resp_intro_7.keys = undefined;
    key_resp_intro_7.rt = undefined;
    _key_resp_intro_7_allKeys = [];
    horse_left_16.setOpacity(opac_left);
    shape1_img_intro_new.setPos([x_loc_shape_1, (- 0.3)]);
    shape2_img_intro_new.setPos([x_loc_shape_2, (- 0.3)]);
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
    
    if (key_resp_intro_7.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_intro_7.getKeys({keyList: ['space'], waitRelease: false});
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
    
    
    // *horse_left_16* updates
    if (t >= 0.0 && horse_left_16.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_16.tStart = t;  // (not accounting for frame time here)
      horse_left_16.frameNStart = frameN;  // exact frame index
      
      horse_left_16.setAutoDraw(true);
    }
    
    
    // *shape1_img_intro_new* updates
    if (t >= 0.0 && shape1_img_intro_new.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_intro_new.tStart = t;  // (not accounting for frame time here)
      shape1_img_intro_new.frameNStart = frameN;  // exact frame index
      
      shape1_img_intro_new.setAutoDraw(true);
    }
    
    
    // *shape2_img_intro_new* updates
    if (t >= 0.0 && shape2_img_intro_new.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_intro_new.tStart = t;  // (not accounting for frame time here)
      shape2_img_intro_new.frameNStart = frameN;  // exact frame index
      
      shape2_img_intro_new.setAutoDraw(true);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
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


var _key_resp_demo_allKeys;
var x_pos_demo_response;
var x_pos_demo_medal;
var x_pos_demo_flipped;
var Intro_4Components;
function Intro_4RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Intro_4' ---
    t = 0;
    Intro_4Clock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('Intro_4.started', globalClock.getTime());
    key_resp_demo.keys = undefined;
    key_resp_demo.rt = undefined;
    _key_resp_demo_allKeys = [];
    shape1_img_demo.setImage((("task/stimuli/shapes/" + shape_2) + ".png"));
    shape2_img_demo.setImage((("task/stimuli/shapes/" + shape_3) + ".png"));
    shape3_img_demo.setImage((("task/stimuli/shapes/" + shape_1) + ".png"));
    shape4_img_demo.setImage((("task/stimuli/shapes/" + shape_1) + ".png"));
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
    
    
    // *horse_left_10* updates
    if (t >= 0.0 && horse_left_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_10.tStart = t;  // (not accounting for frame time here)
      horse_left_10.frameNStart = frameN;  // exact frame index
      
      horse_left_10.setAutoDraw(true);
    }
    
    
    // *horse_right_10* updates
    if (t >= 0.0 && horse_right_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_10.tStart = t;  // (not accounting for frame time here)
      horse_right_10.frameNStart = frameN;  // exact frame index
      
      horse_right_10.setAutoDraw(true);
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
    
    if (key_resp_demo.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_demo.getKeys({keyList: ['left', 'right'], waitRelease: false});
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
    
    
    // *shape2_img_demo* updates
    if (t >= 0.0 && shape2_img_demo.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_demo.tStart = t;  // (not accounting for frame time here)
      shape2_img_demo.frameNStart = frameN;  // exact frame index
      
      shape2_img_demo.setAutoDraw(true);
    }
    
    
    // *shape3_img_demo* updates
    if (t >= 0.0 && shape3_img_demo.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_demo.tStart = t;  // (not accounting for frame time here)
      shape3_img_demo.frameNStart = frameN;  // exact frame index
      
      shape3_img_demo.setAutoDraw(true);
    }
    
    
    // *shape4_img_demo* updates
    if (t >= 0.0 && shape4_img_demo.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_demo.tStart = t;  // (not accounting for frame time here)
      shape4_img_demo.frameNStart = frameN;  // exact frame index
      
      shape4_img_demo.setAutoDraw(true);
    }
    
    
    // *shape5_img_demo* updates
    if (t >= 0.0 && shape5_img_demo.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_demo.tStart = t;  // (not accounting for frame time here)
      shape5_img_demo.frameNStart = frameN;  // exact frame index
      
      shape5_img_demo.setAutoDraw(true);
    }
    
    
    // *text_intro_7* updates
    if (t >= 0.0 && text_intro_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_7.tStart = t;  // (not accounting for frame time here)
      text_intro_7.frameNStart = frameN;  // exact frame index
      
      text_intro_7.setAutoDraw(true);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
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


var _key_resp_allKeys;
var Intro_5Components;
function Intro_5RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Intro_5' ---
    t = 0;
    Intro_5Clock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('Intro_5.started', globalClock.getTime());
    shape1_img_demo_2.setImage((("task/stimuli/shapes/" + shape_2) + ".png"));
    shape2_img_demo_2.setImage((("task/stimuli/shapes/" + shape_3) + ".png"));
    shape3_img_demo_2.setImage((("task/stimuli/shapes/" + shape_1) + ".png"));
    shape4_img_demo_2.setImage((("task/stimuli/shapes/" + shape_1) + ".png"));
    shape5_img_demo_2.setImage((("task/stimuli/shapes/" + shape_2) + ".png"));
    response_indicator_5.setOpacity(1.0);
    response_indicator_5.setPos([x_pos_demo_response, (- 0.1)]);
    key_resp.keys = undefined;
    key_resp.rt = undefined;
    _key_resp_allKeys = [];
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
    
    
    // *horse_right_11* updates
    if (t >= 0.0 && horse_right_11.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_11.tStart = t;  // (not accounting for frame time here)
      horse_right_11.frameNStart = frameN;  // exact frame index
      
      horse_right_11.setAutoDraw(true);
    }
    
    
    // *shape1_img_demo_2* updates
    if (t >= 0.0 && shape1_img_demo_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_demo_2.tStart = t;  // (not accounting for frame time here)
      shape1_img_demo_2.frameNStart = frameN;  // exact frame index
      
      shape1_img_demo_2.setAutoDraw(true);
    }
    
    
    // *shape2_img_demo_2* updates
    if (t >= 0.0 && shape2_img_demo_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_demo_2.tStart = t;  // (not accounting for frame time here)
      shape2_img_demo_2.frameNStart = frameN;  // exact frame index
      
      shape2_img_demo_2.setAutoDraw(true);
    }
    
    
    // *shape3_img_demo_2* updates
    if (t >= 0.0 && shape3_img_demo_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_demo_2.tStart = t;  // (not accounting for frame time here)
      shape3_img_demo_2.frameNStart = frameN;  // exact frame index
      
      shape3_img_demo_2.setAutoDraw(true);
    }
    
    
    // *shape4_img_demo_2* updates
    if (t >= 0.0 && shape4_img_demo_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_demo_2.tStart = t;  // (not accounting for frame time here)
      shape4_img_demo_2.frameNStart = frameN;  // exact frame index
      
      shape4_img_demo_2.setAutoDraw(true);
    }
    
    
    // *shape5_img_demo_2* updates
    if (t >= 0.0 && shape5_img_demo_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_demo_2.tStart = t;  // (not accounting for frame time here)
      shape5_img_demo_2.frameNStart = frameN;  // exact frame index
      
      shape5_img_demo_2.setAutoDraw(true);
    }
    
    
    // *response_indicator_5* updates
    if (t >= 0.0 && response_indicator_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      response_indicator_5.tStart = t;  // (not accounting for frame time here)
      response_indicator_5.frameNStart = frameN;  // exact frame index
      
      response_indicator_5.setAutoDraw(true);
    }
    
    
    // *text_intro_6* updates
    if (t >= 0.0 && text_intro_6.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_6.tStart = t;  // (not accounting for frame time here)
      text_intro_6.frameNStart = frameN;  // exact frame index
      
      text_intro_6.setAutoDraw(true);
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
    
    if (key_resp.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp.getKeys({keyList: ['space'], waitRelease: false});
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
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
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


var _key_resp_3_allKeys;
var Intro_7Components;
function Intro_7RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Intro_7' ---
    t = 0;
    Intro_7Clock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('Intro_7.started', globalClock.getTime());
    shape1_img_demo_4.setImage((("task/stimuli/shapes/" + shape_2) + ".png"));
    shape2_img_demo_4.setImage((("task/stimuli/shapes/" + shape_3) + ".png"));
    shape3_img_demo_4.setImage((("task/stimuli/shapes/" + shape_1) + ".png"));
    shape4_img_demo_4.setImage((("task/stimuli/shapes/" + shape_1) + ".png"));
    shape5_img_demo_4.setImage((("task/stimuli/shapes/" + shape_2) + ".png"));
    response_indicator_7.setOpacity(1.0);
    response_indicator_7.setPos([x_pos_demo_response, (- 0.1)]);
    key_resp_3.keys = undefined;
    key_resp_3.rt = undefined;
    _key_resp_3_allKeys = [];
    medal_demo.setPos([x_pos_demo_medal, (- 0.3)]);
    // keep track of which components have finished
    Intro_7Components = [];
    Intro_7Components.push(horse_left_13);
    Intro_7Components.push(horse_right_13);
    Intro_7Components.push(shape1_img_demo_4);
    Intro_7Components.push(shape2_img_demo_4);
    Intro_7Components.push(shape3_img_demo_4);
    Intro_7Components.push(shape4_img_demo_4);
    Intro_7Components.push(shape5_img_demo_4);
    Intro_7Components.push(response_indicator_7);
    Intro_7Components.push(text_intro_10);
    Intro_7Components.push(text_intro_11);
    Intro_7Components.push(key_resp_3);
    Intro_7Components.push(medal_demo);
    
    Intro_7Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function Intro_7RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Intro_7' ---
    // get current time
    t = Intro_7Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *horse_left_13* updates
    if (t >= 0.0 && horse_left_13.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_13.tStart = t;  // (not accounting for frame time here)
      horse_left_13.frameNStart = frameN;  // exact frame index
      
      horse_left_13.setAutoDraw(true);
    }
    
    
    // *horse_right_13* updates
    if (t >= 0.0 && horse_right_13.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_13.tStart = t;  // (not accounting for frame time here)
      horse_right_13.frameNStart = frameN;  // exact frame index
      
      horse_right_13.setAutoDraw(true);
    }
    
    
    // *shape1_img_demo_4* updates
    if (t >= 0.0 && shape1_img_demo_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_demo_4.tStart = t;  // (not accounting for frame time here)
      shape1_img_demo_4.frameNStart = frameN;  // exact frame index
      
      shape1_img_demo_4.setAutoDraw(true);
    }
    
    
    // *shape2_img_demo_4* updates
    if (t >= 0.0 && shape2_img_demo_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_demo_4.tStart = t;  // (not accounting for frame time here)
      shape2_img_demo_4.frameNStart = frameN;  // exact frame index
      
      shape2_img_demo_4.setAutoDraw(true);
    }
    
    
    // *shape3_img_demo_4* updates
    if (t >= 0.0 && shape3_img_demo_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_demo_4.tStart = t;  // (not accounting for frame time here)
      shape3_img_demo_4.frameNStart = frameN;  // exact frame index
      
      shape3_img_demo_4.setAutoDraw(true);
    }
    
    
    // *shape4_img_demo_4* updates
    if (t >= 0.0 && shape4_img_demo_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_demo_4.tStart = t;  // (not accounting for frame time here)
      shape4_img_demo_4.frameNStart = frameN;  // exact frame index
      
      shape4_img_demo_4.setAutoDraw(true);
    }
    
    
    // *shape5_img_demo_4* updates
    if (t >= 0.0 && shape5_img_demo_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_demo_4.tStart = t;  // (not accounting for frame time here)
      shape5_img_demo_4.frameNStart = frameN;  // exact frame index
      
      shape5_img_demo_4.setAutoDraw(true);
    }
    
    
    // *response_indicator_7* updates
    if (t >= 0.0 && response_indicator_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      response_indicator_7.tStart = t;  // (not accounting for frame time here)
      response_indicator_7.frameNStart = frameN;  // exact frame index
      
      response_indicator_7.setAutoDraw(true);
    }
    
    
    // *text_intro_10* updates
    if (t >= 0.0 && text_intro_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_10.tStart = t;  // (not accounting for frame time here)
      text_intro_10.frameNStart = frameN;  // exact frame index
      
      text_intro_10.setAutoDraw(true);
    }
    
    
    // *text_intro_11* updates
    if (t >= 0.0 && text_intro_11.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_11.tStart = t;  // (not accounting for frame time here)
      text_intro_11.frameNStart = frameN;  // exact frame index
      
      text_intro_11.setAutoDraw(true);
    }
    
    
    // *key_resp_3* updates
    if (t >= 0.0 && key_resp_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_3.tStart = t;  // (not accounting for frame time here)
      key_resp_3.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_3.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_3.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_3.clearEvents(); });
    }
    
    if (key_resp_3.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_3.getKeys({keyList: ['space'], waitRelease: false});
      _key_resp_3_allKeys = _key_resp_3_allKeys.concat(theseKeys);
      if (_key_resp_3_allKeys.length > 0) {
        key_resp_3.keys = _key_resp_3_allKeys[_key_resp_3_allKeys.length - 1].name;  // just the last key pressed
        key_resp_3.rt = _key_resp_3_allKeys[_key_resp_3_allKeys.length - 1].rt;
        key_resp_3.duration = _key_resp_3_allKeys[_key_resp_3_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *medal_demo* updates
    if (t >= 0.0 && medal_demo.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      medal_demo.tStart = t;  // (not accounting for frame time here)
      medal_demo.frameNStart = frameN;  // exact frame index
      
      medal_demo.setAutoDraw(true);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Intro_7Components.forEach( function(thisComponent) {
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


function Intro_7RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Intro_7' ---
    Intro_7Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Intro_7.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_3.corr, level);
    }
    psychoJS.experiment.addData('key_resp_3.keys', key_resp_3.keys);
    if (typeof key_resp_3.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_3.rt', key_resp_3.rt);
        psychoJS.experiment.addData('key_resp_3.duration', key_resp_3.duration);
        routineTimer.reset();
        }
    
    key_resp_3.stop();
    // the Routine "Intro_7" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var _key_resp_13_allKeys;
var Intro_8Components;
function Intro_8RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Intro_8' ---
    t = 0;
    Intro_8Clock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('Intro_8.started', globalClock.getTime());
    shape1_img_demo_10.setImage((("task/stimuli/shapes/" + shape_2) + ".png"));
    shape2_img_demo_10.setImage((("task/stimuli/shapes/" + shape_3) + ".png"));
    shape3_img_demo_10.setImage((("task/stimuli/shapes/" + shape_1) + ".png"));
    shape4_img_demo_10.setImage((("task/stimuli/shapes/" + shape_1) + ".png"));
    shape5_img_demo_10.setImage((("task/stimuli/shapes/" + shape_2) + ".png"));
    response_indicator_19.setOpacity(1.0);
    response_indicator_19.setPos([x_pos_demo_response, (- 0.1)]);
    key_resp_13.keys = undefined;
    key_resp_13.rt = undefined;
    _key_resp_13_allKeys = [];
    medal_demo_5.setPos([x_pos_demo_medal, (- 0.3)]);
    // keep track of which components have finished
    Intro_8Components = [];
    Intro_8Components.push(horse_left_40);
    Intro_8Components.push(horse_right_40);
    Intro_8Components.push(shape1_img_demo_10);
    Intro_8Components.push(shape2_img_demo_10);
    Intro_8Components.push(shape3_img_demo_10);
    Intro_8Components.push(shape4_img_demo_10);
    Intro_8Components.push(shape5_img_demo_10);
    Intro_8Components.push(response_indicator_19);
    Intro_8Components.push(text_intro_12);
    Intro_8Components.push(text_intro_24);
    Intro_8Components.push(key_resp_13);
    Intro_8Components.push(medal_demo_5);
    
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
    
    
    // *horse_right_40* updates
    if (t >= 0.0 && horse_right_40.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_40.tStart = t;  // (not accounting for frame time here)
      horse_right_40.frameNStart = frameN;  // exact frame index
      
      horse_right_40.setAutoDraw(true);
    }
    
    
    // *shape1_img_demo_10* updates
    if (t >= 0.0 && shape1_img_demo_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_demo_10.tStart = t;  // (not accounting for frame time here)
      shape1_img_demo_10.frameNStart = frameN;  // exact frame index
      
      shape1_img_demo_10.setAutoDraw(true);
    }
    
    
    // *shape2_img_demo_10* updates
    if (t >= 0.0 && shape2_img_demo_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_demo_10.tStart = t;  // (not accounting for frame time here)
      shape2_img_demo_10.frameNStart = frameN;  // exact frame index
      
      shape2_img_demo_10.setAutoDraw(true);
    }
    
    
    // *shape3_img_demo_10* updates
    if (t >= 0.0 && shape3_img_demo_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_demo_10.tStart = t;  // (not accounting for frame time here)
      shape3_img_demo_10.frameNStart = frameN;  // exact frame index
      
      shape3_img_demo_10.setAutoDraw(true);
    }
    
    
    // *shape4_img_demo_10* updates
    if (t >= 0.0 && shape4_img_demo_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_demo_10.tStart = t;  // (not accounting for frame time here)
      shape4_img_demo_10.frameNStart = frameN;  // exact frame index
      
      shape4_img_demo_10.setAutoDraw(true);
    }
    
    
    // *shape5_img_demo_10* updates
    if (t >= 0.0 && shape5_img_demo_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_demo_10.tStart = t;  // (not accounting for frame time here)
      shape5_img_demo_10.frameNStart = frameN;  // exact frame index
      
      shape5_img_demo_10.setAutoDraw(true);
    }
    
    
    // *response_indicator_19* updates
    if (t >= 0.0 && response_indicator_19.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      response_indicator_19.tStart = t;  // (not accounting for frame time here)
      response_indicator_19.frameNStart = frameN;  // exact frame index
      
      response_indicator_19.setAutoDraw(true);
    }
    
    
    // *text_intro_12* updates
    if (t >= 0.0 && text_intro_12.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_12.tStart = t;  // (not accounting for frame time here)
      text_intro_12.frameNStart = frameN;  // exact frame index
      
      text_intro_12.setAutoDraw(true);
    }
    
    
    // *text_intro_24* updates
    if (t >= 0.0 && text_intro_24.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_24.tStart = t;  // (not accounting for frame time here)
      text_intro_24.frameNStart = frameN;  // exact frame index
      
      text_intro_24.setAutoDraw(true);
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
    
    if (key_resp_13.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_13.getKeys({keyList: ['space'], waitRelease: false});
      _key_resp_13_allKeys = _key_resp_13_allKeys.concat(theseKeys);
      if (_key_resp_13_allKeys.length > 0) {
        key_resp_13.keys = _key_resp_13_allKeys[_key_resp_13_allKeys.length - 1].name;  // just the last key pressed
        key_resp_13.rt = _key_resp_13_allKeys[_key_resp_13_allKeys.length - 1].rt;
        key_resp_13.duration = _key_resp_13_allKeys[_key_resp_13_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *medal_demo_5* updates
    if (t >= 0.0 && medal_demo_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      medal_demo_5.tStart = t;  // (not accounting for frame time here)
      medal_demo_5.frameNStart = frameN;  // exact frame index
      
      medal_demo_5.setAutoDraw(true);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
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


var _key_resp_15_allKeys;
var Intro_9Components;
function Intro_9RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Intro_9' ---
    t = 0;
    Intro_9Clock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('Intro_9.started', globalClock.getTime());
    shape1_img_demo_12.setImage((("task/stimuli/shapes/" + shape_2) + ".png"));
    shape2_img_demo_12.setImage((("task/stimuli/shapes/" + shape_3) + ".png"));
    shape3_img_demo_12.setImage((("task/stimuli/shapes/" + shape_1) + ".png"));
    shape4_img_demo_12.setImage((("task/stimuli/shapes/" + shape_1) + ".png"));
    shape5_img_demo_12.setImage((("task/stimuli/shapes/" + shape_2) + ".png"));
    key_resp_15.keys = undefined;
    key_resp_15.rt = undefined;
    _key_resp_15_allKeys = [];
    medal_demo_7.setPos([x_pos_demo_flipped, (- 0.3)]);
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
    Intro_9Components.push(medal_demo_7);
    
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
    
    
    // *horse_right_42* updates
    if (t >= 0.0 && horse_right_42.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_42.tStart = t;  // (not accounting for frame time here)
      horse_right_42.frameNStart = frameN;  // exact frame index
      
      horse_right_42.setAutoDraw(true);
    }
    
    
    // *shape1_img_demo_12* updates
    if (t >= 0.0 && shape1_img_demo_12.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_demo_12.tStart = t;  // (not accounting for frame time here)
      shape1_img_demo_12.frameNStart = frameN;  // exact frame index
      
      shape1_img_demo_12.setAutoDraw(true);
    }
    
    
    // *shape2_img_demo_12* updates
    if (t >= 0.0 && shape2_img_demo_12.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_demo_12.tStart = t;  // (not accounting for frame time here)
      shape2_img_demo_12.frameNStart = frameN;  // exact frame index
      
      shape2_img_demo_12.setAutoDraw(true);
    }
    
    
    // *shape3_img_demo_12* updates
    if (t >= 0.0 && shape3_img_demo_12.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_demo_12.tStart = t;  // (not accounting for frame time here)
      shape3_img_demo_12.frameNStart = frameN;  // exact frame index
      
      shape3_img_demo_12.setAutoDraw(true);
    }
    
    
    // *shape4_img_demo_12* updates
    if (t >= 0.0 && shape4_img_demo_12.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_demo_12.tStart = t;  // (not accounting for frame time here)
      shape4_img_demo_12.frameNStart = frameN;  // exact frame index
      
      shape4_img_demo_12.setAutoDraw(true);
    }
    
    
    // *shape5_img_demo_12* updates
    if (t >= 0.0 && shape5_img_demo_12.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_demo_12.tStart = t;  // (not accounting for frame time here)
      shape5_img_demo_12.frameNStart = frameN;  // exact frame index
      
      shape5_img_demo_12.setAutoDraw(true);
    }
    
    
    // *text_intro_17* updates
    if (t >= 0.0 && text_intro_17.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_17.tStart = t;  // (not accounting for frame time here)
      text_intro_17.frameNStart = frameN;  // exact frame index
      
      text_intro_17.setAutoDraw(true);
    }
    
    
    // *text_intro_41* updates
    if (t >= 0.0 && text_intro_41.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_41.tStart = t;  // (not accounting for frame time here)
      text_intro_41.frameNStart = frameN;  // exact frame index
      
      text_intro_41.setAutoDraw(true);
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
    
    if (key_resp_15.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_15.getKeys({keyList: ['space'], waitRelease: false});
      _key_resp_15_allKeys = _key_resp_15_allKeys.concat(theseKeys);
      if (_key_resp_15_allKeys.length > 0) {
        key_resp_15.keys = _key_resp_15_allKeys[_key_resp_15_allKeys.length - 1].name;  // just the last key pressed
        key_resp_15.rt = _key_resp_15_allKeys[_key_resp_15_allKeys.length - 1].rt;
        key_resp_15.duration = _key_resp_15_allKeys[_key_resp_15_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *medal_demo_7* updates
    if (t >= 0.0 && medal_demo_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      medal_demo_7.tStart = t;  // (not accounting for frame time here)
      medal_demo_7.frameNStart = frameN;  // exact frame index
      
      medal_demo_7.setAutoDraw(true);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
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


var _key_resp_intro_8_allKeys;
var reminder_1Components;
function reminder_1RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'reminder_1' ---
    t = 0;
    reminder_1Clock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('reminder_1.started', globalClock.getTime());
    // Run 'Begin Routine' code from adj_opac_1_reminder
    if ((location_dict[1] === "left")) {
        opac_left = 1;
        opac_right = 0;
    } else {
        opac_left = 0;
        opac_right = 1;
    }
    
    horse_left_18.setOpacity(opac_left);
    key_resp_intro_8.keys = undefined;
    key_resp_intro_8.rt = undefined;
    _key_resp_intro_8_allKeys = [];
    horse_right_18.setOpacity(opac_right);
    shape_3_img_intro_3_new.setPos([x_loc_shape_3, (- 0.3)]);
    shape4_img_intro_3_new.setPos([x_loc_shape_4, (- 0.3)]);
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
    
    if (key_resp_intro_8.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_intro_8.getKeys({keyList: ['space'], waitRelease: false});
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
    
    
    // *horse_right_18* updates
    if (t >= 0.0 && horse_right_18.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_18.tStart = t;  // (not accounting for frame time here)
      horse_right_18.frameNStart = frameN;  // exact frame index
      
      horse_right_18.setAutoDraw(true);
    }
    
    
    // *shape_3_img_intro_3_new* updates
    if (t >= 0.0 && shape_3_img_intro_3_new.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape_3_img_intro_3_new.tStart = t;  // (not accounting for frame time here)
      shape_3_img_intro_3_new.frameNStart = frameN;  // exact frame index
      
      shape_3_img_intro_3_new.setAutoDraw(true);
    }
    
    
    // *shape4_img_intro_3_new* updates
    if (t >= 0.0 && shape4_img_intro_3_new.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_intro_3_new.tStart = t;  // (not accounting for frame time here)
      shape4_img_intro_3_new.frameNStart = frameN;  // exact frame index
      
      shape4_img_intro_3_new.setAutoDraw(true);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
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


var _key_resp_intro_9_allKeys;
var reminder_2Components;
function reminder_2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'reminder_2' ---
    t = 0;
    reminder_2Clock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('reminder_2.started', globalClock.getTime());
    // Run 'Begin Routine' code from adj_opac_reminder
    if ((location_dict[2] === "left")) {
        opac_left = 1;
        opac_right = 0;
    } else {
        opac_left = 0;
        opac_right = 1;
    }
    
    horse_right_19.setOpacity(opac_right);
    key_resp_intro_9.keys = undefined;
    key_resp_intro_9.rt = undefined;
    _key_resp_intro_9_allKeys = [];
    horse_left_19.setOpacity(opac_left);
    shape1_img_intro_3_new.setPos([x_loc_shape_1, (- 0.3)]);
    shape2_img_intro_3_new.setPos([x_loc_shape_2, (- 0.3)]);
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
    
    if (key_resp_intro_9.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_intro_9.getKeys({keyList: ['space'], waitRelease: false});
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
    
    
    // *horse_left_19* updates
    if (t >= 0.0 && horse_left_19.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_19.tStart = t;  // (not accounting for frame time here)
      horse_left_19.frameNStart = frameN;  // exact frame index
      
      horse_left_19.setAutoDraw(true);
    }
    
    
    // *shape1_img_intro_3_new* updates
    if (t >= 0.0 && shape1_img_intro_3_new.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_intro_3_new.tStart = t;  // (not accounting for frame time here)
      shape1_img_intro_3_new.frameNStart = frameN;  // exact frame index
      
      shape1_img_intro_3_new.setAutoDraw(true);
    }
    
    
    // *shape2_img_intro_3_new* updates
    if (t >= 0.0 && shape2_img_intro_3_new.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_intro_3_new.tStart = t;  // (not accounting for frame time here)
      shape2_img_intro_3_new.frameNStart = frameN;  // exact frame index
      
      shape2_img_intro_3_new.setAutoDraw(true);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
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


var _key_resp_intro_20_allKeys;
var Intro_10Components;
function Intro_10RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Intro_10' ---
    t = 0;
    Intro_10Clock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('Intro_10.started', globalClock.getTime());
    key_resp_intro_20.keys = undefined;
    key_resp_intro_20.rt = undefined;
    _key_resp_intro_20_allKeys = [];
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
    
    if (key_resp_intro_20.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_intro_20.getKeys({keyList: ['space'], waitRelease: false});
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


var demo_trials;
function demo_trialsLoopBegin(demo_trialsLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    demo_trials = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'task/trial-sequences/mini/ew_mini.xlsx',
      seed: undefined, name: 'demo_trials'
    });
    psychoJS.experiment.addLoop(demo_trials); // add the loop to the experiment
    currentLoop = demo_trials;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    demo_trials.forEach(function() {
      snapshot = demo_trials.getSnapshot();
    
      demo_trialsLoopScheduler.add(importConditions(snapshot));
      demo_trialsLoopScheduler.add(demo_trialRoutineBegin(snapshot));
      demo_trialsLoopScheduler.add(demo_trialRoutineEachFrame());
      demo_trialsLoopScheduler.add(demo_trialRoutineEnd(snapshot));
      demo_trialsLoopScheduler.add(demo_trial_maskRoutineBegin(snapshot));
      demo_trialsLoopScheduler.add(demo_trial_maskRoutineEachFrame());
      demo_trialsLoopScheduler.add(demo_trial_maskRoutineEnd(snapshot));
      demo_trialsLoopScheduler.add(demo_trial_responseRoutineBegin(snapshot));
      demo_trialsLoopScheduler.add(demo_trial_responseRoutineEachFrame());
      demo_trialsLoopScheduler.add(demo_trial_responseRoutineEnd(snapshot));
      demo_trialsLoopScheduler.add(demo_feedbackRoutineBegin(snapshot));
      demo_trialsLoopScheduler.add(demo_feedbackRoutineEachFrame());
      demo_trialsLoopScheduler.add(demo_feedbackRoutineEnd(snapshot));
      demo_trialsLoopScheduler.add(demo_trialsLoopEndIteration(demo_trialsLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function demo_trialsLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(demo_trials);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function demo_trialsLoopEndIteration(scheduler, snapshot) {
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


var pre_testing_trials_repeat;
function pre_testing_trials_repeatLoopBegin(pre_testing_trials_repeatLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    pre_testing_trials_repeat = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 4, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'pre_testing_trials_repeat'
    });
    psychoJS.experiment.addLoop(pre_testing_trials_repeat); // add the loop to the experiment
    currentLoop = pre_testing_trials_repeat;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    pre_testing_trials_repeat.forEach(function() {
      snapshot = pre_testing_trials_repeat.getSnapshot();
    
      pre_testing_trials_repeatLoopScheduler.add(importConditions(snapshot));
      const pre_testing_trialsLoopScheduler = new Scheduler(psychoJS);
      pre_testing_trials_repeatLoopScheduler.add(pre_testing_trialsLoopBegin(pre_testing_trialsLoopScheduler, snapshot));
      pre_testing_trials_repeatLoopScheduler.add(pre_testing_trialsLoopScheduler);
      pre_testing_trials_repeatLoopScheduler.add(pre_testing_trialsLoopEnd);
      pre_testing_trials_repeatLoopScheduler.add(pre_repeatRoutineBegin(snapshot));
      pre_testing_trials_repeatLoopScheduler.add(pre_repeatRoutineEachFrame());
      pre_testing_trials_repeatLoopScheduler.add(pre_repeatRoutineEnd(snapshot));
      pre_testing_trials_repeatLoopScheduler.add(pre_testing_trials_repeatLoopEndIteration(pre_testing_trials_repeatLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


var pre_testing_trials;
function pre_testing_trialsLoopBegin(pre_testing_trialsLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    pre_testing_trials = new TrialHandler({
      psychoJS: psychoJS,
      nReps: pre_repeatTrials, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: TrialHandler.importConditions(psychoJS.serverManager, ("task/trial-sequences/" + pre_test_path), pre_repeatIndices),
      seed: undefined, name: 'pre_testing_trials'
    });
    psychoJS.experiment.addLoop(pre_testing_trials); // add the loop to the experiment
    currentLoop = pre_testing_trials;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    pre_testing_trials.forEach(function() {
      snapshot = pre_testing_trials.getSnapshot();
    
      pre_testing_trialsLoopScheduler.add(importConditions(snapshot));
      pre_testing_trialsLoopScheduler.add(pre_testing_trialRoutineBegin(snapshot));
      pre_testing_trialsLoopScheduler.add(pre_testing_trialRoutineEachFrame());
      pre_testing_trialsLoopScheduler.add(pre_testing_trialRoutineEnd(snapshot));
      pre_testing_trialsLoopScheduler.add(pre_testing_trial_maskRoutineBegin(snapshot));
      pre_testing_trialsLoopScheduler.add(pre_testing_trial_maskRoutineEachFrame());
      pre_testing_trialsLoopScheduler.add(pre_testing_trial_maskRoutineEnd(snapshot));
      pre_testing_trialsLoopScheduler.add(pre_testing_trial_responseRoutineBegin(snapshot));
      pre_testing_trialsLoopScheduler.add(pre_testing_trial_responseRoutineEachFrame());
      pre_testing_trialsLoopScheduler.add(pre_testing_trial_responseRoutineEnd(snapshot));
      pre_testing_trialsLoopScheduler.add(pre_testing_feedbackRoutineBegin(snapshot));
      pre_testing_trialsLoopScheduler.add(pre_testing_feedbackRoutineEachFrame());
      pre_testing_trialsLoopScheduler.add(pre_testing_feedbackRoutineEnd(snapshot));
      pre_testing_trialsLoopScheduler.add(pre_testing_trialsLoopEndIteration(pre_testing_trialsLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function pre_testing_trialsLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(pre_testing_trials);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function pre_testing_trialsLoopEndIteration(scheduler, snapshot) {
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


async function pre_testing_trials_repeatLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(pre_testing_trials_repeat);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function pre_testing_trials_repeatLoopEndIteration(scheduler, snapshot) {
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


var testing_trials_repeat;
function testing_trials_repeatLoopBegin(testing_trials_repeatLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    testing_trials_repeat = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 4, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'testing_trials_repeat'
    });
    psychoJS.experiment.addLoop(testing_trials_repeat); // add the loop to the experiment
    currentLoop = testing_trials_repeat;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    testing_trials_repeat.forEach(function() {
      snapshot = testing_trials_repeat.getSnapshot();
    
      testing_trials_repeatLoopScheduler.add(importConditions(snapshot));
      const testing_trialsLoopScheduler = new Scheduler(psychoJS);
      testing_trials_repeatLoopScheduler.add(testing_trialsLoopBegin(testing_trialsLoopScheduler, snapshot));
      testing_trials_repeatLoopScheduler.add(testing_trialsLoopScheduler);
      testing_trials_repeatLoopScheduler.add(testing_trialsLoopEnd);
      testing_trials_repeatLoopScheduler.add(repeatRoutineBegin(snapshot));
      testing_trials_repeatLoopScheduler.add(repeatRoutineEachFrame());
      testing_trials_repeatLoopScheduler.add(repeatRoutineEnd(snapshot));
      testing_trials_repeatLoopScheduler.add(testing_trials_repeatLoopEndIteration(testing_trials_repeatLoopScheduler, snapshot));
    });
    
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
      nReps: repeatTrials, method: TrialHandler.Method.RANDOM,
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
      testing_trialsLoopScheduler.add(testing_trial_responseRoutineBegin(snapshot));
      testing_trialsLoopScheduler.add(testing_trial_responseRoutineEachFrame());
      testing_trialsLoopScheduler.add(testing_trial_responseRoutineEnd(snapshot));
      testing_trialsLoopScheduler.add(testing_feedbackRoutineBegin(snapshot));
      testing_trialsLoopScheduler.add(testing_feedbackRoutineEachFrame());
      testing_trialsLoopScheduler.add(testing_feedbackRoutineEnd(snapshot));
      testing_trialsLoopScheduler.add(testing_trialsLoopEndIteration(testing_trialsLoopScheduler, snapshot));
    });
    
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


async function testing_trials_repeatLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(testing_trials_repeat);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function testing_trials_repeatLoopEndIteration(scheduler, snapshot) {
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


var _key_resp_train_allKeys;
var training_trialComponents;
function training_trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'training_trial' ---
    t = 0;
    training_trialClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('training_trial.started', globalClock.getTime());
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
    
    if (key_resp_train.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_train.getKeys({keyList: ['left', 'right'], waitRelease: false});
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
    
    
    // *shape2_img_train* updates
    if (t >= 0.0 && shape2_img_train.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_train.tStart = t;  // (not accounting for frame time here)
      shape2_img_train.frameNStart = frameN;  // exact frame index
      
      shape2_img_train.setAutoDraw(true);
    }
    
    
    // *shape3_img_train* updates
    if (t >= 0.0 && shape3_img_train.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_train.tStart = t;  // (not accounting for frame time here)
      shape3_img_train.frameNStart = frameN;  // exact frame index
      
      shape3_img_train.setAutoDraw(true);
    }
    
    
    // *shape4_img_train* updates
    if (t >= 0.0 && shape4_img_train.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_train.tStart = t;  // (not accounting for frame time here)
      shape4_img_train.frameNStart = frameN;  // exact frame index
      
      shape4_img_train.setAutoDraw(true);
    }
    
    
    // *shape5_img_train* updates
    if (t >= 0.0 && shape5_img_train.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_train.tStart = t;  // (not accounting for frame time here)
      shape5_img_train.frameNStart = frameN;  // exact frame index
      
      shape5_img_train.setAutoDraw(true);
    }
    
    
    // *NumTrialRemaining_train* updates
    if (t >= 0.0 && NumTrialRemaining_train.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NumTrialRemaining_train.tStart = t;  // (not accounting for frame time here)
      NumTrialRemaining_train.frameNStart = frameN;  // exact frame index
      
      NumTrialRemaining_train.setAutoDraw(true);
    }
    
    
    // *horse_left_4* updates
    if (t >= 0.0 && horse_left_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_4.tStart = t;  // (not accounting for frame time here)
      horse_left_4.frameNStart = frameN;  // exact frame index
      
      horse_left_4.setAutoDraw(true);
    }
    
    
    // *horse_right_4* updates
    if (t >= 0.0 && horse_right_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_4.tStart = t;  // (not accounting for frame time here)
      horse_right_4.frameNStart = frameN;  // exact frame index
      
      horse_right_4.setAutoDraw(true);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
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


var training_trial_responseComponents;
function training_trial_responseRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'training_trial_response' ---
    t = 0;
    training_trial_responseClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    routineTimer.add(0.100000);
    // update component parameters for each repeat
    psychoJS.experiment.addData('training_trial_response.started', globalClock.getTime());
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


var frameRemains;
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
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (text_intro_43.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      text_intro_43.setAutoDraw(false);
    }
    
    
    // *shape1_img_train_2* updates
    if (t >= 0.0 && shape1_img_train_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_train_2.tStart = t;  // (not accounting for frame time here)
      shape1_img_train_2.frameNStart = frameN;  // exact frame index
      
      shape1_img_train_2.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape1_img_train_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape1_img_train_2.setAutoDraw(false);
    }
    
    
    // *shape2_img_train_2* updates
    if (t >= 0.0 && shape2_img_train_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_train_2.tStart = t;  // (not accounting for frame time here)
      shape2_img_train_2.frameNStart = frameN;  // exact frame index
      
      shape2_img_train_2.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape2_img_train_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape2_img_train_2.setAutoDraw(false);
    }
    
    
    // *shape3_img_train_2* updates
    if (t >= 0.0 && shape3_img_train_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_train_2.tStart = t;  // (not accounting for frame time here)
      shape3_img_train_2.frameNStart = frameN;  // exact frame index
      
      shape3_img_train_2.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape3_img_train_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape3_img_train_2.setAutoDraw(false);
    }
    
    
    // *shape4_img_train_2* updates
    if (t >= 0.0 && shape4_img_train_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_train_2.tStart = t;  // (not accounting for frame time here)
      shape4_img_train_2.frameNStart = frameN;  // exact frame index
      
      shape4_img_train_2.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape4_img_train_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape4_img_train_2.setAutoDraw(false);
    }
    
    
    // *shape5_img_train_2* updates
    if (t >= 0.0 && shape5_img_train_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_train_2.tStart = t;  // (not accounting for frame time here)
      shape5_img_train_2.frameNStart = frameN;  // exact frame index
      
      shape5_img_train_2.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape5_img_train_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape5_img_train_2.setAutoDraw(false);
    }
    
    
    // *NumTrialRemaining_train_2* updates
    if (t >= 0.0 && NumTrialRemaining_train_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NumTrialRemaining_train_2.tStart = t;  // (not accounting for frame time here)
      NumTrialRemaining_train_2.frameNStart = frameN;  // exact frame index
      
      NumTrialRemaining_train_2.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (NumTrialRemaining_train_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      NumTrialRemaining_train_2.setAutoDraw(false);
    }
    
    
    // *horse_left_5* updates
    if (t >= 0.0 && horse_left_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_5.tStart = t;  // (not accounting for frame time here)
      horse_left_5.frameNStart = frameN;  // exact frame index
      
      horse_left_5.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (horse_left_5.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      horse_left_5.setAutoDraw(false);
    }
    
    
    // *horse_right_5* updates
    if (t >= 0.0 && horse_right_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_5.tStart = t;  // (not accounting for frame time here)
      horse_right_5.frameNStart = frameN;  // exact frame index
      
      horse_right_5.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (horse_right_5.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      horse_right_5.setAutoDraw(false);
    }
    
    
    // *response_indicator* updates
    if (t >= 0.0 && response_indicator.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      response_indicator.tStart = t;  // (not accounting for frame time here)
      response_indicator.frameNStart = frameN;  // exact frame index
      
      response_indicator.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (response_indicator.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      response_indicator.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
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
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var _key_resp_train_feedback_2_allKeys;
var training_feedback_2Components;
function training_feedback_2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'training_feedback_2' ---
    t = 0;
    training_feedback_2Clock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('training_feedback_2.started', globalClock.getTime());
    shape1_img_train_feedback_2.setImage((("task/stimuli/shapes/" + shape_dict[shape1]) + ".png"));
    shape2_img_train_feedback_2.setImage((("task/stimuli/shapes/" + shape_dict[shape2]) + ".png"));
    shape3_img_train_feedback_2.setImage((("task/stimuli/shapes/" + shape_dict[shape3]) + ".png"));
    shape4_img_train_feedback_2.setImage((("task/stimuli/shapes/" + shape_dict[shape4]) + ".png"));
    shape5_img_train_feedback_2.setImage((("task/stimuli/shapes/" + shape_dict[shape5]) + ".png"));
    key_resp_train_feedback_2.keys = undefined;
    key_resp_train_feedback_2.rt = undefined;
    _key_resp_train_feedback_2_allKeys = [];
    text_feedback_train_2.setText(msg);
    NumTrialRemaining_trainfeedback_2.setText((((("You are on " + (trials.thisN + 1).toString()) + " of ") + trials.trialList.length.toString()) + " training trials"));
    medal_3.setPos([x_pos_medal, (- 0.3)]);
    response_indicator_8.setOpacity(opac);
    response_indicator_8.setPos([x_pos_response, (- 0.1)]);
    // keep track of which components have finished
    training_feedback_2Components = [];
    training_feedback_2Components.push(text_intro_44);
    training_feedback_2Components.push(shape1_img_train_feedback_2);
    training_feedback_2Components.push(shape2_img_train_feedback_2);
    training_feedback_2Components.push(shape3_img_train_feedback_2);
    training_feedback_2Components.push(shape4_img_train_feedback_2);
    training_feedback_2Components.push(shape5_img_train_feedback_2);
    training_feedback_2Components.push(key_resp_train_feedback_2);
    training_feedback_2Components.push(text_feedback_train_2);
    training_feedback_2Components.push(NumTrialRemaining_trainfeedback_2);
    training_feedback_2Components.push(horse_left_14);
    training_feedback_2Components.push(horse_right_14);
    training_feedback_2Components.push(medal_3);
    training_feedback_2Components.push(response_indicator_8);
    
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
    
    // *text_intro_44* updates
    if (t >= 0.0 && text_intro_44.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_44.tStart = t;  // (not accounting for frame time here)
      text_intro_44.frameNStart = frameN;  // exact frame index
      
      text_intro_44.setAutoDraw(true);
    }
    
    
    // *shape1_img_train_feedback_2* updates
    if (t >= 0.0 && shape1_img_train_feedback_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_train_feedback_2.tStart = t;  // (not accounting for frame time here)
      shape1_img_train_feedback_2.frameNStart = frameN;  // exact frame index
      
      shape1_img_train_feedback_2.setAutoDraw(true);
    }
    
    
    // *shape2_img_train_feedback_2* updates
    if (t >= 0.0 && shape2_img_train_feedback_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_train_feedback_2.tStart = t;  // (not accounting for frame time here)
      shape2_img_train_feedback_2.frameNStart = frameN;  // exact frame index
      
      shape2_img_train_feedback_2.setAutoDraw(true);
    }
    
    
    // *shape3_img_train_feedback_2* updates
    if (t >= 0.0 && shape3_img_train_feedback_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_train_feedback_2.tStart = t;  // (not accounting for frame time here)
      shape3_img_train_feedback_2.frameNStart = frameN;  // exact frame index
      
      shape3_img_train_feedback_2.setAutoDraw(true);
    }
    
    
    // *shape4_img_train_feedback_2* updates
    if (t >= 0.0 && shape4_img_train_feedback_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_train_feedback_2.tStart = t;  // (not accounting for frame time here)
      shape4_img_train_feedback_2.frameNStart = frameN;  // exact frame index
      
      shape4_img_train_feedback_2.setAutoDraw(true);
    }
    
    
    // *shape5_img_train_feedback_2* updates
    if (t >= 0.0 && shape5_img_train_feedback_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_train_feedback_2.tStart = t;  // (not accounting for frame time here)
      shape5_img_train_feedback_2.frameNStart = frameN;  // exact frame index
      
      shape5_img_train_feedback_2.setAutoDraw(true);
    }
    
    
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
    
    if (key_resp_train_feedback_2.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_train_feedback_2.getKeys({keyList: ['space'], waitRelease: false});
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
    
    
    // *NumTrialRemaining_trainfeedback_2* updates
    if (t >= 0.0 && NumTrialRemaining_trainfeedback_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NumTrialRemaining_trainfeedback_2.tStart = t;  // (not accounting for frame time here)
      NumTrialRemaining_trainfeedback_2.frameNStart = frameN;  // exact frame index
      
      NumTrialRemaining_trainfeedback_2.setAutoDraw(true);
    }
    
    
    // *horse_left_14* updates
    if (t >= 0.0 && horse_left_14.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_14.tStart = t;  // (not accounting for frame time here)
      horse_left_14.frameNStart = frameN;  // exact frame index
      
      horse_left_14.setAutoDraw(true);
    }
    
    
    // *horse_right_14* updates
    if (t >= 0.0 && horse_right_14.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_14.tStart = t;  // (not accounting for frame time here)
      horse_right_14.frameNStart = frameN;  // exact frame index
      
      horse_right_14.setAutoDraw(true);
    }
    
    
    // *medal_3* updates
    if (t >= 0.0 && medal_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      medal_3.tStart = t;  // (not accounting for frame time here)
      medal_3.frameNStart = frameN;  // exact frame index
      
      medal_3.setAutoDraw(true);
    }
    
    
    // *response_indicator_8* updates
    if (t >= 0.0 && response_indicator_8.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      response_indicator_8.tStart = t;  // (not accounting for frame time here)
      response_indicator_8.frameNStart = frameN;  // exact frame index
      
      response_indicator_8.setAutoDraw(true);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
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


function training_feedback_2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'training_feedback_2' ---
    training_feedback_2Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('training_feedback_2.stopped', globalClock.getTime());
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
    // Run 'End Routine' code from opac_code
    opac = 0;
    
    // the Routine "training_feedback_2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var _key_resp_intro_4_allKeys;
var test_introComponents;
function test_introRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'test_intro' ---
    t = 0;
    test_introClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('test_intro.started', globalClock.getTime());
    key_resp_intro_4.keys = undefined;
    key_resp_intro_4.rt = undefined;
    _key_resp_intro_4_allKeys = [];
    // keep track of which components have finished
    test_introComponents = [];
    test_introComponents.push(text_intro_4);
    test_introComponents.push(key_resp_intro_4);
    
    test_introComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function test_introRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'test_intro' ---
    // get current time
    t = test_introClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_intro_4* updates
    if (t >= 0.0 && text_intro_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_4.tStart = t;  // (not accounting for frame time here)
      text_intro_4.frameNStart = frameN;  // exact frame index
      
      text_intro_4.setAutoDraw(true);
    }
    
    
    // *key_resp_intro_4* updates
    if (t >= 0.0 && key_resp_intro_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_intro_4.tStart = t;  // (not accounting for frame time here)
      key_resp_intro_4.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_intro_4.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_intro_4.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_intro_4.clearEvents(); });
    }
    
    if (key_resp_intro_4.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_intro_4.getKeys({keyList: ['space'], waitRelease: false});
      _key_resp_intro_4_allKeys = _key_resp_intro_4_allKeys.concat(theseKeys);
      if (_key_resp_intro_4_allKeys.length > 0) {
        key_resp_intro_4.keys = _key_resp_intro_4_allKeys[_key_resp_intro_4_allKeys.length - 1].name;  // just the last key pressed
        key_resp_intro_4.rt = _key_resp_intro_4_allKeys[_key_resp_intro_4_allKeys.length - 1].rt;
        key_resp_intro_4.duration = _key_resp_intro_4_allKeys[_key_resp_intro_4_allKeys.length - 1].duration;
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
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    test_introComponents.forEach( function(thisComponent) {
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


function test_introRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'test_intro' ---
    test_introComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('test_intro.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_intro_4.corr, level);
    }
    psychoJS.experiment.addData('key_resp_intro_4.keys', key_resp_intro_4.keys);
    if (typeof key_resp_intro_4.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_intro_4.rt', key_resp_intro_4.rt);
        psychoJS.experiment.addData('key_resp_intro_4.duration', key_resp_intro_4.duration);
        routineTimer.reset();
        }
    
    key_resp_intro_4.stop();
    // the Routine "test_intro" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var _key_resp_demo_2_allKeys;
var test_intro_2Components;
function test_intro_2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'test_intro_2' ---
    t = 0;
    test_intro_2Clock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('test_intro_2.started', globalClock.getTime());
    key_resp_demo_2.keys = undefined;
    key_resp_demo_2.rt = undefined;
    _key_resp_demo_2_allKeys = [];
    shape1_img_demo_6.setImage((("task/stimuli/shapes/" + shape_2) + ".png"));
    shape2_img_demo_6.setImage((("task/stimuli/shapes/" + shape_3) + ".png"));
    shape3_img_demo_6.setImage((("task/stimuli/shapes/" + shape_1) + ".png"));
    shape4_img_demo_6.setImage((("task/stimuli/shapes/" + shape_1) + ".png"));
    shape5_img_demo_6.setImage((("task/stimuli/shapes/" + shape_2) + ".png"));
    // keep track of which components have finished
    test_intro_2Components = [];
    test_intro_2Components.push(text_intro_31);
    test_intro_2Components.push(horse_left_36);
    test_intro_2Components.push(horse_right_36);
    test_intro_2Components.push(key_resp_demo_2);
    test_intro_2Components.push(shape1_img_demo_6);
    test_intro_2Components.push(shape2_img_demo_6);
    test_intro_2Components.push(shape3_img_demo_6);
    test_intro_2Components.push(shape4_img_demo_6);
    test_intro_2Components.push(shape5_img_demo_6);
    test_intro_2Components.push(text_intro_32);
    
    test_intro_2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function test_intro_2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'test_intro_2' ---
    // get current time
    t = test_intro_2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_intro_31* updates
    if (t >= 0.0 && text_intro_31.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_31.tStart = t;  // (not accounting for frame time here)
      text_intro_31.frameNStart = frameN;  // exact frame index
      
      text_intro_31.setAutoDraw(true);
    }
    
    
    // *horse_left_36* updates
    if (t >= 0.0 && horse_left_36.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_36.tStart = t;  // (not accounting for frame time here)
      horse_left_36.frameNStart = frameN;  // exact frame index
      
      horse_left_36.setAutoDraw(true);
    }
    
    
    // *horse_right_36* updates
    if (t >= 0.0 && horse_right_36.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_36.tStart = t;  // (not accounting for frame time here)
      horse_right_36.frameNStart = frameN;  // exact frame index
      
      horse_right_36.setAutoDraw(true);
    }
    
    
    // *key_resp_demo_2* updates
    if (t >= 0.0 && key_resp_demo_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_demo_2.tStart = t;  // (not accounting for frame time here)
      key_resp_demo_2.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_demo_2.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_demo_2.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_demo_2.clearEvents(); });
    }
    
    if (key_resp_demo_2.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_demo_2.getKeys({keyList: ['space'], waitRelease: false});
      _key_resp_demo_2_allKeys = _key_resp_demo_2_allKeys.concat(theseKeys);
      if (_key_resp_demo_2_allKeys.length > 0) {
        key_resp_demo_2.keys = _key_resp_demo_2_allKeys[_key_resp_demo_2_allKeys.length - 1].name;  // just the last key pressed
        key_resp_demo_2.rt = _key_resp_demo_2_allKeys[_key_resp_demo_2_allKeys.length - 1].rt;
        key_resp_demo_2.duration = _key_resp_demo_2_allKeys[_key_resp_demo_2_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *shape1_img_demo_6* updates
    if (t >= 0.0 && shape1_img_demo_6.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_demo_6.tStart = t;  // (not accounting for frame time here)
      shape1_img_demo_6.frameNStart = frameN;  // exact frame index
      
      shape1_img_demo_6.setAutoDraw(true);
    }
    
    
    // *shape2_img_demo_6* updates
    if (t >= 0.0 && shape2_img_demo_6.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_demo_6.tStart = t;  // (not accounting for frame time here)
      shape2_img_demo_6.frameNStart = frameN;  // exact frame index
      
      shape2_img_demo_6.setAutoDraw(true);
    }
    
    
    // *shape3_img_demo_6* updates
    if (t >= 0.0 && shape3_img_demo_6.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_demo_6.tStart = t;  // (not accounting for frame time here)
      shape3_img_demo_6.frameNStart = frameN;  // exact frame index
      
      shape3_img_demo_6.setAutoDraw(true);
    }
    
    
    // *shape4_img_demo_6* updates
    if (t >= 0.0 && shape4_img_demo_6.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_demo_6.tStart = t;  // (not accounting for frame time here)
      shape4_img_demo_6.frameNStart = frameN;  // exact frame index
      
      shape4_img_demo_6.setAutoDraw(true);
    }
    
    
    // *shape5_img_demo_6* updates
    if (t >= 0.0 && shape5_img_demo_6.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_demo_6.tStart = t;  // (not accounting for frame time here)
      shape5_img_demo_6.frameNStart = frameN;  // exact frame index
      
      shape5_img_demo_6.setAutoDraw(true);
    }
    
    
    // *text_intro_32* updates
    if (t >= 0.0 && text_intro_32.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_32.tStart = t;  // (not accounting for frame time here)
      text_intro_32.frameNStart = frameN;  // exact frame index
      
      text_intro_32.setAutoDraw(true);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    test_intro_2Components.forEach( function(thisComponent) {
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


function test_intro_2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'test_intro_2' ---
    test_intro_2Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('test_intro_2.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_demo_2.corr, level);
    }
    psychoJS.experiment.addData('key_resp_demo_2.keys', key_resp_demo_2.keys);
    if (typeof key_resp_demo_2.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_demo_2.rt', key_resp_demo_2.rt);
        psychoJS.experiment.addData('key_resp_demo_2.duration', key_resp_demo_2.duration);
        routineTimer.reset();
        }
    
    key_resp_demo_2.stop();
    // the Routine "test_intro_2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var _key_resp_demo_3_allKeys;
var test_intro_3Components;
function test_intro_3RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'test_intro_3' ---
    t = 0;
    test_intro_3Clock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('test_intro_3.started', globalClock.getTime());
    key_resp_demo_3.keys = undefined;
    key_resp_demo_3.rt = undefined;
    _key_resp_demo_3_allKeys = [];
    shape1_img_demo_7.setImage('task/stimuli/shapes/star.png');
    shape2_img_demo_7.setImage('task/stimuli/shapes/star.png');
    shape3_img_demo_7.setImage('task/stimuli/shapes/star.png');
    shape4_img_demo_7.setImage('task/stimuli/shapes/star.png');
    shape5_img_demo_7.setImage('task/stimuli/shapes/star.png');
    // Run 'Begin Routine' code from demo_response_2
    x_pos_demo_response = 0;
    if ((location_dict[2] === "left")) {
        x_pos_demo_medal = (- 0.6);
    } else {
        x_pos_demo_medal = 0.6;
    }
    
    // keep track of which components have finished
    test_intro_3Components = [];
    test_intro_3Components.push(text_intro_33);
    test_intro_3Components.push(horse_left_37);
    test_intro_3Components.push(horse_right_37);
    test_intro_3Components.push(key_resp_demo_3);
    test_intro_3Components.push(shape1_img_demo_7);
    test_intro_3Components.push(shape2_img_demo_7);
    test_intro_3Components.push(shape3_img_demo_7);
    test_intro_3Components.push(shape4_img_demo_7);
    test_intro_3Components.push(shape5_img_demo_7);
    test_intro_3Components.push(text_intro_34);
    
    test_intro_3Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function test_intro_3RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'test_intro_3' ---
    // get current time
    t = test_intro_3Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_intro_33* updates
    if (t >= 0.0 && text_intro_33.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_33.tStart = t;  // (not accounting for frame time here)
      text_intro_33.frameNStart = frameN;  // exact frame index
      
      text_intro_33.setAutoDraw(true);
    }
    
    
    // *horse_left_37* updates
    if (t >= 0.0 && horse_left_37.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_37.tStart = t;  // (not accounting for frame time here)
      horse_left_37.frameNStart = frameN;  // exact frame index
      
      horse_left_37.setAutoDraw(true);
    }
    
    
    // *horse_right_37* updates
    if (t >= 0.0 && horse_right_37.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_37.tStart = t;  // (not accounting for frame time here)
      horse_right_37.frameNStart = frameN;  // exact frame index
      
      horse_right_37.setAutoDraw(true);
    }
    
    
    // *key_resp_demo_3* updates
    if (t >= 0.0 && key_resp_demo_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_demo_3.tStart = t;  // (not accounting for frame time here)
      key_resp_demo_3.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_demo_3.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_demo_3.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_demo_3.clearEvents(); });
    }
    
    if (key_resp_demo_3.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_demo_3.getKeys({keyList: ['left', 'right'], waitRelease: false});
      _key_resp_demo_3_allKeys = _key_resp_demo_3_allKeys.concat(theseKeys);
      if (_key_resp_demo_3_allKeys.length > 0) {
        key_resp_demo_3.keys = _key_resp_demo_3_allKeys[_key_resp_demo_3_allKeys.length - 1].name;  // just the last key pressed
        key_resp_demo_3.rt = _key_resp_demo_3_allKeys[_key_resp_demo_3_allKeys.length - 1].rt;
        key_resp_demo_3.duration = _key_resp_demo_3_allKeys[_key_resp_demo_3_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *shape1_img_demo_7* updates
    if (t >= 0.0 && shape1_img_demo_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_demo_7.tStart = t;  // (not accounting for frame time here)
      shape1_img_demo_7.frameNStart = frameN;  // exact frame index
      
      shape1_img_demo_7.setAutoDraw(true);
    }
    
    
    // *shape2_img_demo_7* updates
    if (t >= 0.0 && shape2_img_demo_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_demo_7.tStart = t;  // (not accounting for frame time here)
      shape2_img_demo_7.frameNStart = frameN;  // exact frame index
      
      shape2_img_demo_7.setAutoDraw(true);
    }
    
    
    // *shape3_img_demo_7* updates
    if (t >= 0.0 && shape3_img_demo_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_demo_7.tStart = t;  // (not accounting for frame time here)
      shape3_img_demo_7.frameNStart = frameN;  // exact frame index
      
      shape3_img_demo_7.setAutoDraw(true);
    }
    
    
    // *shape4_img_demo_7* updates
    if (t >= 0.0 && shape4_img_demo_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_demo_7.tStart = t;  // (not accounting for frame time here)
      shape4_img_demo_7.frameNStart = frameN;  // exact frame index
      
      shape4_img_demo_7.setAutoDraw(true);
    }
    
    
    // *shape5_img_demo_7* updates
    if (t >= 0.0 && shape5_img_demo_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_demo_7.tStart = t;  // (not accounting for frame time here)
      shape5_img_demo_7.frameNStart = frameN;  // exact frame index
      
      shape5_img_demo_7.setAutoDraw(true);
    }
    
    
    // *text_intro_34* updates
    if (t >= 0.0 && text_intro_34.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_34.tStart = t;  // (not accounting for frame time here)
      text_intro_34.frameNStart = frameN;  // exact frame index
      
      text_intro_34.setAutoDraw(true);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    test_intro_3Components.forEach( function(thisComponent) {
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


function test_intro_3RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'test_intro_3' ---
    test_intro_3Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('test_intro_3.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_demo_3.corr, level);
    }
    psychoJS.experiment.addData('key_resp_demo_3.keys', key_resp_demo_3.keys);
    if (typeof key_resp_demo_3.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_demo_3.rt', key_resp_demo_3.rt);
        psychoJS.experiment.addData('key_resp_demo_3.duration', key_resp_demo_3.duration);
        routineTimer.reset();
        }
    
    key_resp_demo_3.stop();
    // Run 'End Routine' code from demo_response_2
    if ((key_resp_demo_3.keys === "left")) {
        x_pos_demo_response = (- 0.6);
    } else {
        x_pos_demo_response = 0.6;
    }
    
    // the Routine "test_intro_3" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var _key_resp_11_allKeys;
var test_intro_4Components;
function test_intro_4RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'test_intro_4' ---
    t = 0;
    test_intro_4Clock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('test_intro_4.started', globalClock.getTime());
    shape1_img_demo_8.setImage('task/stimuli/shapes/star.png');
    shape2_img_demo_8.setImage('task/stimuli/shapes/star.png');
    shape3_img_demo_8.setImage('task/stimuli/shapes/star.png');
    shape4_img_demo_8.setImage('task/stimuli/shapes/star.png');
    shape5_img_demo_8.setImage('task/stimuli/shapes/star.png');
    response_indicator_17.setOpacity(1.0);
    response_indicator_17.setPos([x_pos_demo_response, (- 0.1)]);
    key_resp_11.keys = undefined;
    key_resp_11.rt = undefined;
    _key_resp_11_allKeys = [];
    medal_demo_3.setPos([x_pos_demo_medal, (- 0.3)]);
    // keep track of which components have finished
    test_intro_4Components = [];
    test_intro_4Components.push(horse_left_38);
    test_intro_4Components.push(horse_right_38);
    test_intro_4Components.push(shape1_img_demo_8);
    test_intro_4Components.push(shape2_img_demo_8);
    test_intro_4Components.push(shape3_img_demo_8);
    test_intro_4Components.push(shape4_img_demo_8);
    test_intro_4Components.push(shape5_img_demo_8);
    test_intro_4Components.push(response_indicator_17);
    test_intro_4Components.push(text_intro_35);
    test_intro_4Components.push(key_resp_11);
    test_intro_4Components.push(text_intro_36);
    test_intro_4Components.push(medal_demo_3);
    
    test_intro_4Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function test_intro_4RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'test_intro_4' ---
    // get current time
    t = test_intro_4Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *horse_left_38* updates
    if (t >= 0.0 && horse_left_38.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_38.tStart = t;  // (not accounting for frame time here)
      horse_left_38.frameNStart = frameN;  // exact frame index
      
      horse_left_38.setAutoDraw(true);
    }
    
    
    // *horse_right_38* updates
    if (t >= 0.0 && horse_right_38.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_38.tStart = t;  // (not accounting for frame time here)
      horse_right_38.frameNStart = frameN;  // exact frame index
      
      horse_right_38.setAutoDraw(true);
    }
    
    
    // *shape1_img_demo_8* updates
    if (t >= 0.0 && shape1_img_demo_8.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_demo_8.tStart = t;  // (not accounting for frame time here)
      shape1_img_demo_8.frameNStart = frameN;  // exact frame index
      
      shape1_img_demo_8.setAutoDraw(true);
    }
    
    
    // *shape2_img_demo_8* updates
    if (t >= 0.0 && shape2_img_demo_8.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_demo_8.tStart = t;  // (not accounting for frame time here)
      shape2_img_demo_8.frameNStart = frameN;  // exact frame index
      
      shape2_img_demo_8.setAutoDraw(true);
    }
    
    
    // *shape3_img_demo_8* updates
    if (t >= 0.0 && shape3_img_demo_8.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_demo_8.tStart = t;  // (not accounting for frame time here)
      shape3_img_demo_8.frameNStart = frameN;  // exact frame index
      
      shape3_img_demo_8.setAutoDraw(true);
    }
    
    
    // *shape4_img_demo_8* updates
    if (t >= 0.0 && shape4_img_demo_8.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_demo_8.tStart = t;  // (not accounting for frame time here)
      shape4_img_demo_8.frameNStart = frameN;  // exact frame index
      
      shape4_img_demo_8.setAutoDraw(true);
    }
    
    
    // *shape5_img_demo_8* updates
    if (t >= 0.0 && shape5_img_demo_8.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_demo_8.tStart = t;  // (not accounting for frame time here)
      shape5_img_demo_8.frameNStart = frameN;  // exact frame index
      
      shape5_img_demo_8.setAutoDraw(true);
    }
    
    
    // *response_indicator_17* updates
    if (t >= 0.0 && response_indicator_17.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      response_indicator_17.tStart = t;  // (not accounting for frame time here)
      response_indicator_17.frameNStart = frameN;  // exact frame index
      
      response_indicator_17.setAutoDraw(true);
    }
    
    
    // *text_intro_35* updates
    if (t >= 0.0 && text_intro_35.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_35.tStart = t;  // (not accounting for frame time here)
      text_intro_35.frameNStart = frameN;  // exact frame index
      
      text_intro_35.setAutoDraw(true);
    }
    
    
    // *key_resp_11* updates
    if (t >= 0.0 && key_resp_11.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_11.tStart = t;  // (not accounting for frame time here)
      key_resp_11.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_11.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_11.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_11.clearEvents(); });
    }
    
    if (key_resp_11.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_11.getKeys({keyList: ['space'], waitRelease: false});
      _key_resp_11_allKeys = _key_resp_11_allKeys.concat(theseKeys);
      if (_key_resp_11_allKeys.length > 0) {
        key_resp_11.keys = _key_resp_11_allKeys[_key_resp_11_allKeys.length - 1].name;  // just the last key pressed
        key_resp_11.rt = _key_resp_11_allKeys[_key_resp_11_allKeys.length - 1].rt;
        key_resp_11.duration = _key_resp_11_allKeys[_key_resp_11_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *text_intro_36* updates
    if (t >= 0.0 && text_intro_36.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_36.tStart = t;  // (not accounting for frame time here)
      text_intro_36.frameNStart = frameN;  // exact frame index
      
      text_intro_36.setAutoDraw(true);
    }
    
    
    // *medal_demo_3* updates
    if (t >= 0.0 && medal_demo_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      medal_demo_3.tStart = t;  // (not accounting for frame time here)
      medal_demo_3.frameNStart = frameN;  // exact frame index
      
      medal_demo_3.setAutoDraw(true);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    test_intro_4Components.forEach( function(thisComponent) {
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


function test_intro_4RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'test_intro_4' ---
    test_intro_4Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('test_intro_4.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_11.corr, level);
    }
    psychoJS.experiment.addData('key_resp_11.keys', key_resp_11.keys);
    if (typeof key_resp_11.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_11.rt', key_resp_11.rt);
        psychoJS.experiment.addData('key_resp_11.duration', key_resp_11.duration);
        routineTimer.reset();
        }
    
    key_resp_11.stop();
    // the Routine "test_intro_4" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var demo_trialComponents;
function demo_trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'demo_trial' ---
    t = 0;
    demo_trialClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('demo_trial.started', globalClock.getTime());
    shape1_img_test_6.setImage((("task/stimuli/shapes/" + shape_dict[shape1]) + ".png"));
    shape2_img_test_6.setImage((("task/stimuli/shapes/" + shape_dict[shape2]) + ".png"));
    shape3_img_test_6.setImage((("task/stimuli/shapes/" + shape_dict[shape3]) + ".png"));
    shape4_img_test_6.setImage((("task/stimuli/shapes/" + shape_dict[shape4]) + ".png"));
    shape5_img_test_6.setImage((("task/stimuli/shapes/" + shape_dict[shape5]) + ".png"));
    NumTrialRemaining_test_6.setText((((("You are on " + (demo_trials.thisN + 1).toString()) + " of ") + demo_trials.trialList.length.toString()) + " demo trials"));
    // Run 'Begin Routine' code from code_9
    psychoJS.experiment.addData("trial_index", trial_ind);
    psychoJS.experiment.addData("trial_count", (demo_trials.thisN + 1));
    psychoJS.experiment.addData("type", "demo");
    
    // keep track of which components have finished
    demo_trialComponents = [];
    demo_trialComponents.push(shape1_img_test_6);
    demo_trialComponents.push(shape2_img_test_6);
    demo_trialComponents.push(shape3_img_test_6);
    demo_trialComponents.push(shape4_img_test_6);
    demo_trialComponents.push(shape5_img_test_6);
    demo_trialComponents.push(NumTrialRemaining_test_6);
    demo_trialComponents.push(horse_left_32);
    demo_trialComponents.push(horse_right_32);
    
    demo_trialComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function demo_trialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'demo_trial' ---
    // get current time
    t = demo_trialClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *shape1_img_test_6* updates
    if (t >= 0.0 && shape1_img_test_6.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_test_6.tStart = t;  // (not accounting for frame time here)
      shape1_img_test_6.frameNStart = frameN;  // exact frame index
      
      shape1_img_test_6.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape1_img_test_6.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape1_img_test_6.setAutoDraw(false);
    }
    
    
    // *shape2_img_test_6* updates
    if (t >= 0.0 && shape2_img_test_6.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_test_6.tStart = t;  // (not accounting for frame time here)
      shape2_img_test_6.frameNStart = frameN;  // exact frame index
      
      shape2_img_test_6.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape2_img_test_6.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape2_img_test_6.setAutoDraw(false);
    }
    
    
    // *shape3_img_test_6* updates
    if (t >= 0.0 && shape3_img_test_6.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_test_6.tStart = t;  // (not accounting for frame time here)
      shape3_img_test_6.frameNStart = frameN;  // exact frame index
      
      shape3_img_test_6.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape3_img_test_6.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape3_img_test_6.setAutoDraw(false);
    }
    
    
    // *shape4_img_test_6* updates
    if (t >= 0.0 && shape4_img_test_6.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_test_6.tStart = t;  // (not accounting for frame time here)
      shape4_img_test_6.frameNStart = frameN;  // exact frame index
      
      shape4_img_test_6.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape4_img_test_6.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape4_img_test_6.setAutoDraw(false);
    }
    
    
    // *shape5_img_test_6* updates
    if (t >= 0.0 && shape5_img_test_6.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_test_6.tStart = t;  // (not accounting for frame time here)
      shape5_img_test_6.frameNStart = frameN;  // exact frame index
      
      shape5_img_test_6.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape5_img_test_6.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape5_img_test_6.setAutoDraw(false);
    }
    
    
    // *NumTrialRemaining_test_6* updates
    if (t >= 0.0 && NumTrialRemaining_test_6.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NumTrialRemaining_test_6.tStart = t;  // (not accounting for frame time here)
      NumTrialRemaining_test_6.frameNStart = frameN;  // exact frame index
      
      NumTrialRemaining_test_6.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (NumTrialRemaining_test_6.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      NumTrialRemaining_test_6.setAutoDraw(false);
    }
    
    
    // *horse_left_32* updates
    if (t >= 0.0 && horse_left_32.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_32.tStart = t;  // (not accounting for frame time here)
      horse_left_32.frameNStart = frameN;  // exact frame index
      
      horse_left_32.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (horse_left_32.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      horse_left_32.setAutoDraw(false);
    }
    
    
    // *horse_right_32* updates
    if (t >= 0.0 && horse_right_32.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_32.tStart = t;  // (not accounting for frame time here)
      horse_right_32.frameNStart = frameN;  // exact frame index
      
      horse_right_32.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (horse_right_32.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      horse_right_32.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    demo_trialComponents.forEach( function(thisComponent) {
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


function demo_trialRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'demo_trial' ---
    demo_trialComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('demo_trial.stopped', globalClock.getTime());
    // the Routine "demo_trial" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var _key_resp_test_3_allKeys;
var demo_trial_maskComponents;
function demo_trial_maskRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'demo_trial_mask' ---
    t = 0;
    demo_trial_maskClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    routineTimer.add(0.500000);
    // update component parameters for each repeat
    psychoJS.experiment.addData('demo_trial_mask.started', globalClock.getTime());
    key_resp_test_3.keys = undefined;
    key_resp_test_3.rt = undefined;
    _key_resp_test_3_allKeys = [];
    NumTrialRemaining_test_7.setText((((("You are on " + (demo_trials.thisN + 1).toString()) + " of ") + demo_trials.trialList.length.toString()) + " demo trials"));
    // Run 'Begin Routine' code from placement_5
    if ((location_dict[distr] === "left")) {
        x_pos_medal_demo = (- 0.6);
    } else {
        x_pos_medal_demo = 0.6;
    }
    
    // keep track of which components have finished
    demo_trial_maskComponents = [];
    demo_trial_maskComponents.push(text_intro_45);
    demo_trial_maskComponents.push(key_resp_test_3);
    demo_trial_maskComponents.push(shape1_img_test_7);
    demo_trial_maskComponents.push(shape2_img_test_7);
    demo_trial_maskComponents.push(shape3_img_test_7);
    demo_trial_maskComponents.push(shape4_img_test_7);
    demo_trial_maskComponents.push(shape5_img_test_7);
    demo_trial_maskComponents.push(NumTrialRemaining_test_7);
    demo_trial_maskComponents.push(horse_left_33);
    demo_trial_maskComponents.push(horse_right_33);
    
    demo_trial_maskComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function demo_trial_maskRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'demo_trial_mask' ---
    // get current time
    t = demo_trial_maskClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_intro_45* updates
    if (t >= 0.0 && text_intro_45.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_45.tStart = t;  // (not accounting for frame time here)
      text_intro_45.frameNStart = frameN;  // exact frame index
      
      text_intro_45.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (text_intro_45.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      text_intro_45.setAutoDraw(false);
    }
    
    
    // *key_resp_test_3* updates
    if (t >= 0.0 && key_resp_test_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_test_3.tStart = t;  // (not accounting for frame time here)
      key_resp_test_3.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_test_3.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_test_3.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_test_3.clearEvents(); });
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (key_resp_test_3.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      key_resp_test_3.status = PsychoJS.Status.FINISHED;
        }
      
    if (key_resp_test_3.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_test_3.getKeys({keyList: ['left', 'right'], waitRelease: false});
      _key_resp_test_3_allKeys = _key_resp_test_3_allKeys.concat(theseKeys);
      if (_key_resp_test_3_allKeys.length > 0) {
        key_resp_test_3.keys = _key_resp_test_3_allKeys[_key_resp_test_3_allKeys.length - 1].name;  // just the last key pressed
        key_resp_test_3.rt = _key_resp_test_3_allKeys[_key_resp_test_3_allKeys.length - 1].rt;
        key_resp_test_3.duration = _key_resp_test_3_allKeys[_key_resp_test_3_allKeys.length - 1].duration;
        // was this correct?
        if (key_resp_test_3.keys == location_dict[distr]) {
            key_resp_test_3.corr = 1;
        } else {
            key_resp_test_3.corr = 0;
        }
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *shape1_img_test_7* updates
    if (t >= 0.0 && shape1_img_test_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_test_7.tStart = t;  // (not accounting for frame time here)
      shape1_img_test_7.frameNStart = frameN;  // exact frame index
      
      shape1_img_test_7.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape1_img_test_7.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape1_img_test_7.setAutoDraw(false);
    }
    
    
    // *shape2_img_test_7* updates
    if (t >= 0.0 && shape2_img_test_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_test_7.tStart = t;  // (not accounting for frame time here)
      shape2_img_test_7.frameNStart = frameN;  // exact frame index
      
      shape2_img_test_7.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape2_img_test_7.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape2_img_test_7.setAutoDraw(false);
    }
    
    
    // *shape3_img_test_7* updates
    if (t >= 0.0 && shape3_img_test_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_test_7.tStart = t;  // (not accounting for frame time here)
      shape3_img_test_7.frameNStart = frameN;  // exact frame index
      
      shape3_img_test_7.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape3_img_test_7.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape3_img_test_7.setAutoDraw(false);
    }
    
    
    // *shape4_img_test_7* updates
    if (t >= 0.0 && shape4_img_test_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_test_7.tStart = t;  // (not accounting for frame time here)
      shape4_img_test_7.frameNStart = frameN;  // exact frame index
      
      shape4_img_test_7.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape4_img_test_7.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape4_img_test_7.setAutoDraw(false);
    }
    
    
    // *shape5_img_test_7* updates
    if (t >= 0.0 && shape5_img_test_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_test_7.tStart = t;  // (not accounting for frame time here)
      shape5_img_test_7.frameNStart = frameN;  // exact frame index
      
      shape5_img_test_7.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape5_img_test_7.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape5_img_test_7.setAutoDraw(false);
    }
    
    
    // *NumTrialRemaining_test_7* updates
    if (t >= 0.0 && NumTrialRemaining_test_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NumTrialRemaining_test_7.tStart = t;  // (not accounting for frame time here)
      NumTrialRemaining_test_7.frameNStart = frameN;  // exact frame index
      
      NumTrialRemaining_test_7.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (NumTrialRemaining_test_7.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      NumTrialRemaining_test_7.setAutoDraw(false);
    }
    
    
    // *horse_left_33* updates
    if (t >= 0.0 && horse_left_33.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_33.tStart = t;  // (not accounting for frame time here)
      horse_left_33.frameNStart = frameN;  // exact frame index
      
      horse_left_33.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (horse_left_33.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      horse_left_33.setAutoDraw(false);
    }
    
    
    // *horse_right_33* updates
    if (t >= 0.0 && horse_right_33.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_33.tStart = t;  // (not accounting for frame time here)
      horse_right_33.frameNStart = frameN;  // exact frame index
      
      horse_right_33.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (horse_right_33.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      horse_right_33.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    demo_trial_maskComponents.forEach( function(thisComponent) {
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


function demo_trial_maskRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'demo_trial_mask' ---
    demo_trial_maskComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('demo_trial_mask.stopped', globalClock.getTime());
    // was no response the correct answer?!
    if (key_resp_test_3.keys === undefined) {
      if (['None','none',undefined].includes(location_dict[distr])) {
         key_resp_test_3.corr = 1;  // correct non-response
      } else {
         key_resp_test_3.corr = 0;  // failed to respond (incorrectly)
      }
    }
    // store data for current loop
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_test_3.corr, level);
    }
    psychoJS.experiment.addData('key_resp_test_3.keys', key_resp_test_3.keys);
    psychoJS.experiment.addData('key_resp_test_3.corr', key_resp_test_3.corr);
    if (typeof key_resp_test_3.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_test_3.rt', key_resp_test_3.rt);
        psychoJS.experiment.addData('key_resp_test_3.duration', key_resp_test_3.duration);
        routineTimer.reset();
        }
    
    key_resp_test_3.stop();
    // Run 'End Routine' code from placement_5
    if ((key_resp_test_3.keys === "left")) {
        x_pos_response_demo = (- 0.6);
    } else {
        x_pos_response_demo = 0.6;
    }
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var demo_trial_responseComponents;
function demo_trial_responseRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'demo_trial_response' ---
    t = 0;
    demo_trial_responseClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    routineTimer.add(0.100000);
    // update component parameters for each repeat
    psychoJS.experiment.addData('demo_trial_response.started', globalClock.getTime());
    response_indicator_15.setOpacity(opac);
    response_indicator_15.setPos([x_pos_response_demo, (- 0.1)]);
    NumTrialRemaining_test_8.setText((((("You are on " + (demo_trials.thisN + 1).toString()) + " of ") + demo_trials.trialList.length.toString()) + " demo trials"));
    // keep track of which components have finished
    demo_trial_responseComponents = [];
    demo_trial_responseComponents.push(text_intro_46);
    demo_trial_responseComponents.push(shape1_img_test_8);
    demo_trial_responseComponents.push(shape2_img_test_8);
    demo_trial_responseComponents.push(shape3_img_test_8);
    demo_trial_responseComponents.push(shape4_img_test_8);
    demo_trial_responseComponents.push(shape5_img_test_8);
    demo_trial_responseComponents.push(horse_left_34);
    demo_trial_responseComponents.push(horse_right_34);
    demo_trial_responseComponents.push(response_indicator_15);
    demo_trial_responseComponents.push(NumTrialRemaining_test_8);
    
    demo_trial_responseComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function demo_trial_responseRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'demo_trial_response' ---
    // get current time
    t = demo_trial_responseClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_intro_46* updates
    if (t >= 0.0 && text_intro_46.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_46.tStart = t;  // (not accounting for frame time here)
      text_intro_46.frameNStart = frameN;  // exact frame index
      
      text_intro_46.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (text_intro_46.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      text_intro_46.setAutoDraw(false);
    }
    
    
    // *shape1_img_test_8* updates
    if (t >= 0.0 && shape1_img_test_8.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_test_8.tStart = t;  // (not accounting for frame time here)
      shape1_img_test_8.frameNStart = frameN;  // exact frame index
      
      shape1_img_test_8.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape1_img_test_8.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape1_img_test_8.setAutoDraw(false);
    }
    
    
    // *shape2_img_test_8* updates
    if (t >= 0.0 && shape2_img_test_8.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_test_8.tStart = t;  // (not accounting for frame time here)
      shape2_img_test_8.frameNStart = frameN;  // exact frame index
      
      shape2_img_test_8.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape2_img_test_8.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape2_img_test_8.setAutoDraw(false);
    }
    
    
    // *shape3_img_test_8* updates
    if (t >= 0.0 && shape3_img_test_8.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_test_8.tStart = t;  // (not accounting for frame time here)
      shape3_img_test_8.frameNStart = frameN;  // exact frame index
      
      shape3_img_test_8.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape3_img_test_8.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape3_img_test_8.setAutoDraw(false);
    }
    
    
    // *shape4_img_test_8* updates
    if (t >= 0.0 && shape4_img_test_8.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_test_8.tStart = t;  // (not accounting for frame time here)
      shape4_img_test_8.frameNStart = frameN;  // exact frame index
      
      shape4_img_test_8.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape4_img_test_8.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape4_img_test_8.setAutoDraw(false);
    }
    
    
    // *shape5_img_test_8* updates
    if (t >= 0.0 && shape5_img_test_8.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_test_8.tStart = t;  // (not accounting for frame time here)
      shape5_img_test_8.frameNStart = frameN;  // exact frame index
      
      shape5_img_test_8.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape5_img_test_8.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape5_img_test_8.setAutoDraw(false);
    }
    
    
    // *horse_left_34* updates
    if (t >= 0.0 && horse_left_34.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_34.tStart = t;  // (not accounting for frame time here)
      horse_left_34.frameNStart = frameN;  // exact frame index
      
      horse_left_34.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (horse_left_34.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      horse_left_34.setAutoDraw(false);
    }
    
    
    // *horse_right_34* updates
    if (t >= 0.0 && horse_right_34.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_34.tStart = t;  // (not accounting for frame time here)
      horse_right_34.frameNStart = frameN;  // exact frame index
      
      horse_right_34.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (horse_right_34.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      horse_right_34.setAutoDraw(false);
    }
    
    
    // *response_indicator_15* updates
    if (t >= 0.0 && response_indicator_15.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      response_indicator_15.tStart = t;  // (not accounting for frame time here)
      response_indicator_15.frameNStart = frameN;  // exact frame index
      
      response_indicator_15.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (response_indicator_15.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      response_indicator_15.setAutoDraw(false);
    }
    
    
    // *NumTrialRemaining_test_8* updates
    if (t >= 0.0 && NumTrialRemaining_test_8.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NumTrialRemaining_test_8.tStart = t;  // (not accounting for frame time here)
      NumTrialRemaining_test_8.frameNStart = frameN;  // exact frame index
      
      NumTrialRemaining_test_8.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (NumTrialRemaining_test_8.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      NumTrialRemaining_test_8.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    demo_trial_responseComponents.forEach( function(thisComponent) {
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


function demo_trial_responseRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'demo_trial_response' ---
    demo_trial_responseComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('demo_trial_response.stopped', globalClock.getTime());
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var _key_resp_10_allKeys;
var demo_feedbackComponents;
function demo_feedbackRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'demo_feedback' ---
    t = 0;
    demo_feedbackClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('demo_feedback.started', globalClock.getTime());
    // Run 'Begin Routine' code from code_test_feedback_3
    if (key_resp_test_3.keys) {
        if (key_resp_test_3.corr) {
            msg = "Correct";
            opac = 1;
        } else {
            msg = "Incorrect";
            opac = 1;
        }
    } else {
        msg = "Elapsed";
        opac = 0;
    }
    
    text_feedback_test_3.setText(msg);
    NumTrialRemaining_testfeedback_4.setText((((("You are on " + (demo_trials.thisN + 1).toString()) + " of ") + demo_trials.trialList.length.toString()) + " demo trials"));
    medal_5.setOpacity(opac);
    medal_5.setPos([x_pos_medal_demo, (- 0.3)]);
    response_indicator_16.setOpacity(opac);
    response_indicator_16.setPos([x_pos_response_demo, (- 0.1)]);
    key_resp_10.keys = undefined;
    key_resp_10.rt = undefined;
    _key_resp_10_allKeys = [];
    // keep track of which components have finished
    demo_feedbackComponents = [];
    demo_feedbackComponents.push(text_intro_47);
    demo_feedbackComponents.push(text_feedback_test_3);
    demo_feedbackComponents.push(NumTrialRemaining_testfeedback_4);
    demo_feedbackComponents.push(medal_5);
    demo_feedbackComponents.push(response_indicator_16);
    demo_feedbackComponents.push(horse_left_35);
    demo_feedbackComponents.push(horse_right_35);
    demo_feedbackComponents.push(key_resp_10);
    
    demo_feedbackComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function demo_feedbackRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'demo_feedback' ---
    // get current time
    t = demo_feedbackClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_intro_47* updates
    if (t >= 0.0 && text_intro_47.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_47.tStart = t;  // (not accounting for frame time here)
      text_intro_47.frameNStart = frameN;  // exact frame index
      
      text_intro_47.setAutoDraw(true);
    }
    
    
    // *text_feedback_test_3* updates
    if (t >= 0.0 && text_feedback_test_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_feedback_test_3.tStart = t;  // (not accounting for frame time here)
      text_feedback_test_3.frameNStart = frameN;  // exact frame index
      
      text_feedback_test_3.setAutoDraw(true);
    }
    
    
    // *NumTrialRemaining_testfeedback_4* updates
    if (t >= 0.0 && NumTrialRemaining_testfeedback_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NumTrialRemaining_testfeedback_4.tStart = t;  // (not accounting for frame time here)
      NumTrialRemaining_testfeedback_4.frameNStart = frameN;  // exact frame index
      
      NumTrialRemaining_testfeedback_4.setAutoDraw(true);
    }
    
    
    // *medal_5* updates
    if (t >= 0.0 && medal_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      medal_5.tStart = t;  // (not accounting for frame time here)
      medal_5.frameNStart = frameN;  // exact frame index
      
      medal_5.setAutoDraw(true);
    }
    
    
    // *response_indicator_16* updates
    if (t >= 0.0 && response_indicator_16.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      response_indicator_16.tStart = t;  // (not accounting for frame time here)
      response_indicator_16.frameNStart = frameN;  // exact frame index
      
      response_indicator_16.setAutoDraw(true);
    }
    
    
    // *horse_left_35* updates
    if (t >= 0.0 && horse_left_35.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_35.tStart = t;  // (not accounting for frame time here)
      horse_left_35.frameNStart = frameN;  // exact frame index
      
      horse_left_35.setAutoDraw(true);
    }
    
    
    // *horse_right_35* updates
    if (t >= 0.0 && horse_right_35.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_35.tStart = t;  // (not accounting for frame time here)
      horse_right_35.frameNStart = frameN;  // exact frame index
      
      horse_right_35.setAutoDraw(true);
    }
    
    
    // *key_resp_10* updates
    if (t >= 0.0 && key_resp_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_10.tStart = t;  // (not accounting for frame time here)
      key_resp_10.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_10.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_10.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_10.clearEvents(); });
    }
    
    if (key_resp_10.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_10.getKeys({keyList: ['space'], waitRelease: false});
      _key_resp_10_allKeys = _key_resp_10_allKeys.concat(theseKeys);
      if (_key_resp_10_allKeys.length > 0) {
        key_resp_10.keys = _key_resp_10_allKeys[_key_resp_10_allKeys.length - 1].name;  // just the last key pressed
        key_resp_10.rt = _key_resp_10_allKeys[_key_resp_10_allKeys.length - 1].rt;
        key_resp_10.duration = _key_resp_10_allKeys[_key_resp_10_allKeys.length - 1].duration;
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
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    demo_feedbackComponents.forEach( function(thisComponent) {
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


function demo_feedbackRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'demo_feedback' ---
    demo_feedbackComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('demo_feedback.stopped', globalClock.getTime());
    // Run 'End Routine' code from code_test_feedback_3
    opac = 0;
    
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_10.corr, level);
    }
    psychoJS.experiment.addData('key_resp_10.keys', key_resp_10.keys);
    if (typeof key_resp_10.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_10.rt', key_resp_10.rt);
        psychoJS.experiment.addData('key_resp_10.duration', key_resp_10.duration);
        routineTimer.reset();
        }
    
    key_resp_10.stop();
    // the Routine "demo_feedback" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var _key_resp_intro_11_allKeys;
var bonus_explainComponents;
function bonus_explainRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'bonus_explain' ---
    t = 0;
    bonus_explainClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('bonus_explain.started', globalClock.getTime());
    key_resp_intro_11.keys = undefined;
    key_resp_intro_11.rt = undefined;
    _key_resp_intro_11_allKeys = [];
    // keep track of which components have finished
    bonus_explainComponents = [];
    bonus_explainComponents.push(text_intro_20);
    bonus_explainComponents.push(key_resp_intro_11);
    
    bonus_explainComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function bonus_explainRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'bonus_explain' ---
    // get current time
    t = bonus_explainClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_intro_20* updates
    if (t >= 0.0 && text_intro_20.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_20.tStart = t;  // (not accounting for frame time here)
      text_intro_20.frameNStart = frameN;  // exact frame index
      
      text_intro_20.setAutoDraw(true);
    }
    
    
    // *key_resp_intro_11* updates
    if (t >= 0.0 && key_resp_intro_11.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_intro_11.tStart = t;  // (not accounting for frame time here)
      key_resp_intro_11.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_intro_11.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_intro_11.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_intro_11.clearEvents(); });
    }
    
    if (key_resp_intro_11.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_intro_11.getKeys({keyList: ['space'], waitRelease: false});
      _key_resp_intro_11_allKeys = _key_resp_intro_11_allKeys.concat(theseKeys);
      if (_key_resp_intro_11_allKeys.length > 0) {
        key_resp_intro_11.keys = _key_resp_intro_11_allKeys[_key_resp_intro_11_allKeys.length - 1].name;  // just the last key pressed
        key_resp_intro_11.rt = _key_resp_intro_11_allKeys[_key_resp_intro_11_allKeys.length - 1].rt;
        key_resp_intro_11.duration = _key_resp_intro_11_allKeys[_key_resp_intro_11_allKeys.length - 1].duration;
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
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    bonus_explainComponents.forEach( function(thisComponent) {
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


function bonus_explainRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'bonus_explain' ---
    bonus_explainComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('bonus_explain.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_intro_11.corr, level);
    }
    psychoJS.experiment.addData('key_resp_intro_11.keys', key_resp_intro_11.keys);
    if (typeof key_resp_intro_11.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_intro_11.rt', key_resp_intro_11.rt);
        psychoJS.experiment.addData('key_resp_intro_11.duration', key_resp_intro_11.duration);
        routineTimer.reset();
        }
    
    key_resp_intro_11.stop();
    // the Routine "bonus_explain" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var _key_resp_intro_22_allKeys;
var testing_trial_startComponents;
function testing_trial_startRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'testing_trial_start' ---
    t = 0;
    testing_trial_startClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('testing_trial_start.started', globalClock.getTime());
    key_resp_intro_22.keys = undefined;
    key_resp_intro_22.rt = undefined;
    _key_resp_intro_22_allKeys = [];
    // keep track of which components have finished
    testing_trial_startComponents = [];
    testing_trial_startComponents.push(text_intro_37);
    testing_trial_startComponents.push(key_resp_intro_22);
    
    testing_trial_startComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function testing_trial_startRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'testing_trial_start' ---
    // get current time
    t = testing_trial_startClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_intro_37* updates
    if (t >= 0.0 && text_intro_37.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_intro_37.tStart = t;  // (not accounting for frame time here)
      text_intro_37.frameNStart = frameN;  // exact frame index
      
      text_intro_37.setAutoDraw(true);
    }
    
    
    // *key_resp_intro_22* updates
    if (t >= 0.0 && key_resp_intro_22.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_intro_22.tStart = t;  // (not accounting for frame time here)
      key_resp_intro_22.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_intro_22.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_intro_22.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_intro_22.clearEvents(); });
    }
    
    if (key_resp_intro_22.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_intro_22.getKeys({keyList: ['space'], waitRelease: false});
      _key_resp_intro_22_allKeys = _key_resp_intro_22_allKeys.concat(theseKeys);
      if (_key_resp_intro_22_allKeys.length > 0) {
        key_resp_intro_22.keys = _key_resp_intro_22_allKeys[_key_resp_intro_22_allKeys.length - 1].name;  // just the last key pressed
        key_resp_intro_22.rt = _key_resp_intro_22_allKeys[_key_resp_intro_22_allKeys.length - 1].rt;
        key_resp_intro_22.duration = _key_resp_intro_22_allKeys[_key_resp_intro_22_allKeys.length - 1].duration;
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
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    testing_trial_startComponents.forEach( function(thisComponent) {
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


function testing_trial_startRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'testing_trial_start' ---
    testing_trial_startComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('testing_trial_start.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_intro_22.corr, level);
    }
    psychoJS.experiment.addData('key_resp_intro_22.keys', key_resp_intro_22.keys);
    if (typeof key_resp_intro_22.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_intro_22.rt', key_resp_intro_22.rt);
        psychoJS.experiment.addData('key_resp_intro_22.duration', key_resp_intro_22.duration);
        routineTimer.reset();
        }
    
    key_resp_intro_22.stop();
    // the Routine "testing_trial_start" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var pre_testing_trialComponents;
function pre_testing_trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'pre_testing_trial' ---
    t = 0;
    pre_testing_trialClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('pre_testing_trial.started', globalClock.getTime());
    shape1_img_test_9.setImage((("task/stimuli/shapes/" + shape_dict[shape1]) + ".png"));
    shape2_img_test_9.setImage((("task/stimuli/shapes/" + shape_dict[shape2]) + ".png"));
    shape3_img_test_9.setImage((("task/stimuli/shapes/" + shape_dict[shape3]) + ".png"));
    shape4_img_test_9.setImage((("task/stimuli/shapes/" + shape_dict[shape4]) + ".png"));
    shape5_img_test_9.setImage((("task/stimuli/shapes/" + shape_dict[shape5]) + ".png"));
    NumTrialRemaining_test_9.setText((((("You are on " + num_completed.toString()) + " of ") + num_total.toString()) + " testing trials"));
    // Run 'Begin Routine' code from code_8
    psychoJS.experiment.addData("trial_index", trial_ind);
    psychoJS.experiment.addData("type", "100_trials");
    psychoJS.experiment.addData("num_completed", num_completed);
    psychoJS.experiment.addData("counter", counter);
    
    bar_progress_9.setSize([(length_bar * (counter / num_total)), 0.05]);
    text_6.setText(("$" + util.round(reward, 3).toString()));
    // keep track of which components have finished
    pre_testing_trialComponents = [];
    pre_testing_trialComponents.push(shape1_img_test_9);
    pre_testing_trialComponents.push(shape2_img_test_9);
    pre_testing_trialComponents.push(shape3_img_test_9);
    pre_testing_trialComponents.push(shape4_img_test_9);
    pre_testing_trialComponents.push(shape5_img_test_9);
    pre_testing_trialComponents.push(NumTrialRemaining_test_9);
    pre_testing_trialComponents.push(horse_left_17);
    pre_testing_trialComponents.push(horse_right_17);
    pre_testing_trialComponents.push(bar_9);
    pre_testing_trialComponents.push(bar_progress_9);
    pre_testing_trialComponents.push(text_6);
    pre_testing_trialComponents.push(text_34);
    
    pre_testing_trialComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function pre_testing_trialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'pre_testing_trial' ---
    // get current time
    t = pre_testing_trialClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *shape1_img_test_9* updates
    if (t >= 0.0 && shape1_img_test_9.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_test_9.tStart = t;  // (not accounting for frame time here)
      shape1_img_test_9.frameNStart = frameN;  // exact frame index
      
      shape1_img_test_9.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape1_img_test_9.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape1_img_test_9.setAutoDraw(false);
    }
    
    
    // *shape2_img_test_9* updates
    if (t >= 0.0 && shape2_img_test_9.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_test_9.tStart = t;  // (not accounting for frame time here)
      shape2_img_test_9.frameNStart = frameN;  // exact frame index
      
      shape2_img_test_9.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape2_img_test_9.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape2_img_test_9.setAutoDraw(false);
    }
    
    
    // *shape3_img_test_9* updates
    if (t >= 0.0 && shape3_img_test_9.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_test_9.tStart = t;  // (not accounting for frame time here)
      shape3_img_test_9.frameNStart = frameN;  // exact frame index
      
      shape3_img_test_9.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape3_img_test_9.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape3_img_test_9.setAutoDraw(false);
    }
    
    
    // *shape4_img_test_9* updates
    if (t >= 0.0 && shape4_img_test_9.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_test_9.tStart = t;  // (not accounting for frame time here)
      shape4_img_test_9.frameNStart = frameN;  // exact frame index
      
      shape4_img_test_9.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape4_img_test_9.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape4_img_test_9.setAutoDraw(false);
    }
    
    
    // *shape5_img_test_9* updates
    if (t >= 0.0 && shape5_img_test_9.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_test_9.tStart = t;  // (not accounting for frame time here)
      shape5_img_test_9.frameNStart = frameN;  // exact frame index
      
      shape5_img_test_9.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape5_img_test_9.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape5_img_test_9.setAutoDraw(false);
    }
    
    
    // *NumTrialRemaining_test_9* updates
    if (t >= 0.0 && NumTrialRemaining_test_9.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NumTrialRemaining_test_9.tStart = t;  // (not accounting for frame time here)
      NumTrialRemaining_test_9.frameNStart = frameN;  // exact frame index
      
      NumTrialRemaining_test_9.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (NumTrialRemaining_test_9.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      NumTrialRemaining_test_9.setAutoDraw(false);
    }
    
    
    // *horse_left_17* updates
    if (t >= 0.0 && horse_left_17.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_17.tStart = t;  // (not accounting for frame time here)
      horse_left_17.frameNStart = frameN;  // exact frame index
      
      horse_left_17.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (horse_left_17.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      horse_left_17.setAutoDraw(false);
    }
    
    
    // *horse_right_17* updates
    if (t >= 0.0 && horse_right_17.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_17.tStart = t;  // (not accounting for frame time here)
      horse_right_17.frameNStart = frameN;  // exact frame index
      
      horse_right_17.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (horse_right_17.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      horse_right_17.setAutoDraw(false);
    }
    
    
    // *bar_9* updates
    if (t >= 0.0 && bar_9.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      bar_9.tStart = t;  // (not accounting for frame time here)
      bar_9.frameNStart = frameN;  // exact frame index
      
      bar_9.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (bar_9.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      bar_9.setAutoDraw(false);
    }
    
    
    // *bar_progress_9* updates
    if (t >= 0.0 && bar_progress_9.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      bar_progress_9.tStart = t;  // (not accounting for frame time here)
      bar_progress_9.frameNStart = frameN;  // exact frame index
      
      bar_progress_9.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (bar_progress_9.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      bar_progress_9.setAutoDraw(false);
    }
    
    
    // *text_6* updates
    if (t >= 0.0 && text_6.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_6.tStart = t;  // (not accounting for frame time here)
      text_6.frameNStart = frameN;  // exact frame index
      
      text_6.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (text_6.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      text_6.setAutoDraw(false);
    }
    
    
    // *text_34* updates
    if (t >= 0.0 && text_34.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_34.tStart = t;  // (not accounting for frame time here)
      text_34.frameNStart = frameN;  // exact frame index
      
      text_34.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (text_34.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      text_34.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    pre_testing_trialComponents.forEach( function(thisComponent) {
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


function pre_testing_trialRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'pre_testing_trial' ---
    pre_testing_trialComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('pre_testing_trial.stopped', globalClock.getTime());
    // the Routine "pre_testing_trial" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var _key_resp_test_4_allKeys;
var pre_testing_trial_maskComponents;
function pre_testing_trial_maskRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'pre_testing_trial_mask' ---
    t = 0;
    pre_testing_trial_maskClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    routineTimer.add(0.500000);
    // update component parameters for each repeat
    psychoJS.experiment.addData('pre_testing_trial_mask.started', globalClock.getTime());
    key_resp_test_4.keys = undefined;
    key_resp_test_4.rt = undefined;
    _key_resp_test_4_allKeys = [];
    NumTrialRemaining_test_10.setText((((("You are on " + num_completed.toString()) + " of ") + num_total.toString()) + " testing trials"));
    // Run 'Begin Routine' code from placement
    if ((location_dict[distr] === "left")) {
        x_pos_medal_test = (- 0.6);
    } else {
        x_pos_medal_test = 0.6;
    }
    
    bar_progress_10.setSize([(length_bar * (counter / num_total)), 0.05]);
    text_8.setText(("$" + util.round(reward, 3).toString()));
    // keep track of which components have finished
    pre_testing_trial_maskComponents = [];
    pre_testing_trial_maskComponents.push(key_resp_test_4);
    pre_testing_trial_maskComponents.push(shape1_img_test_10);
    pre_testing_trial_maskComponents.push(shape2_img_test_10);
    pre_testing_trial_maskComponents.push(shape3_img_test_10);
    pre_testing_trial_maskComponents.push(shape4_img_test_10);
    pre_testing_trial_maskComponents.push(shape5_img_test_10);
    pre_testing_trial_maskComponents.push(NumTrialRemaining_test_10);
    pre_testing_trial_maskComponents.push(horse_left_43);
    pre_testing_trial_maskComponents.push(horse_right_43);
    pre_testing_trial_maskComponents.push(bar_10);
    pre_testing_trial_maskComponents.push(bar_progress_10);
    pre_testing_trial_maskComponents.push(text_8);
    pre_testing_trial_maskComponents.push(text_35);
    
    pre_testing_trial_maskComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function pre_testing_trial_maskRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'pre_testing_trial_mask' ---
    // get current time
    t = pre_testing_trial_maskClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *key_resp_test_4* updates
    if (t >= 0.0 && key_resp_test_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_test_4.tStart = t;  // (not accounting for frame time here)
      key_resp_test_4.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_test_4.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_test_4.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_test_4.clearEvents(); });
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (key_resp_test_4.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      key_resp_test_4.status = PsychoJS.Status.FINISHED;
        }
      
    if (key_resp_test_4.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_test_4.getKeys({keyList: ['left', 'right'], waitRelease: false});
      _key_resp_test_4_allKeys = _key_resp_test_4_allKeys.concat(theseKeys);
      if (_key_resp_test_4_allKeys.length > 0) {
        key_resp_test_4.keys = _key_resp_test_4_allKeys[_key_resp_test_4_allKeys.length - 1].name;  // just the last key pressed
        key_resp_test_4.rt = _key_resp_test_4_allKeys[_key_resp_test_4_allKeys.length - 1].rt;
        key_resp_test_4.duration = _key_resp_test_4_allKeys[_key_resp_test_4_allKeys.length - 1].duration;
        // was this correct?
        if (key_resp_test_4.keys == location_dict[distr]) {
            key_resp_test_4.corr = 1;
        } else {
            key_resp_test_4.corr = 0;
        }
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *shape1_img_test_10* updates
    if (t >= 0.0 && shape1_img_test_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_test_10.tStart = t;  // (not accounting for frame time here)
      shape1_img_test_10.frameNStart = frameN;  // exact frame index
      
      shape1_img_test_10.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape1_img_test_10.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape1_img_test_10.setAutoDraw(false);
    }
    
    
    // *shape2_img_test_10* updates
    if (t >= 0.0 && shape2_img_test_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_test_10.tStart = t;  // (not accounting for frame time here)
      shape2_img_test_10.frameNStart = frameN;  // exact frame index
      
      shape2_img_test_10.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape2_img_test_10.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape2_img_test_10.setAutoDraw(false);
    }
    
    
    // *shape3_img_test_10* updates
    if (t >= 0.0 && shape3_img_test_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_test_10.tStart = t;  // (not accounting for frame time here)
      shape3_img_test_10.frameNStart = frameN;  // exact frame index
      
      shape3_img_test_10.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape3_img_test_10.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape3_img_test_10.setAutoDraw(false);
    }
    
    
    // *shape4_img_test_10* updates
    if (t >= 0.0 && shape4_img_test_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_test_10.tStart = t;  // (not accounting for frame time here)
      shape4_img_test_10.frameNStart = frameN;  // exact frame index
      
      shape4_img_test_10.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape4_img_test_10.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape4_img_test_10.setAutoDraw(false);
    }
    
    
    // *shape5_img_test_10* updates
    if (t >= 0.0 && shape5_img_test_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_test_10.tStart = t;  // (not accounting for frame time here)
      shape5_img_test_10.frameNStart = frameN;  // exact frame index
      
      shape5_img_test_10.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape5_img_test_10.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape5_img_test_10.setAutoDraw(false);
    }
    
    
    // *NumTrialRemaining_test_10* updates
    if (t >= 0.0 && NumTrialRemaining_test_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NumTrialRemaining_test_10.tStart = t;  // (not accounting for frame time here)
      NumTrialRemaining_test_10.frameNStart = frameN;  // exact frame index
      
      NumTrialRemaining_test_10.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (NumTrialRemaining_test_10.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      NumTrialRemaining_test_10.setAutoDraw(false);
    }
    
    
    // *horse_left_43* updates
    if (t >= 0.0 && horse_left_43.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_43.tStart = t;  // (not accounting for frame time here)
      horse_left_43.frameNStart = frameN;  // exact frame index
      
      horse_left_43.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (horse_left_43.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      horse_left_43.setAutoDraw(false);
    }
    
    
    // *horse_right_43* updates
    if (t >= 0.0 && horse_right_43.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_43.tStart = t;  // (not accounting for frame time here)
      horse_right_43.frameNStart = frameN;  // exact frame index
      
      horse_right_43.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (horse_right_43.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      horse_right_43.setAutoDraw(false);
    }
    
    
    // *bar_10* updates
    if (t >= 0.0 && bar_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      bar_10.tStart = t;  // (not accounting for frame time here)
      bar_10.frameNStart = frameN;  // exact frame index
      
      bar_10.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (bar_10.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      bar_10.setAutoDraw(false);
    }
    
    
    // *bar_progress_10* updates
    if (t >= 0.0 && bar_progress_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      bar_progress_10.tStart = t;  // (not accounting for frame time here)
      bar_progress_10.frameNStart = frameN;  // exact frame index
      
      bar_progress_10.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (bar_progress_10.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      bar_progress_10.setAutoDraw(false);
    }
    
    
    // *text_8* updates
    if (t >= 0.0 && text_8.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_8.tStart = t;  // (not accounting for frame time here)
      text_8.frameNStart = frameN;  // exact frame index
      
      text_8.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (text_8.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      text_8.setAutoDraw(false);
    }
    
    
    // *text_35* updates
    if (t >= 0.0 && text_35.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_35.tStart = t;  // (not accounting for frame time here)
      text_35.frameNStart = frameN;  // exact frame index
      
      text_35.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (text_35.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      text_35.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    pre_testing_trial_maskComponents.forEach( function(thisComponent) {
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


function pre_testing_trial_maskRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'pre_testing_trial_mask' ---
    pre_testing_trial_maskComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('pre_testing_trial_mask.stopped', globalClock.getTime());
    // was no response the correct answer?!
    if (key_resp_test_4.keys === undefined) {
      if (['None','none',undefined].includes(location_dict[distr])) {
         key_resp_test_4.corr = 1;  // correct non-response
      } else {
         key_resp_test_4.corr = 0;  // failed to respond (incorrectly)
      }
    }
    // store data for current loop
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_test_4.corr, level);
    }
    psychoJS.experiment.addData('key_resp_test_4.keys', key_resp_test_4.keys);
    psychoJS.experiment.addData('key_resp_test_4.corr', key_resp_test_4.corr);
    if (typeof key_resp_test_4.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_test_4.rt', key_resp_test_4.rt);
        psychoJS.experiment.addData('key_resp_test_4.duration', key_resp_test_4.duration);
        routineTimer.reset();
        }
    
    key_resp_test_4.stop();
    // Run 'End Routine' code from placement
    if ((key_resp_test_4.keys === "left")) {
        x_pos_response_test = (- 0.6);
    } else {
        x_pos_response_test = 0.6;
    }
    
    // Run 'End Routine' code from repeat_trials_3
    if ((! key_resp_test_4.keys)) {
        pre_repeatRows.push((trial_ind - 1));
    }
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var pre_testing_trial_responseComponents;
function pre_testing_trial_responseRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'pre_testing_trial_response' ---
    t = 0;
    pre_testing_trial_responseClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    routineTimer.add(0.100000);
    // update component parameters for each repeat
    psychoJS.experiment.addData('pre_testing_trial_response.started', globalClock.getTime());
    response_indicator_9.setOpacity(opac);
    response_indicator_9.setPos([x_pos_response_test, (- 0.1)]);
    NumTrialRemaining_test_11.setText((((("You are on " + num_completed.toString()) + " of ") + num_total.toString()) + " testing trials"));
    bar_progress_11.setSize([(length_bar * (counter / num_total)), 0.05]);
    text_10.setText(("$" + util.round(reward, 3).toString()));
    // keep track of which components have finished
    pre_testing_trial_responseComponents = [];
    pre_testing_trial_responseComponents.push(shape1_img_test_11);
    pre_testing_trial_responseComponents.push(shape2_img_test_11);
    pre_testing_trial_responseComponents.push(shape3_img_test_11);
    pre_testing_trial_responseComponents.push(shape4_img_test_11);
    pre_testing_trial_responseComponents.push(shape5_img_test_11);
    pre_testing_trial_responseComponents.push(horse_left_44);
    pre_testing_trial_responseComponents.push(horse_right_44);
    pre_testing_trial_responseComponents.push(response_indicator_9);
    pre_testing_trial_responseComponents.push(NumTrialRemaining_test_11);
    pre_testing_trial_responseComponents.push(bar_11);
    pre_testing_trial_responseComponents.push(bar_progress_11);
    pre_testing_trial_responseComponents.push(text_10);
    pre_testing_trial_responseComponents.push(text_36);
    
    pre_testing_trial_responseComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function pre_testing_trial_responseRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'pre_testing_trial_response' ---
    // get current time
    t = pre_testing_trial_responseClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *shape1_img_test_11* updates
    if (t >= 0.0 && shape1_img_test_11.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_test_11.tStart = t;  // (not accounting for frame time here)
      shape1_img_test_11.frameNStart = frameN;  // exact frame index
      
      shape1_img_test_11.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape1_img_test_11.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape1_img_test_11.setAutoDraw(false);
    }
    
    
    // *shape2_img_test_11* updates
    if (t >= 0.0 && shape2_img_test_11.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_test_11.tStart = t;  // (not accounting for frame time here)
      shape2_img_test_11.frameNStart = frameN;  // exact frame index
      
      shape2_img_test_11.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape2_img_test_11.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape2_img_test_11.setAutoDraw(false);
    }
    
    
    // *shape3_img_test_11* updates
    if (t >= 0.0 && shape3_img_test_11.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_test_11.tStart = t;  // (not accounting for frame time here)
      shape3_img_test_11.frameNStart = frameN;  // exact frame index
      
      shape3_img_test_11.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape3_img_test_11.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape3_img_test_11.setAutoDraw(false);
    }
    
    
    // *shape4_img_test_11* updates
    if (t >= 0.0 && shape4_img_test_11.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_test_11.tStart = t;  // (not accounting for frame time here)
      shape4_img_test_11.frameNStart = frameN;  // exact frame index
      
      shape4_img_test_11.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape4_img_test_11.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape4_img_test_11.setAutoDraw(false);
    }
    
    
    // *shape5_img_test_11* updates
    if (t >= 0.0 && shape5_img_test_11.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_test_11.tStart = t;  // (not accounting for frame time here)
      shape5_img_test_11.frameNStart = frameN;  // exact frame index
      
      shape5_img_test_11.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape5_img_test_11.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape5_img_test_11.setAutoDraw(false);
    }
    
    
    // *horse_left_44* updates
    if (t >= 0.0 && horse_left_44.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_44.tStart = t;  // (not accounting for frame time here)
      horse_left_44.frameNStart = frameN;  // exact frame index
      
      horse_left_44.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (horse_left_44.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      horse_left_44.setAutoDraw(false);
    }
    
    
    // *horse_right_44* updates
    if (t >= 0.0 && horse_right_44.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_44.tStart = t;  // (not accounting for frame time here)
      horse_right_44.frameNStart = frameN;  // exact frame index
      
      horse_right_44.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (horse_right_44.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      horse_right_44.setAutoDraw(false);
    }
    
    
    // *response_indicator_9* updates
    if (t >= 0.0 && response_indicator_9.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      response_indicator_9.tStart = t;  // (not accounting for frame time here)
      response_indicator_9.frameNStart = frameN;  // exact frame index
      
      response_indicator_9.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (response_indicator_9.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      response_indicator_9.setAutoDraw(false);
    }
    
    
    // *NumTrialRemaining_test_11* updates
    if (t >= 0.0 && NumTrialRemaining_test_11.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NumTrialRemaining_test_11.tStart = t;  // (not accounting for frame time here)
      NumTrialRemaining_test_11.frameNStart = frameN;  // exact frame index
      
      NumTrialRemaining_test_11.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (NumTrialRemaining_test_11.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      NumTrialRemaining_test_11.setAutoDraw(false);
    }
    
    
    // *bar_11* updates
    if (t >= 0.0 && bar_11.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      bar_11.tStart = t;  // (not accounting for frame time here)
      bar_11.frameNStart = frameN;  // exact frame index
      
      bar_11.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (bar_11.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      bar_11.setAutoDraw(false);
    }
    
    
    // *bar_progress_11* updates
    if (t >= 0.0 && bar_progress_11.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      bar_progress_11.tStart = t;  // (not accounting for frame time here)
      bar_progress_11.frameNStart = frameN;  // exact frame index
      
      bar_progress_11.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (bar_progress_11.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      bar_progress_11.setAutoDraw(false);
    }
    
    
    // *text_10* updates
    if (t >= 0.0 && text_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_10.tStart = t;  // (not accounting for frame time here)
      text_10.frameNStart = frameN;  // exact frame index
      
      text_10.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (text_10.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      text_10.setAutoDraw(false);
    }
    
    
    // *text_36* updates
    if (t >= 0.0 && text_36.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_36.tStart = t;  // (not accounting for frame time here)
      text_36.frameNStart = frameN;  // exact frame index
      
      text_36.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (text_36.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      text_36.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    pre_testing_trial_responseComponents.forEach( function(thisComponent) {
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


function pre_testing_trial_responseRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'pre_testing_trial_response' ---
    pre_testing_trial_responseComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('pre_testing_trial_response.stopped', globalClock.getTime());
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var _key_resp_16_allKeys;
var pre_testing_feedbackComponents;
function pre_testing_feedbackRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'pre_testing_feedback' ---
    t = 0;
    pre_testing_feedbackClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('pre_testing_feedback.started', globalClock.getTime());
    // Run 'Begin Routine' code from code_test_feedback_4
    if (key_resp_test_4.keys) {
        num_completed = (num_completed + 1);
        if (key_resp_test_4.corr) {
            msg = "Correct";
            opac = 1;
            num_accurate = (num_accurate + 1);
            counter = (counter + 1);
            yes_money_opac = 1;
            reward = ((counter / num_total) * 8.4);
        } else {
            msg = "Incorrect";
            opac = 1;
            counter = Math.max((counter - 1), 0);
            reward = ((counter / num_total) * 8.4);
            no_money_opac = 1;
        }
    } else {
        msg = "Elapsed";
        opac = 0;
    }
    
    text_feedback_test_4.setText(msg);
    NumTrialRemaining_testfeedback_5.setText((((("You are on " + num_completed.toString()) + " of ") + num_total.toString()) + " testing trials"));
    medal_6.setOpacity(opac);
    medal_6.setPos([x_pos_medal_test, (- 0.3)]);
    response_indicator_22.setOpacity(opac);
    response_indicator_22.setPos([x_pos_response_test, (- 0.1)]);
    bar_progress_12.setSize([(length_bar * (counter / num_total)), 0.05]);
    key_resp_16.keys = undefined;
    key_resp_16.rt = undefined;
    _key_resp_16_allKeys = [];
    text_11.setText(("$" + util.round(reward, 3).toString()));
    yes_money.setOpacity(yes_money_opac);
    no_money.setOpacity(no_money_opac);
    // keep track of which components have finished
    pre_testing_feedbackComponents = [];
    pre_testing_feedbackComponents.push(text_feedback_test_4);
    pre_testing_feedbackComponents.push(NumTrialRemaining_testfeedback_5);
    pre_testing_feedbackComponents.push(medal_6);
    pre_testing_feedbackComponents.push(response_indicator_22);
    pre_testing_feedbackComponents.push(horse_left_45);
    pre_testing_feedbackComponents.push(horse_right_45);
    pre_testing_feedbackComponents.push(bar_12);
    pre_testing_feedbackComponents.push(bar_progress_12);
    pre_testing_feedbackComponents.push(key_resp_16);
    pre_testing_feedbackComponents.push(text_11);
    pre_testing_feedbackComponents.push(text_37);
    pre_testing_feedbackComponents.push(yes_money);
    pre_testing_feedbackComponents.push(no_money);
    
    pre_testing_feedbackComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function pre_testing_feedbackRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'pre_testing_feedback' ---
    // get current time
    t = pre_testing_feedbackClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_feedback_test_4* updates
    if (t >= 0.0 && text_feedback_test_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_feedback_test_4.tStart = t;  // (not accounting for frame time here)
      text_feedback_test_4.frameNStart = frameN;  // exact frame index
      
      text_feedback_test_4.setAutoDraw(true);
    }
    
    
    // *NumTrialRemaining_testfeedback_5* updates
    if (t >= 0.0 && NumTrialRemaining_testfeedback_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NumTrialRemaining_testfeedback_5.tStart = t;  // (not accounting for frame time here)
      NumTrialRemaining_testfeedback_5.frameNStart = frameN;  // exact frame index
      
      NumTrialRemaining_testfeedback_5.setAutoDraw(true);
    }
    
    
    // *medal_6* updates
    if (t >= 0.0 && medal_6.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      medal_6.tStart = t;  // (not accounting for frame time here)
      medal_6.frameNStart = frameN;  // exact frame index
      
      medal_6.setAutoDraw(true);
    }
    
    
    // *response_indicator_22* updates
    if (t >= 0.0 && response_indicator_22.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      response_indicator_22.tStart = t;  // (not accounting for frame time here)
      response_indicator_22.frameNStart = frameN;  // exact frame index
      
      response_indicator_22.setAutoDraw(true);
    }
    
    
    // *horse_left_45* updates
    if (t >= 0.0 && horse_left_45.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_45.tStart = t;  // (not accounting for frame time here)
      horse_left_45.frameNStart = frameN;  // exact frame index
      
      horse_left_45.setAutoDraw(true);
    }
    
    
    // *horse_right_45* updates
    if (t >= 0.0 && horse_right_45.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_45.tStart = t;  // (not accounting for frame time here)
      horse_right_45.frameNStart = frameN;  // exact frame index
      
      horse_right_45.setAutoDraw(true);
    }
    
    
    // *bar_12* updates
    if (t >= 0.0 && bar_12.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      bar_12.tStart = t;  // (not accounting for frame time here)
      bar_12.frameNStart = frameN;  // exact frame index
      
      bar_12.setAutoDraw(true);
    }
    
    
    // *bar_progress_12* updates
    if (t >= 0.0 && bar_progress_12.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      bar_progress_12.tStart = t;  // (not accounting for frame time here)
      bar_progress_12.frameNStart = frameN;  // exact frame index
      
      bar_progress_12.setAutoDraw(true);
    }
    
    
    // *key_resp_16* updates
    if (t >= 0.0 && key_resp_16.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_16.tStart = t;  // (not accounting for frame time here)
      key_resp_16.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_16.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_16.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_16.clearEvents(); });
    }
    
    if (key_resp_16.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_16.getKeys({keyList: ['space'], waitRelease: false});
      _key_resp_16_allKeys = _key_resp_16_allKeys.concat(theseKeys);
      if (_key_resp_16_allKeys.length > 0) {
        key_resp_16.keys = _key_resp_16_allKeys[_key_resp_16_allKeys.length - 1].name;  // just the last key pressed
        key_resp_16.rt = _key_resp_16_allKeys[_key_resp_16_allKeys.length - 1].rt;
        key_resp_16.duration = _key_resp_16_allKeys[_key_resp_16_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *text_11* updates
    if (t >= 0.0 && text_11.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_11.tStart = t;  // (not accounting for frame time here)
      text_11.frameNStart = frameN;  // exact frame index
      
      text_11.setAutoDraw(true);
    }
    
    
    // *text_37* updates
    if (t >= 0.0 && text_37.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_37.tStart = t;  // (not accounting for frame time here)
      text_37.frameNStart = frameN;  // exact frame index
      
      text_37.setAutoDraw(true);
    }
    
    
    // *yes_money* updates
    if (t >= 0.0 && yes_money.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      yes_money.tStart = t;  // (not accounting for frame time here)
      yes_money.frameNStart = frameN;  // exact frame index
      
      yes_money.setAutoDraw(true);
    }
    
    
    // *no_money* updates
    if (t >= 0.0 && no_money.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      no_money.tStart = t;  // (not accounting for frame time here)
      no_money.frameNStart = frameN;  // exact frame index
      
      no_money.setAutoDraw(true);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    pre_testing_feedbackComponents.forEach( function(thisComponent) {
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


function pre_testing_feedbackRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'pre_testing_feedback' ---
    pre_testing_feedbackComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('pre_testing_feedback.stopped', globalClock.getTime());
    // Run 'End Routine' code from code_test_feedback_4
    opac = 0;
    yes_money_opac = 0;
    no_money_opac = 0;
    
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_16.corr, level);
    }
    psychoJS.experiment.addData('key_resp_16.keys', key_resp_16.keys);
    if (typeof key_resp_16.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_16.rt', key_resp_16.rt);
        psychoJS.experiment.addData('key_resp_16.duration', key_resp_16.duration);
        routineTimer.reset();
        }
    
    key_resp_16.stop();
    // the Routine "pre_testing_feedback" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var pre_errors;
var pre_repeatComponents;
function pre_repeatRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'pre_repeat' ---
    t = 0;
    pre_repeatClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('pre_repeat.started', globalClock.getTime());
    // Run 'Begin Routine' code from repeat_5
    pre_errors = pre_repeatRows.length;
    psychoJS.experiment.addData("pre_repeatRows", pre_repeatRows);
    pre_myCount = (pre_myCount + 1);
    if (((pre_errors === 0) || (pre_myCount > 3))) {
        continueRoutine = false;
        pre_repeatTrials = 0;
        pre_repeatRows = [0];
    }
    
    // keep track of which components have finished
    pre_repeatComponents = [];
    
    pre_repeatComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function pre_repeatRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'pre_repeat' ---
    // get current time
    t = pre_repeatClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    pre_repeatComponents.forEach( function(thisComponent) {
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


function pre_repeatRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'pre_repeat' ---
    pre_repeatComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('pre_repeat.stopped', globalClock.getTime());
    // Run 'End Routine' code from repeat_5
    pre_repeatIndices = pre_repeatRows;
    pre_repeatRows = [];
    
    // the Routine "pre_repeat" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var testing_trialComponents;
function testing_trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'testing_trial' ---
    t = 0;
    testing_trialClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('testing_trial.started', globalClock.getTime());
    shape1_img_test.setImage((("task/stimuli/shapes/" + shape_dict[shape1]) + ".png"));
    shape2_img_test.setImage((("task/stimuli/shapes/" + shape_dict[shape2]) + ".png"));
    shape3_img_test.setImage((("task/stimuli/shapes/" + shape_dict[shape3]) + ".png"));
    shape4_img_test.setImage((("task/stimuli/shapes/" + shape_dict[shape4]) + ".png"));
    shape5_img_test.setImage((("task/stimuli/shapes/" + shape_dict[shape5]) + ".png"));
    NumTrialRemaining_test.setText((((("You are on " + num_completed.toString()) + " of ") + num_total.toString()) + " testing trials"));
    // Run 'Begin Routine' code from code_4
    psychoJS.experiment.addData("trial_index", trial_ind);
    psychoJS.experiment.addData("type", "600_trials");
    psychoJS.experiment.addData("num_completed", num_completed);
    psychoJS.experiment.addData("counter", counter);
    
    bar_progress.setSize([(length_bar * (counter / num_total)), 0.05]);
    text_12.setText(("$" + util.round(reward, 3).toString()));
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
    testing_trialComponents.push(bar);
    testing_trialComponents.push(bar_progress);
    testing_trialComponents.push(text_12);
    testing_trialComponents.push(text_38);
    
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
    
    // *shape1_img_test* updates
    if (t >= 0.0 && shape1_img_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_test.tStart = t;  // (not accounting for frame time here)
      shape1_img_test.frameNStart = frameN;  // exact frame index
      
      shape1_img_test.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape1_img_test.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape1_img_test.setAutoDraw(false);
    }
    
    
    // *shape2_img_test* updates
    if (t >= 0.0 && shape2_img_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_test.tStart = t;  // (not accounting for frame time here)
      shape2_img_test.frameNStart = frameN;  // exact frame index
      
      shape2_img_test.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape2_img_test.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape2_img_test.setAutoDraw(false);
    }
    
    
    // *shape3_img_test* updates
    if (t >= 0.0 && shape3_img_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_test.tStart = t;  // (not accounting for frame time here)
      shape3_img_test.frameNStart = frameN;  // exact frame index
      
      shape3_img_test.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape3_img_test.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape3_img_test.setAutoDraw(false);
    }
    
    
    // *shape4_img_test* updates
    if (t >= 0.0 && shape4_img_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_test.tStart = t;  // (not accounting for frame time here)
      shape4_img_test.frameNStart = frameN;  // exact frame index
      
      shape4_img_test.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape4_img_test.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape4_img_test.setAutoDraw(false);
    }
    
    
    // *shape5_img_test* updates
    if (t >= 0.0 && shape5_img_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_test.tStart = t;  // (not accounting for frame time here)
      shape5_img_test.frameNStart = frameN;  // exact frame index
      
      shape5_img_test.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape5_img_test.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape5_img_test.setAutoDraw(false);
    }
    
    
    // *NumTrialRemaining_test* updates
    if (t >= 0.0 && NumTrialRemaining_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NumTrialRemaining_test.tStart = t;  // (not accounting for frame time here)
      NumTrialRemaining_test.frameNStart = frameN;  // exact frame index
      
      NumTrialRemaining_test.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (NumTrialRemaining_test.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      NumTrialRemaining_test.setAutoDraw(false);
    }
    
    
    // *horse_left_7* updates
    if (t >= 0.0 && horse_left_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_7.tStart = t;  // (not accounting for frame time here)
      horse_left_7.frameNStart = frameN;  // exact frame index
      
      horse_left_7.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (horse_left_7.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      horse_left_7.setAutoDraw(false);
    }
    
    
    // *horse_right_7* updates
    if (t >= 0.0 && horse_right_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_7.tStart = t;  // (not accounting for frame time here)
      horse_right_7.frameNStart = frameN;  // exact frame index
      
      horse_right_7.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (horse_right_7.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      horse_right_7.setAutoDraw(false);
    }
    
    
    // *bar* updates
    if (t >= 0.0 && bar.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      bar.tStart = t;  // (not accounting for frame time here)
      bar.frameNStart = frameN;  // exact frame index
      
      bar.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (bar.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      bar.setAutoDraw(false);
    }
    
    
    // *bar_progress* updates
    if (t >= 0.0 && bar_progress.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      bar_progress.tStart = t;  // (not accounting for frame time here)
      bar_progress.frameNStart = frameN;  // exact frame index
      
      bar_progress.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (bar_progress.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      bar_progress.setAutoDraw(false);
    }
    
    
    // *text_12* updates
    if (t >= 0.0 && text_12.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_12.tStart = t;  // (not accounting for frame time here)
      text_12.frameNStart = frameN;  // exact frame index
      
      text_12.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (text_12.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      text_12.setAutoDraw(false);
    }
    
    
    // *text_38* updates
    if (t >= 0.0 && text_38.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_38.tStart = t;  // (not accounting for frame time here)
      text_38.frameNStart = frameN;  // exact frame index
      
      text_38.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + trial_length - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (text_38.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      text_38.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    testing_trialComponents.forEach( function(thisComponent) {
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


function testing_trialRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'testing_trial' ---
    testing_trialComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('testing_trial.stopped', globalClock.getTime());
    // the Routine "testing_trial" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var _key_resp_test_allKeys;
var testing_trial_maskComponents;
function testing_trial_maskRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'testing_trial_mask' ---
    t = 0;
    testing_trial_maskClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    routineTimer.add(0.500000);
    // update component parameters for each repeat
    psychoJS.experiment.addData('testing_trial_mask.started', globalClock.getTime());
    key_resp_test.keys = undefined;
    key_resp_test.rt = undefined;
    _key_resp_test_allKeys = [];
    NumTrialRemaining_test_5.setText((((("You are on " + num_completed.toString()) + " of ") + num_total.toString()) + " testing trials"));
    // Run 'Begin Routine' code from placement_3
    if ((location_dict[distr] === "left")) {
        x_pos_medal_test = (- 0.6);
    } else {
        x_pos_medal_test = 0.6;
    }
    
    bar_progress_7.setSize([(length_bar * (counter / num_total)), 0.05]);
    text_13.setText(("$" + util.round(reward, 3).toString()));
    // keep track of which components have finished
    testing_trial_maskComponents = [];
    testing_trial_maskComponents.push(key_resp_test);
    testing_trial_maskComponents.push(shape1_img_test_5);
    testing_trial_maskComponents.push(shape2_img_test_5);
    testing_trial_maskComponents.push(shape3_img_test_5);
    testing_trial_maskComponents.push(shape4_img_test_5);
    testing_trial_maskComponents.push(shape5_img_test_5);
    testing_trial_maskComponents.push(NumTrialRemaining_test_5);
    testing_trial_maskComponents.push(horse_left_30);
    testing_trial_maskComponents.push(horse_right_30);
    testing_trial_maskComponents.push(bar_7);
    testing_trial_maskComponents.push(bar_progress_7);
    testing_trial_maskComponents.push(text_13);
    testing_trial_maskComponents.push(text_39);
    
    testing_trial_maskComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function testing_trial_maskRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'testing_trial_mask' ---
    // get current time
    t = testing_trial_maskClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *key_resp_test* updates
    if (t >= 0.0 && key_resp_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_test.tStart = t;  // (not accounting for frame time here)
      key_resp_test.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_test.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_test.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_test.clearEvents(); });
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (key_resp_test.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      key_resp_test.status = PsychoJS.Status.FINISHED;
        }
      
    if (key_resp_test.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_test.getKeys({keyList: ['left', 'right'], waitRelease: false});
      _key_resp_test_allKeys = _key_resp_test_allKeys.concat(theseKeys);
      if (_key_resp_test_allKeys.length > 0) {
        key_resp_test.keys = _key_resp_test_allKeys[_key_resp_test_allKeys.length - 1].name;  // just the last key pressed
        key_resp_test.rt = _key_resp_test_allKeys[_key_resp_test_allKeys.length - 1].rt;
        key_resp_test.duration = _key_resp_test_allKeys[_key_resp_test_allKeys.length - 1].duration;
        // was this correct?
        if (key_resp_test.keys == location_dict[distr]) {
            key_resp_test.corr = 1;
        } else {
            key_resp_test.corr = 0;
        }
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *shape1_img_test_5* updates
    if (t >= 0.0 && shape1_img_test_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape1_img_test_5.tStart = t;  // (not accounting for frame time here)
      shape1_img_test_5.frameNStart = frameN;  // exact frame index
      
      shape1_img_test_5.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape1_img_test_5.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape1_img_test_5.setAutoDraw(false);
    }
    
    
    // *shape2_img_test_5* updates
    if (t >= 0.0 && shape2_img_test_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_test_5.tStart = t;  // (not accounting for frame time here)
      shape2_img_test_5.frameNStart = frameN;  // exact frame index
      
      shape2_img_test_5.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape2_img_test_5.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape2_img_test_5.setAutoDraw(false);
    }
    
    
    // *shape3_img_test_5* updates
    if (t >= 0.0 && shape3_img_test_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_test_5.tStart = t;  // (not accounting for frame time here)
      shape3_img_test_5.frameNStart = frameN;  // exact frame index
      
      shape3_img_test_5.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape3_img_test_5.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape3_img_test_5.setAutoDraw(false);
    }
    
    
    // *shape4_img_test_5* updates
    if (t >= 0.0 && shape4_img_test_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_test_5.tStart = t;  // (not accounting for frame time here)
      shape4_img_test_5.frameNStart = frameN;  // exact frame index
      
      shape4_img_test_5.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape4_img_test_5.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape4_img_test_5.setAutoDraw(false);
    }
    
    
    // *shape5_img_test_5* updates
    if (t >= 0.0 && shape5_img_test_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_test_5.tStart = t;  // (not accounting for frame time here)
      shape5_img_test_5.frameNStart = frameN;  // exact frame index
      
      shape5_img_test_5.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape5_img_test_5.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape5_img_test_5.setAutoDraw(false);
    }
    
    
    // *NumTrialRemaining_test_5* updates
    if (t >= 0.0 && NumTrialRemaining_test_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NumTrialRemaining_test_5.tStart = t;  // (not accounting for frame time here)
      NumTrialRemaining_test_5.frameNStart = frameN;  // exact frame index
      
      NumTrialRemaining_test_5.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (NumTrialRemaining_test_5.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      NumTrialRemaining_test_5.setAutoDraw(false);
    }
    
    
    // *horse_left_30* updates
    if (t >= 0.0 && horse_left_30.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_30.tStart = t;  // (not accounting for frame time here)
      horse_left_30.frameNStart = frameN;  // exact frame index
      
      horse_left_30.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (horse_left_30.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      horse_left_30.setAutoDraw(false);
    }
    
    
    // *horse_right_30* updates
    if (t >= 0.0 && horse_right_30.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_30.tStart = t;  // (not accounting for frame time here)
      horse_right_30.frameNStart = frameN;  // exact frame index
      
      horse_right_30.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (horse_right_30.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      horse_right_30.setAutoDraw(false);
    }
    
    
    // *bar_7* updates
    if (t >= 0.0 && bar_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      bar_7.tStart = t;  // (not accounting for frame time here)
      bar_7.frameNStart = frameN;  // exact frame index
      
      bar_7.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (bar_7.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      bar_7.setAutoDraw(false);
    }
    
    
    // *bar_progress_7* updates
    if (t >= 0.0 && bar_progress_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      bar_progress_7.tStart = t;  // (not accounting for frame time here)
      bar_progress_7.frameNStart = frameN;  // exact frame index
      
      bar_progress_7.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (bar_progress_7.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      bar_progress_7.setAutoDraw(false);
    }
    
    
    // *text_13* updates
    if (t >= 0.0 && text_13.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_13.tStart = t;  // (not accounting for frame time here)
      text_13.frameNStart = frameN;  // exact frame index
      
      text_13.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (text_13.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      text_13.setAutoDraw(false);
    }
    
    
    // *text_39* updates
    if (t >= 0.0 && text_39.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_39.tStart = t;  // (not accounting for frame time here)
      text_39.frameNStart = frameN;  // exact frame index
      
      text_39.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (text_39.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      text_39.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    testing_trial_maskComponents.forEach( function(thisComponent) {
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


function testing_trial_maskRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'testing_trial_mask' ---
    testing_trial_maskComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('testing_trial_mask.stopped', globalClock.getTime());
    // was no response the correct answer?!
    if (key_resp_test.keys === undefined) {
      if (['None','none',undefined].includes(location_dict[distr])) {
         key_resp_test.corr = 1;  // correct non-response
      } else {
         key_resp_test.corr = 0;  // failed to respond (incorrectly)
      }
    }
    // store data for current loop
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_test.corr, level);
    }
    psychoJS.experiment.addData('key_resp_test.keys', key_resp_test.keys);
    psychoJS.experiment.addData('key_resp_test.corr', key_resp_test.corr);
    if (typeof key_resp_test.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_test.rt', key_resp_test.rt);
        psychoJS.experiment.addData('key_resp_test.duration', key_resp_test.duration);
        routineTimer.reset();
        }
    
    key_resp_test.stop();
    // Run 'End Routine' code from placement_3
    if ((key_resp_test.keys === "left")) {
        x_pos_response_test = (- 0.6);
    } else {
        x_pos_response_test = 0.6;
    }
    
    // Run 'End Routine' code from repeat_trials
    if ((! key_resp_test.keys)) {
        repeatRows.push((trial_ind - 1));
    }
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var testing_trial_responseComponents;
function testing_trial_responseRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'testing_trial_response' ---
    t = 0;
    testing_trial_responseClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    routineTimer.add(0.100000);
    // update component parameters for each repeat
    psychoJS.experiment.addData('testing_trial_response.started', globalClock.getTime());
    response_indicator_3.setOpacity(opac);
    response_indicator_3.setPos([x_pos_response_test, (- 0.1)]);
    NumTrialRemaining_test_2.setText((((("You are on " + num_completed.toString()) + " of ") + num_total.toString()) + " testing trials"));
    bar_progress_2.setSize([(length_bar * (counter / num_total)), 0.05]);
    text_14.setText(("$" + util.round(reward, 3).toString()));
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
    testing_trial_responseComponents.push(bar_2);
    testing_trial_responseComponents.push(bar_progress_2);
    testing_trial_responseComponents.push(text_14);
    testing_trial_responseComponents.push(text_40);
    
    testing_trial_responseComponents.forEach( function(thisComponent) {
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
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape1_img_test_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape1_img_test_2.setAutoDraw(false);
    }
    
    
    // *shape2_img_test_2* updates
    if (t >= 0.0 && shape2_img_test_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape2_img_test_2.tStart = t;  // (not accounting for frame time here)
      shape2_img_test_2.frameNStart = frameN;  // exact frame index
      
      shape2_img_test_2.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape2_img_test_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape2_img_test_2.setAutoDraw(false);
    }
    
    
    // *shape3_img_test_2* updates
    if (t >= 0.0 && shape3_img_test_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape3_img_test_2.tStart = t;  // (not accounting for frame time here)
      shape3_img_test_2.frameNStart = frameN;  // exact frame index
      
      shape3_img_test_2.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape3_img_test_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape3_img_test_2.setAutoDraw(false);
    }
    
    
    // *shape4_img_test_2* updates
    if (t >= 0.0 && shape4_img_test_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape4_img_test_2.tStart = t;  // (not accounting for frame time here)
      shape4_img_test_2.frameNStart = frameN;  // exact frame index
      
      shape4_img_test_2.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape4_img_test_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape4_img_test_2.setAutoDraw(false);
    }
    
    
    // *shape5_img_test_2* updates
    if (t >= 0.0 && shape5_img_test_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shape5_img_test_2.tStart = t;  // (not accounting for frame time here)
      shape5_img_test_2.frameNStart = frameN;  // exact frame index
      
      shape5_img_test_2.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (shape5_img_test_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      shape5_img_test_2.setAutoDraw(false);
    }
    
    
    // *horse_left_8* updates
    if (t >= 0.0 && horse_left_8.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_8.tStart = t;  // (not accounting for frame time here)
      horse_left_8.frameNStart = frameN;  // exact frame index
      
      horse_left_8.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (horse_left_8.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      horse_left_8.setAutoDraw(false);
    }
    
    
    // *horse_right_8* updates
    if (t >= 0.0 && horse_right_8.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_8.tStart = t;  // (not accounting for frame time here)
      horse_right_8.frameNStart = frameN;  // exact frame index
      
      horse_right_8.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (horse_right_8.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      horse_right_8.setAutoDraw(false);
    }
    
    
    // *response_indicator_3* updates
    if (t >= 0.0 && response_indicator_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      response_indicator_3.tStart = t;  // (not accounting for frame time here)
      response_indicator_3.frameNStart = frameN;  // exact frame index
      
      response_indicator_3.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (response_indicator_3.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      response_indicator_3.setAutoDraw(false);
    }
    
    
    // *NumTrialRemaining_test_2* updates
    if (t >= 0.0 && NumTrialRemaining_test_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NumTrialRemaining_test_2.tStart = t;  // (not accounting for frame time here)
      NumTrialRemaining_test_2.frameNStart = frameN;  // exact frame index
      
      NumTrialRemaining_test_2.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (NumTrialRemaining_test_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      NumTrialRemaining_test_2.setAutoDraw(false);
    }
    
    
    // *bar_2* updates
    if (t >= 0.0 && bar_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      bar_2.tStart = t;  // (not accounting for frame time here)
      bar_2.frameNStart = frameN;  // exact frame index
      
      bar_2.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (bar_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      bar_2.setAutoDraw(false);
    }
    
    
    // *bar_progress_2* updates
    if (t >= 0.0 && bar_progress_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      bar_progress_2.tStart = t;  // (not accounting for frame time here)
      bar_progress_2.frameNStart = frameN;  // exact frame index
      
      bar_progress_2.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (bar_progress_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      bar_progress_2.setAutoDraw(false);
    }
    
    
    // *text_14* updates
    if (t >= 0.0 && text_14.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_14.tStart = t;  // (not accounting for frame time here)
      text_14.frameNStart = frameN;  // exact frame index
      
      text_14.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (text_14.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      text_14.setAutoDraw(false);
    }
    
    
    // *text_40* updates
    if (t >= 0.0 && text_40.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_40.tStart = t;  // (not accounting for frame time here)
      text_40.frameNStart = frameN;  // exact frame index
      
      text_40.setAutoDraw(true);
    }
    
    frameRemains = 0.0 + 0.1 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (text_40.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      text_40.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    testing_trial_responseComponents.forEach( function(thisComponent) {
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
    testing_trial_responseComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('testing_trial_response.stopped', globalClock.getTime());
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var _key_resp_6_allKeys;
var testing_feedbackComponents;
function testing_feedbackRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'testing_feedback' ---
    t = 0;
    testing_feedbackClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('testing_feedback.started', globalClock.getTime());
    // Run 'Begin Routine' code from code_test_feedback
    if (key_resp_test.keys) {
        num_completed = (num_completed + 1);
        if (key_resp_test.corr) {
            msg = "Correct";
            opac = 1;
            num_accurate = (num_accurate + 1);
            counter = (counter + 1);
            yes_money_opac = 1;
            reward = ((counter / num_total) * 8.4);
        } else {
            msg = "Incorrect";
            opac = 1;
            counter = Math.max((counter - 1), 0);
            no_money_opac = 1;
            reward = ((counter / num_total) * 8.4);
        }
    } else {
        msg = "Elapsed";
        opac = 0;
    }
    
    text_feedback_test.setText(msg);
    NumTrialRemaining_testfeedback.setText((((("You are on " + num_completed.toString()) + " of ") + num_total.toString()) + " testing trials"));
    medal_2.setOpacity(opac);
    medal_2.setPos([x_pos_medal_test, (- 0.3)]);
    response_indicator_4.setOpacity(opac);
    response_indicator_4.setPos([x_pos_response_test, (- 0.1)]);
    bar_progress_3.setSize([(length_bar * (counter / num_total)), 0.05]);
    key_resp_6.keys = undefined;
    key_resp_6.rt = undefined;
    _key_resp_6_allKeys = [];
    text_15.setText(("$" + util.round(reward, 3).toString()));
    yes_money_3.setOpacity(yes_money_opac);
    no_money_3.setOpacity(no_money_opac);
    // keep track of which components have finished
    testing_feedbackComponents = [];
    testing_feedbackComponents.push(text_feedback_test);
    testing_feedbackComponents.push(NumTrialRemaining_testfeedback);
    testing_feedbackComponents.push(medal_2);
    testing_feedbackComponents.push(response_indicator_4);
    testing_feedbackComponents.push(horse_left_9);
    testing_feedbackComponents.push(horse_right_9);
    testing_feedbackComponents.push(bar_3);
    testing_feedbackComponents.push(bar_progress_3);
    testing_feedbackComponents.push(key_resp_6);
    testing_feedbackComponents.push(text_15);
    testing_feedbackComponents.push(text_41);
    testing_feedbackComponents.push(yes_money_3);
    testing_feedbackComponents.push(no_money_3);
    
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
    
    // *text_feedback_test* updates
    if (t >= 0.0 && text_feedback_test.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_feedback_test.tStart = t;  // (not accounting for frame time here)
      text_feedback_test.frameNStart = frameN;  // exact frame index
      
      text_feedback_test.setAutoDraw(true);
    }
    
    
    // *NumTrialRemaining_testfeedback* updates
    if (t >= 0.0 && NumTrialRemaining_testfeedback.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NumTrialRemaining_testfeedback.tStart = t;  // (not accounting for frame time here)
      NumTrialRemaining_testfeedback.frameNStart = frameN;  // exact frame index
      
      NumTrialRemaining_testfeedback.setAutoDraw(true);
    }
    
    
    // *medal_2* updates
    if (t >= 0.0 && medal_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      medal_2.tStart = t;  // (not accounting for frame time here)
      medal_2.frameNStart = frameN;  // exact frame index
      
      medal_2.setAutoDraw(true);
    }
    
    
    // *response_indicator_4* updates
    if (t >= 0.0 && response_indicator_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      response_indicator_4.tStart = t;  // (not accounting for frame time here)
      response_indicator_4.frameNStart = frameN;  // exact frame index
      
      response_indicator_4.setAutoDraw(true);
    }
    
    
    // *horse_left_9* updates
    if (t >= 0.0 && horse_left_9.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_left_9.tStart = t;  // (not accounting for frame time here)
      horse_left_9.frameNStart = frameN;  // exact frame index
      
      horse_left_9.setAutoDraw(true);
    }
    
    
    // *horse_right_9* updates
    if (t >= 0.0 && horse_right_9.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      horse_right_9.tStart = t;  // (not accounting for frame time here)
      horse_right_9.frameNStart = frameN;  // exact frame index
      
      horse_right_9.setAutoDraw(true);
    }
    
    
    // *bar_3* updates
    if (t >= 0.0 && bar_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      bar_3.tStart = t;  // (not accounting for frame time here)
      bar_3.frameNStart = frameN;  // exact frame index
      
      bar_3.setAutoDraw(true);
    }
    
    
    // *bar_progress_3* updates
    if (t >= 0.0 && bar_progress_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      bar_progress_3.tStart = t;  // (not accounting for frame time here)
      bar_progress_3.frameNStart = frameN;  // exact frame index
      
      bar_progress_3.setAutoDraw(true);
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
    
    if (key_resp_6.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_6.getKeys({keyList: ['space'], waitRelease: false});
      _key_resp_6_allKeys = _key_resp_6_allKeys.concat(theseKeys);
      if (_key_resp_6_allKeys.length > 0) {
        key_resp_6.keys = _key_resp_6_allKeys[_key_resp_6_allKeys.length - 1].name;  // just the last key pressed
        key_resp_6.rt = _key_resp_6_allKeys[_key_resp_6_allKeys.length - 1].rt;
        key_resp_6.duration = _key_resp_6_allKeys[_key_resp_6_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *text_15* updates
    if (t >= 0.0 && text_15.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_15.tStart = t;  // (not accounting for frame time here)
      text_15.frameNStart = frameN;  // exact frame index
      
      text_15.setAutoDraw(true);
    }
    
    
    // *text_41* updates
    if (t >= 0.0 && text_41.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_41.tStart = t;  // (not accounting for frame time here)
      text_41.frameNStart = frameN;  // exact frame index
      
      text_41.setAutoDraw(true);
    }
    
    
    // *yes_money_3* updates
    if (t >= 0.0 && yes_money_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      yes_money_3.tStart = t;  // (not accounting for frame time here)
      yes_money_3.frameNStart = frameN;  // exact frame index
      
      yes_money_3.setAutoDraw(true);
    }
    
    
    // *no_money_3* updates
    if (t >= 0.0 && no_money_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      no_money_3.tStart = t;  // (not accounting for frame time here)
      no_money_3.frameNStart = frameN;  // exact frame index
      
      no_money_3.setAutoDraw(true);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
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


var errors;
var repeatComponents;
function repeatRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'repeat' ---
    t = 0;
    repeatClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('repeat.started', globalClock.getTime());
    // Run 'Begin Routine' code from repeat_3
    errors = repeatRows.length;
    psychoJS.experiment.addData("repeatRows", repeatRows);
    myCount = (myCount + 1);
    if (((errors === 0) || (myCount > 3))) {
        continueRoutine = false;
        repeatTrials = 0;
        repeatRows = [0];
    }
    
    // keep track of which components have finished
    repeatComponents = [];
    
    repeatComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function repeatRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'repeat' ---
    // get current time
    t = repeatClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    repeatComponents.forEach( function(thisComponent) {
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


function repeatRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'repeat' ---
    repeatComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('repeat.stopped', globalClock.getTime());
    // Run 'End Routine' code from repeat_3
    repeatIndices = repeatRows;
    repeatRows = [];
    
    // the Routine "repeat" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var total_earned;
var _key_resp_intro_10_allKeys;
var EndComponents;
function EndRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'End' ---
    t = 0;
    EndClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    psychoJS.experiment.addData('End.started', globalClock.getTime());
    // Run 'Begin Routine' code from tally_up
    total_earned = util.round(((counter / num_total) * 8.4), 2);
    
    text_end.setText((("Thank you for completing the experiment! You have earned " + total_earned.toString()) + " dollars in bonus, and we will be in touch shortly. Please press space to complete the experiment and you will be redirected back to Prolific."));
    key_resp_intro_10.keys = undefined;
    key_resp_intro_10.rt = undefined;
    _key_resp_intro_10_allKeys = [];
    // Run 'Begin Routine' code from store_correct
    psychoJS.experiment.addData("total_earned", total_earned);
    psychoJS.experiment.addData("num_accurate", num_accurate);
    psychoJS.experiment.addData("counter", counter);
    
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
    
    if (key_resp_intro_10.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_intro_10.getKeys({keyList: ['space'], waitRelease: false});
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
