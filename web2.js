// ==========================================================
//  DIGITAL ATTENDANCE SYSTEM  -  script.js
//  Part 1: Logic gates and circuits
//  Part 2: Data (students, subjects, saving)
//  Part 3: Screens (login, teacher, student)
// ==========================================================
 
 
// ---------- PART 1: DIGITAL LOGIC ----------
 
// Basic gates (inputs and outputs are 0 or 1)
function AND(a, b)  { return (a === 1 && b === 1) ? 1 : 0; }
function OR(a, b)   { return (a === 1 || b === 1) ? 1 : 0; }
function NOT(a)     { return a === 1 ? 0 : 1; }
function XOR(a, b)  { return a !== b ? 1 : 0; }
function XNOR(a, b) { return a === b ? 1 : 0; }
 
// Turn a number into binary text, for example toBinary(5, 4) gives "0101"
function toBinary(number, length) {
  let text = number.toString(2);
  while (text.length < length) {
    text = "0" + text;
  }
  return text;
}
 
// Full adder: adds 3 bits and gives a sum bit and a carry bit
function fullAdder(a, b, carryIn) {
  const sum = XOR(XOR(a, b), carryIn);
  const carryOut = OR(AND(a, b), AND(carryIn, XOR(a, b)));
  return { sum: sum, carryOut: carryOut };
}
 
// Ripple-carry adder: adds two numbers using a full adder for each bit
function addNumbers(x, y) {
  const a = toBinary(x, 10);
  const b = toBinary(y, 10);
  let carry = 0;
  let result = "";
  for (let i = 9; i >= 0; i--) {
    const step = fullAdder(Number(a[i]), Number(b[i]), carry);
    result = step.sum + result;
    carry = step.carryOut;
  }
  return parseInt(result, 2);
}
 
// Equality checker: XNOR every bit, then AND all the answers together
function checkEqual(x, y, length) {
  const a = toBinary(x, length);
  const b = toBinary(y, length);
  let allMatch = 1;
  for (let i = 0; i < length; i++) {
    const match = XNOR(Number(a[i]), Number(b[i]));
    allMatch = AND(allMatch, match);
  }
  return allMatch;
}
 
// Comparator: is x greater than or equal to y? (checks from the left bit)
function greaterOrEqual(x, y) {
  const a = toBinary(x, 10);
  const b = toBinary(y, 10);
  for (let i = 0; i < 10; i++) {
    if (a[i] !== b[i]) {
      return a[i] > b[i] ? 1 : 0;
    }
  }
  return 1;
}
 
// Counter: adds 1 for every student who is present (1)
function countPresent(bitList) {
  let count = 0;
  for (let i = 0; i < bitList.length; i++) {
    if (bitList[i] === 1) {
      count = addNumbers(count, 1);
    }
  }
  return count;
}
 
// ---------- PART 2: DATA ----------
 
const students = [
  { prn: "126B1B067", roll: "067", name: "Bhakti Yogesh Pardeshi" },
  { prn: "126B1B068", roll: "068", name: "Ghatule Atharv Chandrash" },
  { prn: "126B1B069", roll: "069", name: "Krutika Gopal Bajaj" },
  { prn: "126B1B070", roll: "070", name: "Vaishnavi Dattatraya Dudh" },
  { prn: "126B1B071", roll: "071", name: "Sharan Rajendra Patil" },
  { prn: "126B1B072", roll: "072", name: "Aryan Sandesh Tungikar" },
  { prn: "126B1B073", roll: "073", name: "Shivam Shankar Waghmare" },
  { prn: "126B1B075", roll: "075", name: "Sarthak Jayvantrao Vaidya" },
  { prn: "126B1B076", roll: "076", name: "Arya Umesh Naik" },
  { prn: "126B1B077", roll: "077", name: "Aryan Pradeep Tarate" },
  { prn: "126B1B078", roll: "078", name: "Arush Jayadrath Gaikwad" },
  { prn: "126B1B079", roll: "079", name: "Asmita Ramchandra Gangur" },
  { prn: "126B1B080", roll: "080", name: "Rohan Bhupendra Shinde" },
  { prn: "126B1B081", roll: "081", name: "Rohit Vikas Shinde" },
  { prn: "126B1B082", roll: "082", name: "Krishna Babasaheb Karale" },
  { prn: "126B1B083", roll: "083", name: "Anujdilip Saste" },
  { prn: "126B1B084", roll: "084", name: "Shravani Prashant Bagade" },
  { prn: "126B1B085", roll: "085", name: "Gayatri Vijay Netake" },
  { prn: "126B1B086", roll: "086", name: "Sharayu Bapusaheb Gunde" },
  { prn: "126B1B087", roll: "087", name: "Aryan Dilip Patil" },
  { prn: "126B1B088", roll: "088", name: "Shrinish Manoj Jahagirdar" },
  { prn: "126B1B089", roll: "089", name: "Parshva Vijay Patil" },
  { prn: "126B1B090", roll: "090", name: "Parth Ravindra Dhotre" },
  { prn: "126B1B091", roll: "091", name: "Prayag Tanaji Mrigal" }
];
const subjects = ["Digital Electronics", "Mathematics", "Physics", "Programming"];
 
