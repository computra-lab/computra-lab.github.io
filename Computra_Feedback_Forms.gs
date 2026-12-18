/**
 * Computra feedback forms: builds the end-of-session Google Forms for students and teachers.
 *
 * These forms are step 3 of the Computra feedback method:
 *   1. Give the tester an objective in Computra and watch them try (task cards in the feedback kit).
 *   2. Ask them to think aloud while they work, and take notes on the observer sheet.
 *   3. Only at the end, ask about their experience: these forms.
 *
 * How to use (about 3 minutes):
 *  1. Go to https://script.google.com while signed in to the Google account that should own the forms.
 *  2. Click "New project". Delete the sample code, paste ALL of this file, and click Save.
 *  3. Choose the function "createComputraForms" at the top and click Run.
 *  4. The first time, Google asks for permission: click Review permissions, pick your account,
 *     then Advanced > Go to project (unsafe) > Allow. (It is your own script; it only creates forms.)
 *  5. Open "Execution log" at the bottom. It shows two links for each form:
 *       STUDENT form link  -> share this one with students, and paste it into the site
 *       TEACHER form link  -> share this one with teachers, and paste it into the site
 *       Edit links         -> open these to change the questions later
 *  6. Optional: choose "createObserverForm" and click Run. It makes a form for typing up each
 *     observer sheet (steps 1 and 2), so all your notes end up in one spreadsheet. Keep its link to yourself.
 *  7. Open each form once from the edit link. If Google shows a "Publish" button, click it so the form
 *     accepts responses.
 *
 * ALREADY MADE THE FORMS? Choose "updateMyComputraForms" instead and click Run. It finds your two
 * existing forms (by the links below), clears their questions and rebuilds them with the latest
 * questions, so the links in Computra stay the same. It stops if a form already has real answers,
 * unless you set ALLOW_UPDATE_WITH_RESPONSES to true.
 *
 * The forms are anonymous: they do not collect email addresses and do not ask for names.
 * Testers can type the code you gave them (S01, T01 ...) so answers can be matched to observer notes.
 *
 * Computra © 2026 Jyoshna Reddy. This script: MIT License.
 */

var LABS = ['Pseudocode Studio', 'My algorithm', 'AlgoLens', 'BigO', 'CallStack', 'DataStruct', 'ADT Lab',
  'FSMBuilder', 'LogicForge', 'K-Map Lab', 'CPUSim', 'OS Lab', 'Control Lab', 'NormalForm', 'SQL Lab',
  'ML Lab', 'NetPath'];
// Links of the forms already in Computra (used by updateMyComputraForms).
var STUDENT_LINK = 'https://docs.google.com/forms/d/e/1FAIpQLSdR0aTHrgF1tSv98e0iFVEGd0mHS8UvaBslNO4smhIqD7pLvg/viewform';
var TEACHER_LINK = 'https://docs.google.com/forms/d/e/1FAIpQLSdOepbcrFlf27D47xwQQIZQOrH1Ehp25FQ76siOB0Rclj1Fxw/viewform';
// If the script cannot find a form, paste its EDIT link here (it ends in /edit).
var STUDENT_EDIT_LINK = '';
var TEACHER_EDIT_LINK = '';
var ALLOW_UPDATE_WITH_RESPONSES = false;
var LAB_HELP = 'On the home page the labs are grouped as Programming, Hardware and systems, Data, and Networks.';

var AGREE = ['Strongly disagree', 'Disagree', 'Not sure', 'Agree', 'Strongly agree'];

function createComputraForms() {
  var s = buildStudentForm_(null);
  var t = buildTeacherForm_(null);
  Logger.log('STUDENT form link (share this): ' + s.getPublishedUrl());
  Logger.log('STUDENT form edit link: ' + s.getEditUrl());
  Logger.log('TEACHER form link (share this): ' + t.getPublishedUrl());
  Logger.log('TEACHER form edit link: ' + t.getEditUrl());
  Logger.log('Paste the two share links into Computra: data-form="" on #fbStudent and #fbTeacher in index.html.');
}

function updateMyComputraForms() {
  var s = findForm_(STUDENT_EDIT_LINK, STUDENT_LINK, 'student');
  var t = findForm_(TEACHER_EDIT_LINK, TEACHER_LINK, 'teacher');
  if (!s || !t) return;
  if (!okToClear_(s, 'student') || !okToClear_(t, 'teacher')) return;
  buildStudentForm_(s);
  buildTeacherForm_(t);
  Logger.log('Done. Both forms now have the latest questions. The links are the same, so Computra needs no change.');
  Logger.log('STUDENT form link: ' + s.getPublishedUrl());
  Logger.log('TEACHER form link: ' + t.getPublishedUrl());
}

function createObserverForm() {
  var o = buildObserverForm_();
  Logger.log('OBSERVER form link (for you only): ' + o.getPublishedUrl());
  Logger.log('OBSERVER form edit link: ' + o.getEditUrl());
}

/* ---------- helpers ---------- */
function publishedId_(url) {
  var m = String(url).match(/\/d\/e\/([^\/]+)/);
  return m ? m[1] : '';
}
function findForm_(editLink, link, who) {
  if (editLink) return FormApp.openByUrl(editLink);
  var want = publishedId_(link);
  var files = DriveApp.getFilesByType(MimeType.GOOGLE_FORMS);
  while (files.hasNext()) {
    var file = files.next();
    try {
      var f = FormApp.openById(file.getId());
      if (publishedId_(f.getPublishedUrl()) === want) return f;
    } catch (e) { /* not a form we can open */ }
  }
  Logger.log('Could not find the ' + who + ' form in this Google account. Sign in with the account that made it, ' +
    'or paste its edit link into ' + who.toUpperCase() + '_EDIT_LINK at the top of the script.');
  return null;
}
function okToClear_(f, who) {
  var n = f.getResponses().length;
  if (n > 0 && !ALLOW_UPDATE_WITH_RESPONSES) {
    Logger.log('Stopped: the ' + who + ' form already has ' + n + ' answer(s). Updating removes the old questions, ' +
      'and their answers drop out of the Summary tab. If these are only test answers, delete them (Responses tab, ' +
      'three dots, Delete all responses) and run again, or set ALLOW_UPDATE_WITH_RESPONSES = true.');
    return false;
  }
  return true;
}
function newForm_(title, description, existing) {
  var f = existing || FormApp.create(title);
  if (existing) {
    f.getItems().forEach(function (it) { f.deleteItem(it); });
    f.setTitle(title);
  }
  f.setDescription(description);
  f.setCollectEmail(false);
  f.setLimitOneResponsePerUser(false);   // no sign-in needed
  f.setAllowResponseEdits(false);
  f.setShowLinkToRespondAgain(false);
  f.setProgressBar(true);
  f.setConfirmationMessage('Thank you! Your answers help make Computra better.');
  f.setAcceptingResponses(true);
  try { if (typeof f.setPublished === 'function') f.setPublished(true); } catch (e) { /* publish by hand: see step 6 */ }
  return f;
}
function section_(f, title, first) {
  if (first) f.addSectionHeaderItem().setTitle(title);   // first page: no page break before it
  else f.addPageBreakItem().setTitle(title);
}
function choice_(f, title, options, required, withOther) {
  var q = f.addMultipleChoiceItem().setTitle(title).setChoiceValues(options).setRequired(!!required);
  if (withOther) q.showOtherOption(true);
  return q;
}
function boxes_(f, title, options, required, withOther, atMost) {
  var q = f.addCheckboxItem().setTitle(title).setChoiceValues(options).setRequired(!!required);
  if (withOther) q.showOtherOption(true);
  if (atMost) {
    q.setValidation(FormApp.createCheckboxValidation().setHelpText('Choose up to ' + atMost + '.')
      .requireSelectAtMost(atMost).build());
  }
  return q;
}
function grid_(f, title, rows, required) {
  return f.addGridItem().setTitle(title).setRows(rows).setColumns(AGREE).setRequired(!!required);
}
function scale_(f, title, low, high, required) {
  return f.addScaleItem().setTitle(title).setBounds(1, 5).setLabels(low, high).setRequired(!!required);
}
function para_(f, title) { return f.addParagraphTextItem().setTitle(title); }
function short_(f, title) { return f.addTextItem().setTitle(title); }

/* ---------- Student form: step 3, about 4 minutes ---------- */
function buildStudentForm_(existing) {
  var f = newForm_('Your experience with Computra',
    'Please fill this in after you have used Computra. It takes about 4 minutes. It does not ask for your name or email. ' +
    'There are no right or wrong answers, and honest answers help most.', existing);

  section_(f, 'About you', true);
  short_(f, 'Your tester code, if you were given one (for example S03)');
  choice_(f, 'Which course are you studying?',
    ['CIE IGCSE', 'CIE AS Level', 'CIE A Level', 'IBDP SL', 'IBDP HL'], true, true);
  boxes_(f, 'Which labs did you use today?', LABS, true).setHelpText(LAB_HELP);

  section_(f, 'Your experience');
  scale_(f, 'Overall, how easy was it to do what you set out to do in Computra?', 'Very hard', 'Very easy', true);
  grid_(f, 'How much do you agree?', [
    'I knew what to do first when a lab opened.',
    'I could tell where to change things and where to watch what happened.',
    'The words and instructions were easy to understand.',
    'Watching the computer step by step helped me understand the topic.',
    'The challenges with a Check button told me clearly whether I had understood.',
    'I could use Computra without a teacher helping me.'
  ], true);
  choice_(f, 'Compared with before, how well do you understand the topic now?',
    ['Less well', 'About the same', 'A bit better', 'Much better'], true);
  choice_(f, 'Which lab helped you most?', LABS.concat(['None of them']), false);
  para_(f, 'Which moment was the most confusing, and why? (Say which lab.)');
  para_(f, 'Which moment did you like most?');
  short_(f, 'Give three words that describe how using Computra felt.');
  short_(f, 'If you could change one thing, what would it be?');
  choice_(f, 'Would you use Computra again to practise or revise?', ['Yes', 'Maybe', 'No'], true);
  return f;
}