const TEACHER_ID = 100;
const TEACHER_PIN = 9999;
 
function todayText() { return new Date().toISOString().slice(0, 10); }
 
// Start the replacement roster with no attendance from the previous class list.
function makeDemoData() {
  const records = {};
  for (const subject of subjects) {
    records[subject] = {};
  }
  return { records: records };
}
 
function loadData() {
  try {
    const saved = localStorage.getItem("attendance_data");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.rosterVersion === 2 && parsed.records) { return parsed; }
    }
    // Remove data saved for the old roster instead of assigning it to new students.
    localStorage.removeItem("attendance_data");
  } catch (error) { /* storage not available */ }
  return makeDemoData();
}
 
function saveData() {
  try { localStorage.setItem("attendance_data", JSON.stringify({ rosterVersion: 2, records: data.records })); } catch (error) { /* ignore */ }
}
 
let data = loadData();
 
// Present and total classes for one student, per subject and overall
function getStats(studentIndex) {
  let totalPresent = 0;
  let totalClasses = 0;
  const perSubject = [];
  for (const subject of subjects) {
    let present = 0;
    let classes = 0;
    const days = data.records[subject] || {};
    for (const date in days) {
      classes = addNumbers(classes, 1);
      if (days[date][studentIndex] === 1) { present = addNumbers(present, 1); }
    }
    totalPresent = addNumbers(totalPresent, present);
    totalClasses = addNumbers(totalClasses, classes);
    perSubject.push({ subject: subject, present: present, classes: classes });
  }
  // Eligible when present x 4 >= classes x 3  (same as 75% or more)
  const eligible = totalClasses > 0 && greaterOrEqual(totalPresent * 4, totalClasses * 3) === 1 ? 1 : 0;
  return { perSubject: perSubject, present: totalPresent, classes: totalClasses, eligible: eligible };
}
 
function percent(present, classes) {
  if (classes === 0) { return 0; }
  return Math.round(present * 100 / classes);
}
 
function safe(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
 
 
// ---------- PART 3: SCREENS ----------
 
const app = document.getElementById("app");
let currentRole = "student";   // role chosen on the login page
let user = null;               // who is logged in
let currentTab = "";
let charts = [];
 
// teacher's current selection
let pickedSubject = subjects[0];
let pickedDate = todayText();
let pickedBits = null;
let alreadySaved = false;
 
function clearCharts() {
  for (const chart of charts) { chart.destroy(); }
  charts = [];
}
 
function drawPie(canvasId, present, classes) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) { return; }
  if (typeof Chart === "undefined") {
    canvas.parentNode.innerHTML = '<p class="muted">Chart library did not load. Please check your internet.</p>';
    return;
  }
  const styles = getComputedStyle(document.documentElement);
  Chart.defaults.color = styles.getPropertyValue("--ink").trim();
  const chart = new Chart(canvas, {
    type: "pie",
    data: {
      labels: ["Present", "Absent"],
      datasets: [{
        data: [present, classes - present],
        backgroundColor: ["#2E8B57", "#D1495B"],
        borderColor: styles.getPropertyValue("--card").trim(),
        borderWidth: 2
      }]
    },
    options: { maintainAspectRatio: false, plugins: { legend: { position: "bottom" } } }
  });
  charts.push(chart);
}
 
 
// ----- Login screen -----
 
function showLogin(message) {
  clearCharts();
  const isTeacher = currentRole === "teacher";
  app.innerHTML =
    '<div class="hero">' +
      '<p class="eyebrow">Smart classroom tool</p>' +
      '<h1>Digital Attendance System</h1>' +
      '<p class="tagline">Teachers mark attendance with simple switches. Students see their progress in clear pie charts.</p>' +
      '<div class="chips"><span class="chip">Live counter</span><span class="chip">75% checker</span><span class="chip">Pie charts</span></div>' +
    '</div>' +
    '<div class="grid">' +
      '<div class="card login"><h2>Welcome back</h2>' +
        '<div class="seg2">' +
          '<button id="roleStudent" aria-pressed="' + !isTeacher + '">Student</button>' +
          '<button id="roleTeacher" aria-pressed="' + isTeacher + '">Teacher</button>' +
        '</div>' +
        '<label for="idBox">' + (isTeacher ? "Teacher ID" : "Student PRN") + '</label>' +
        '<input id="idBox" autocomplete="off" autocapitalize="characters">' +
        '<label for="pinBox">' + (isTeacher ? "PIN" : "Password (roll number)") + '</label>' +
        '<input id="pinBox" type="password" inputmode="numeric" autocomplete="off">' +
        '<p class="err" id="message">' + (message || "") + '</p>' +
        '<button class="pri" id="loginButton">Log in</button>' +
      '</div>' +
      '<div class="card"><h2>Demo logins</h2>' +
        '<p><b>Teacher:</b> ID 100, PIN 9999</p>' +
        '<p><b>Student login:</b> use the PRN as the ID and the last three digits as the password (for example, 067).</p>' +
        '<p class="muted">Attendance records are saved in this browser.</p>' +
        '<button id="resetButton">Reset attendance data</button>' +
      '</div>' +
    '</div>';
 
  document.getElementById("roleStudent").onclick = function () { currentRole = "student"; showLogin(); };
  document.getElementById("roleTeacher").onclick = function () { currentRole = "teacher"; showLogin(); };
  document.getElementById("loginButton").onclick = tryLogin;
  document.getElementById("pinBox").onkeydown = function (event) { if (event.key === "Enter") { tryLogin(); } };
  document.getElementById("resetButton").onclick = function () {
    data = makeDemoData();
    saveData();
    document.getElementById("message").innerHTML = '<span class="good">Demo data has been reset.</span>';
  };
}
 
function tryLogin() {
  const isTeacher = currentRole === "teacher";
  const typedId = document.getElementById("idBox").value.trim().toUpperCase();
  const typedPin = document.getElementById("pinBox").value.trim();
  let studentIndex = -1;
  let passed = false;

  if (isTeacher) {
    const numericId = parseInt(typedId, 10);
    const numericPin = parseInt(typedPin, 10);
    if (!/^\d+$/.test(typedId) || !/^\d+$/.test(typedPin) || numericId > 255 || numericPin > 16383) {
      showLogin("Please enter a number for teacher ID and PIN.");
      return;
    }
    passed = AND(checkEqual(numericId, TEACHER_ID, 8), checkEqual(numericPin, TEACHER_PIN, 14)) === 1;
  } else {
    studentIndex = students.findIndex(function (student) { return student.prn === typedId; });
    passed = studentIndex !== -1 && typedPin === students[studentIndex].roll;
  }

  if (!passed) {
    showLogin("ID or PIN is wrong. See the demo logins.");
    return;
  }
 
  if (isTeacher) {
    user = { role: "teacher" };
    currentTab = "mark";
  } else {
    user = { role: "student", index: studentIndex };
    currentTab = "dash";
  }
  pickedBits = null;
  showApp();
}
 
 
// ----- Main frame with tabs -----
 