/* ---------- Teacher form: step 3, about 6 minutes ---------- */
function buildTeacherForm_(existing) {
  var f = newForm_('Computra: teacher experience',
    'Please fill this in after you have used Computra. It takes about 6 minutes and is anonymous. ' +
    'Your answers will shape what I fix and build next for my MAET capstone.', existing);

  section_(f, 'About you', true);
  short_(f, 'Your tester code, if you were given one (for example T02)');
  boxes_(f, 'Which programmes do you teach?', ['CIE Lower Secondary', 'CIE IGCSE', 'CIE AS & A Level', 'IBDP'], true, true);
  choice_(f, 'How many years have you taught computer science?', ['Less than 2', '2–5', '6–10', 'More than 10'], false);
  boxes_(f, 'Which labs did you try?', LABS, true).setHelpText(LAB_HELP);

  section_(f, 'Your experience');
  scale_(f, 'Overall, how easy was it to do what you set out to do in Computra?', 'Very hard', 'Very easy', true);
  grid_(f, 'How much do you agree?', [
    'I could find the lab I needed quickly.',
    'I could get a lab ready to demonstrate in under two minutes.',
    'The content and notation match what I teach.',
    'The challenges and quick checks match the level of my students.',
    'The screen layout (Experiment, Observe and Reflect groups) was clear.',
    'My students could use Computra with little help from me.'
  ], true);
  para_(f, 'Where did you get stuck or slowed down? (Say which lab.)');
  para_(f, 'Did you notice any errors, or anything that does not match your syllabus?');

  section_(f, 'What next');
  boxes_(f, 'Which labs would you use with a class? (choose up to 5)', LABS, false, false, 5).setHelpText(LAB_HELP);
  boxes_(f, 'How would you use Computra in your teaching?', ['Demonstration on a projector or board',
    'Students on their own devices', 'Pairs or groups', 'Homework', 'Revision and exam practice'], false, true);
  boxes_(f, 'Which topic should get a simulator next? (choose up to 3)', [
    'Binary, hexadecimal and two\'s complement', 'Compilers and interpreters', 'Object-oriented programming',
    'Merge sort and quicksort', 'Graphs and graph search', 'Network protocols and layers', 'Encryption',
    'Decision trees and other machine learning'], false, true, 3);
  scale_(f, 'How likely are you to use Computra with a class?', 'Very unlikely', 'Very likely', true);
  para_(f, 'Anything else you would like to tell me?');
  return f;
}

/* ---------- Observer form (optional, for the facilitator only): steps 1 and 2 ---------- */
function buildObserverForm_() {
  var f = newForm_('Computra observer notes (facilitator only)',
    'One response per task. Type up each observer sheet after a session. Do not share this link with testers.');
  f.setConfirmationMessage('Saved. Submit another response for the next task.');
  f.setShowLinkToRespondAgain(true);

  section_(f, 'Tester and task', true);
  short_(f, 'Tester code (for example S03 or T02)').setRequired(true);
  choice_(f, 'Tester', ['Student', 'Teacher'], true);
  choice_(f, 'Task', ['S1 Bubble sort', 'S2 Trace the FOR loop', 'S3 Area function', 'S4 New packet route',
    'S5 No base case', 'S6 Solve a challenge', 'S7 My algorithm tests', 'S8 SQL query',
    'T1 Binary search demo', 'T2 Build a circuit', 'T3 Scheduling demo', 'T4 Write a FUNCTION',
    'T5 Direct link to a lab'], true, true);
  choice_(f, 'Result', ['Done without help', 'Done with a hint', 'Not done'], true);
  short_(f, 'Time taken (minutes)');

  section_(f, 'What you saw and heard');
  para_(f, 'Where did they hesitate or go wrong?');
  para_(f, 'What did they say while thinking aloud? (exact words)');
  boxes_(f, 'How did they seem?', ['Confident', 'Unsure', 'Confused', 'Frustrated', 'Pleased'], false, true);
  choice_(f, 'Did they meet a problem?', ['No', 'Yes, cosmetic (1)', 'Yes, it slowed them down (2)',
    'Yes, it stopped them finishing (3)'], false);
  para_(f, 'Describe the problem and where it happened (lab and screen)');
  return f;
}