function showApp() {
  clearCharts();
  const isTeacher = user.role === "teacher";
  let tabs = [["dash", "My attendance"]];
  if (isTeacher) { tabs = [["mark", "Mark attendance"], ["summary", "Class summary"]]; }
 
  let tabHtml = "";
  for (const tab of tabs) {
    tabHtml += '<button data-tab="' + tab[0] + '" aria-pressed="' + (currentTab === tab[0]) + '">' + tab[1] + "</button>";
  }
 
  app.innerHTML =
    '<div class="top"><div>' +
      '<h1>' + (isTeacher ? "Teacher panel" : safe(students[user.index].name)) + '</h1>' +
      '<span class="muted">' + (isTeacher ? "Mark and review attendance" : "PRN " + students[user.index].prn + " · Roll number " + students[user.index].roll) + '</span>' +
    '</div><button id="logoutButton">Log out</button></div>' +
    '<div class="tabs">' + tabHtml + '</div><div id="view"></div>';
 
  document.getElementById("logoutButton").onclick = function () { user = null; showLogin(); };
  const tabButtons = app.querySelectorAll("[data-tab]");
  for (const button of tabButtons) {
    button.onclick = function () { currentTab = button.dataset.tab; showApp(); };
  }
 
  if (currentTab === "mark") { showMark(); }
  if (currentTab === "summary") { showSummary(); }
  if (currentTab === "dash") { showDashboard(); }
}
 
function viewBox() { return document.getElementById("view"); }
 
 
// ----- Teacher: mark attendance -----
 
function loadPickedBits() {
  const saved = (data.records[pickedSubject] || {})[pickedDate];
  if (saved) {
    pickedBits = saved.slice();
    alreadySaved = true;
  } else {
    pickedBits = students.map(function () { return 0; });
    alreadySaved = false;
  }
}
 
function showMark() {
  if (pickedBits === null) { loadPickedBits(); }
  const presentCount = countPresent(pickedBits);
 
  let subjectOptions = "";
  for (const s of subjects) {
    subjectOptions += "<option" + (s === pickedSubject ? " selected" : "") + ">" + s + "</option>";
  }
  let switches = "";
  for (let i = 0; i < students.length; i++) {
    switches += '<button class="sw" data-i="' + i + '" aria-pressed="' + (pickedBits[i] === 1) + '">' +
                '<span class="knob"></span><span>' + students[i].roll + ". " + safe(students[i].name) + "</span>" +
                "<small>" + pickedBits[i] + "</small></button>";
  }
 
  viewBox().innerHTML =
    '<div class="card"><div class="grid">' +
      '<div><label for="subjectBox">Subject</label><select id="subjectBox">' + subjectOptions + '</select></div>' +
      '<div><label for="dateBox">Date</label><input type="date" id="dateBox" value="' + pickedDate + '" max="' + todayText() + '"></div>' +
    '</div><p class="muted" style="margin-top:10px">' +
      (alreadySaved ? "A saved record exists for this class. Saving will replace it." : "No record saved for this class yet.") +
    '</p></div>' +
    '<div class="card"><h2>Students (switch on = present = 1)</h2>' +
      '<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px">' + switches + '</div>' +
      '<div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">' +
        '<button id="allPresent">Mark all present</button><button id="allAbsent">Mark all absent</button></div></div>' +
    '<div class="card"><h3>Present students</h3><p><b>' + presentCount + ' of ' + students.length + '</b> students marked present.</p></div>' +
    '<button class="pri" id="saveButton">Save attendance</button> <span id="note" class="good"></span>';
 
  document.getElementById("subjectBox").onchange = function (e) { pickedSubject = e.target.value; loadPickedBits(); showMark(); };
  document.getElementById("dateBox").onchange = function (e) {
    if (e.target.value) { pickedDate = e.target.value; loadPickedBits(); showMark(); }
  };
  const switchButtons = viewBox().querySelectorAll(".sw");
  for (const button of switchButtons) {
    button.onclick = function () {
      const i = Number(button.dataset.i);
      pickedBits[i] = pickedBits[i] === 1 ? 0 : 1;
      showMark();
    };
  }
  document.getElementById("allPresent").onclick = function () { pickedBits = students.map(function () { return 1; }); showMark(); };
  document.getElementById("allAbsent").onclick = function () { pickedBits = students.map(function () { return 0; }); showMark(); };
  document.getElementById("saveButton").onclick = function () {
    if (!data.records[pickedSubject]) { data.records[pickedSubject] = {}; }
    data.records[pickedSubject][pickedDate] = pickedBits.slice();
    saveData();
    alreadySaved = true;
    showMark();
    document.getElementById("note").textContent = "Saved " + pickedSubject + " for " + pickedDate + ".";
  };
}
 
 
// ----- Teacher: class summary -----
 
function showSummary() {
  let rows = "";
  let csv = "Roll,Name,Present,Total,Percent,Status\n";
  for (let i = 0; i < students.length; i++) {
    const s = getStats(i);
    const status = s.eligible === 1 ? "Eligible" : "Shortage";
    rows += "<tr><td>" + students[i].roll + "</td><td>" + safe(students[i].name) + "</td><td>" + s.present + "</td><td>" + s.classes +
            "</td><td>" + percent(s.present, s.classes) + '%</td><td><span class="badge ' + (s.eligible === 1 ? "ok" : "bad") + '">' + status + "</span></td></tr>";
    csv += students[i].roll + "," + students[i].name + "," + s.present + "," + s.classes + "," + percent(s.present, s.classes) + "," + status + "\n";
  }
 
  viewBox().innerHTML =
    '<div class="card"><h2>All subjects combined</h2><div class="scroll"><table>' +
      "<tr><th>Roll</th><th>Name</th><th>Present</th><th>Total</th><th>Percent</th><th>75% check</th></tr>" + rows +
    '</table></div></div>' +
    '<div class="card"><h3>CSV (copy into Excel or Sheets)</h3>' +
      '<textarea id="csvBox" readonly>' + safe(csv) + '</textarea>' +
      '<button id="selectButton" style="margin-top:8px">Select all</button></div>';
 
  document.getElementById("selectButton").onclick = function () {
    const box = document.getElementById("csvBox");
    box.focus();
    box.select();
  };
}
 
 
// ----- Student: dashboard with pie charts -----
 
function showDashboard() {
  const index = user.index;
  const s = getStats(index);
  let subjectCards = "";
  for (let k = 0; k < s.perSubject.length; k++) {
    const item = s.perSubject[k];
    subjectCards += '<div class="card"><h3>' + item.subject + "</h3>";
    if (item.classes > 0) {
      subjectCards += '<div class="pie s"><canvas id="subjectPie' + k + '"></canvas></div>' +
                      '<p class="muted">' + item.present + " of " + item.classes + " classes · " + percent(item.present, item.classes) + "%</p>";
    } else {
      subjectCards += '<p class="muted">No classes yet.</p>';
    }
    subjectCards += "</div>";
  }
 
  // list of recent classes
  let history = [];
  for (const subject of subjects) {
    const days = data.records[subject] || {};
    for (const date in days) {
      history.push({ date: date, subject: subject, present: days[date][index] });
    }
  }
  history.sort(function (a, b) { return b.date.localeCompare(a.date); });
  let historyRows = "";
  for (const row of history.slice(0, 15)) {
    historyRows += "<tr><td>" + row.date + "</td><td>" + row.subject + '</td><td><span class="badge ' + (row.present === 1 ? "ok" : "bad") + '">' +
                   (row.present === 1 ? "Present" : "Absent") + "</span></td></tr>";
  }
  if (historyRows === "") { historyRows = '<tr><td colspan="3" class="muted">Nothing recorded yet.</td></tr>'; }
 
  viewBox().innerHTML =
    '<div class="grid">' +
      '<div class="card"><h2>Overall attendance</h2>' +
        (s.classes > 0 ? '<div class="pie"><canvas id="mainPie"></canvas></div>' : '<p class="muted">No classes have been recorded yet.</p>') +
      '</div>' +
      '<div class="card"><div class="pct">' + percent(s.present, s.classes) + '%</div>' +
        '<p class="muted">' + s.present + " present out of " + s.classes + " classes</p>" +
        '<p><span class="badge ' + (s.eligible === 1 ? "ok" : "bad") + '">' + (s.eligible === 1 ? "Eligible" : "Shortage") + '</span> <span class="muted">needs 75%</span></p>' +
      "</div>" +
    "</div>" +
    "<h2>By subject</h2><div class=\"grid\">" + subjectCards + "</div>" +
    '<div class="card"><h2>Recent classes</h2><div class="scroll"><table><tr><th>Date</th><th>Subject</th><th>Status</th></tr>' + historyRows + "</table></div></div>";
 
  if (s.classes > 0) { drawPie("mainPie", s.present, s.classes); }
  for (let k = 0; k < s.perSubject.length; k++) {
    if (s.perSubject[k].classes > 0) { drawPie("subjectPie" + k, s.perSubject[k].present, s.perSubject[k].classes); }
  }
}
 
 
// Start the app
showLogin();
 
