// === PART A: DARK MODE, POMODORO TIMER & EXPANDED QUESTION BANK ===

// 1. Dark Mode Toggle (saved in localStorage)
const themeBtn = document.getElementById("theme-toggle-btn");
if (localStorage.getItem("studyHubDark") === "true") {
  document.body.classList.add("dark-mode");
  themeBtn.textContent = "☀️ Light";
}
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  themeBtn.textContent = isDark ? "☀️ Light" : "🌙 Dark";
  localStorage.setItem("studyHubDark", isDark);
});

// 2. Pomodoro Focus Timer
let timeLeft = 25 * 60;
let timerInterval = null;
const timerDisplay = document.getElementById("timer-display");
const startBtn = document.getElementById("start-timer-btn");

function updateTimerDisplay() {
  const m = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const s = String(timeLeft % 60).padStart(2, "0");
  timerDisplay.textContent = m + ":" + s;
}

startBtn.addEventListener("click", () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    startBtn.textContent = "Start";
  } else {
    startBtn.textContent = "Pause";
    timerInterval = setInterval(() => {
      if (timeLeft > 0) {
        timeLeft--;
        updateTimerDisplay();
      } else {
        clearInterval(timerInterval);
        alert("25-minute focus session complete! +50 XP!");
      }
    }, 1000);
  }
});

document.getElementById("reset-timer-btn").addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  timeLeft = 25 * 60;
  startBtn.textContent = "Start";
  updateTimerDisplay();
});

// 3. Expanded Quero (Chapters 1–53) + English + History Question Bank
const defaultQuestions = [
  { subject: "Programming", lesson: "Lesson 1: Intro to Programming", question: "What does console.log() do in JavaScript?", choices: ["Prints values to the developer console for testing", "Changes CSS colors", "Deletes a variable permanently", "Creates an HTML button"], correctIndex: 0 },
  { subject: "Programming", lesson: "Lesson 1: Intro to Programming", question: "What does commenting out a line of code with // do?", choices: ["Makes code run faster", "Skips running that line without deleting it", "Turns text bold", "Saves the file automatically"], correctIndex: 1 },
  { subject: "Programming", lesson: "Lesson 2: Calculations & Strings", question: "What does console.log('5 + 3') output when wrapped in quotes?", choices: ["8", "5 + 3", "Error", "undefined"], correctIndex: 1 },
  { subject: "Programming", lesson: "Lesson 3: Variables", question: "What is the difference between declaring and assigning a variable?", choices: ["Declaring creates it (let x;); assigning gives it a value (x = 5;)", "They mean the exact same thing", "Assigning deletes it; declaring prints it", "Declaring only works for numbers"], correctIndex: 0 },
  { subject: "Programming", lesson: "Lessons 5–7: Conditionals", question: "In an if / else if / else chain, how many blocks can run?", choices: ["All of them", "At most ONE — the first condition that evaluates to true", "Always two", "None without a loop"], correctIndex: 1 },
  { subject: "Programming", lesson: "Lessons 5–7: Conditionals", question: "What does 5 === '5' evaluate to in JavaScript?", choices: ["true", "false", "5", "Error"], correctIndex: 1 },
  { subject: "Programming", lesson: "Lesson 9: Logical Operators", question: "When does the && (AND) operator return true?", choices: ["When at least one side is true", "ONLY when BOTH sides are true", "When both sides are false", "Always"], correctIndex: 1 },
  { subject: "Programming", lesson: "Lessons 10 & 49: Loops", question: "What is the difference between break and continue inside a loop?", choices: ["break exits the loop completely; continue skips only the current turn", "They do the exact same thing", "continue stops the program; break pauses 1 second", "break only works in HTML"], correctIndex: 0 },
  { subject: "Programming", lesson: "Chapters 12–13: Functions", question: "What does the return keyword do inside a function?", choices: ["Sends a value back from the function and stops its execution", "Refreshes the browser tab", "Creates a CSS border", "Repeats the function 10 times"], correctIndex: 0 },
  { subject: "Programming", lesson: "Chapter 16: Arrays (1)", question: "What is the index number of the FIRST element in a JavaScript array?", choices: ["1", "0", "-1", "first"], correctIndex: 1 },
  { subject: "Programming", lesson: "Chapters 18 & 44: HTML", question: "Which HTML tag connects an external style.css file to index.html?", choices: ["script src='style.css'", "link rel='stylesheet' href='style.css'", "css href='style.css'", "style src='style.css'"], correctIndex: 1 },
  { subject: "Programming", lesson: "Chapters 19 & 35: CSS", question: "Which CSS property adds space INSIDE an element's border?", choices: ["margin", "padding", "gap", "border-radius"], correctIndex: 1 },
  { subject: "Programming", lesson: "Chapter 23: Functions (3)", question: "What is local scope for a variable declared inside a function?", choices: ["It works anywhere on the internet", "It only exists and can only be accessed inside that function", "It saves to localStorage automatically", "It cannot hold numbers"], correctIndex: 1 },
  { subject: "Programming", lesson: "Chapter 32: Flowchart", question: "In a standard flowchart, what does a diamond shape represent?", choices: ["Start or End", "A decision / condition (True/False branch)", "Printing output", "A CSS file"], correctIndex: 1 },
  { subject: "Programming", lesson: "Chapter 37: Switch Statements", question: "What happens if you forget break; inside a switch case?", choices: ["JavaScript crashes", "Execution falls through and runs the next case too", "It skips the entire program", "It resets variables to 0"], correctIndex: 1 },
  { subject: "Programming", lesson: "Chapter 38: Modulo", question: "What does 17 % 5 evaluate to?", choices: ["3", "2", "12", "5"], correctIndex: 1 },
  { subject: "Programming", lesson: "Chapter 40: const", question: "What happens if you try to reassign a variable declared with const?", choices: ["It updates normally", "JavaScript throws a TypeError because const cannot be reassigned", "It turns into an array", "It deletes the variable"], correctIndex: 1 },
  { subject: "Programming", lesson: "Chapter 42: CSS (3)", question: "Which CSS property rounds the corners of a button or card?", choices: ["corner-style", "border-radius", "box-round", "margin-radius"], correctIndex: 1 },
  { subject: "Programming", lesson: "Chapter 50: Arrays (3)", question: "What does ['HTML', 'CSS', 'JS'].indexOf('CSS') return?", choices: ["0", "1", "2", "true"], correctIndex: 1 },
  { subject: "Programming", lesson: "Chapter 52: Array Operations (1)", question: "Which method reverses the order of elements in an array?", choices: [".flip()", ".reverse()", ".backwards()", ".invert()"], correctIndex: 1 },
  { subject: "Programming", lesson: "Chapter 53: Array Operations (2)", question: "Which array method adds a new item to the END of an array?", choices: [".unshift()", ".push()", ".pop()", ".shift()"], correctIndex: 1 },
  { subject: "Programming", lesson: "Chapter 53: Array Operations (2)", question: "Which array method removes the FIRST item from an array?", choices: [".pop()", ".shift()", ".unshift()", ".reverse()"], correctIndex: 1 },
  { subject: "English", lesson: "Academic Writing", question: "What is a thesis statement in an essay?", choices: ["The final concluding sentence", "The main argument or central claim of the essay in the introduction", "A bibliography", "A transition word"], correctIndex: 1 },
  { subject: "English", lesson: "Literary Devices", question: "What is the difference between a simile and a metaphor?", choices: ["A simile compares using 'like' or 'as'; a metaphor states one thing IS another", "A metaphor uses 'like' or 'as'; a simile never compares", "They are identical", "Similes only appear in non-fiction"], correctIndex: 0 },
  { subject: "History", lesson: "Historical Thinking", question: "What is a primary source in history?", choices: ["A modern textbook summary", "A firsthand record created during the era studied (e.g., letters, treaties)", "A later encyclopedia article", "A fictional movie"], correctIndex: 1 },
  { subject: "History", lesson: "Historical Context", question: "Why is historical context important when analyzing an event?", choices: ["It explains the political, social, and economic conditions surrounding the event", "It replaces evidence", "It only applies to modern tech", "It gives the page number"], correctIndex: 0 },
  ,
  // === EXTRA PROGRAMMING QUESTIONS (QUERO CHAPTERS 1–53) ===
  { subject: "Programming", lesson: "Lesson 1: Intro", question: "What is a program?", choices: ["A complete set of step-by-step instructions telling a computer how to solve a task", "A monitor screen", "A Wi-Fi router", "A website URL"], correctIndex: 0 },
  { subject: "Programming", lesson: "Lesson 2: Strings", question: "What is string concatenation in JavaScript?", choices: ["Joining two or more text strings together using +", "Dividing two numbers", "Deleting text from HTML", "Changing font size"], correctIndex: 0 },
  { subject: "Programming", lesson: "Lesson 3: Variables", question: "Which variable name follows proper JavaScript camelCase rules?", choices: ["my first score", "2ndScore", "myFirstScore", "let"], correctIndex: 2 },
  { subject: "Programming", lesson: "Lesson 6: Comparison", question: "What does !== check in JavaScript?", choices: ["Strict inequality (different value OR different data type)", "Exact equality", "Addition", "String length"], correctIndex: 0 },
  { subject: "Programming", lesson: "Lesson 9: Logical Operators", question: "When does the || (OR) operator return true?", choices: ["ONLY when both sides are true", "When AT LEAST ONE side is true", "When both sides are false", "Never"], correctIndex: 1 },
  { subject: "Programming", lesson: "Lesson 9: Logical Operators", question: "What does !(10 > 5) evaluate to?", choices: ["true", "false", "10", "5"], correctIndex: 1 },
  { subject: "Programming", lesson: "Lesson 10: Loops", question: "What does the increment operator i++ do?", choices: ["Adds 1 to i", "Subtracts 1 from i", "Multiplies i by 2", "Resets i to 0"], correctIndex: 0 },
  { subject: "Programming", lesson: "Lesson 10: Loops", question: "How many times does for (let i = 0; i < 4; i++) run?", choices: ["3 times", "4 times (i = 0, 1, 2, 3)", "5 times", "0 times"], correctIndex: 1 },
  { subject: "Programming", lesson: "Chapter 13: Functions (2)", question: "If function add(a, b) { return a + b; }, what does add(4, 6) return?", choices: ["46", "10", "'a + b'", "undefined"], correctIndex: 1 },
  { subject: "Programming", lesson: "Chapter 15: Data Types", question: "What does '10' + 5 evaluate to in JavaScript?", choices: ["15", "'105' (string concatenation)", "5", "Error"], correctIndex: 1 },
  { subject: "Programming", lesson: "Chapter 16: Arrays", question: "Given let fruits = ['apple', 'banana', 'mango']; what is fruits[2]?", choices: ["'apple'", "'banana'", "'mango'", "undefined"], correctIndex: 2 },
  { subject: "Programming", lesson: "Chapter 18: HTML (1)", question: "Which HTML tag creates the largest main heading?", choices: ["<h6>", "<head>", "<h1>", "<p>"], correctIndex: 2 },
  { subject: "Programming", lesson: "Chapter 18: HTML (1)", question: "Which attribute tells an <img> tag which image file to display?", choices: ["href", "alt", "src", "link"], correctIndex: 2 },
  { subject: "Programming", lesson: "Chapter 19: CSS (1)", question: "How do you select an HTML element with class='card' in CSS?", choices: ["#card", ".card", "card", "*card"], correctIndex: 1 },
  { subject: "Programming", lesson: "Chapter 22: While Loops", question: "What causes an infinite loop in a while loop?", choices: ["Forgetting to update the counter so the condition never becomes false", "Using const", "Writing a comment", "Adding padding in CSS"], correctIndex: 0 },
  { subject: "Programming", lesson: "Chapter 25: Array Loops", question: "Which condition safely loops through every item of an array named list?", choices: ["i <= list.length", "i < list.length", "i > list.length", "i === list.length"], correctIndex: 1 },
  { subject: "Programming", lesson: "Chapter 28: Objects", question: "How do you access the 'grade' property of student = { name: 'Abira', grade: 11 }?", choices: ["student(grade)", "student.grade", "student->grade", "grade.student"], correctIndex: 1 },
  { subject: "Programming", lesson: "Chapter 34: HTML (2)", question: "Which HTML tag creates a bulleted (unordered) list?", choices: ["<ol>", "<ul>", "<li>", "<list>"], correctIndex: 1 },
  { subject: "Programming", lesson: "Chapter 35: CSS (2)", question: "Which CSS property adds space OUTSIDE an element's border?", choices: ["padding", "border", "margin", "outline"], correctIndex: 2 },
  { subject: "Programming", lesson: "Chapter 42: CSS (3)", question: "What does display: flex; do on a container?", choices: ["Hides all elements", "Arranges child elements side-by-side in a flexible row or column", "Makes text bold", "Deletes borders"], correctIndex: 1 },
  { subject: "Programming", lesson: "Chapter 46: for...of", question: "What does a for (const item of list) loop do?", choices: ["Loops directly through every value inside an array without index numbers", "Loops backwards", "Deletes items", "Sorts alphabetically"], correctIndex: 0 },
  { subject: "Programming", lesson: "Chapter 50: Arrays (3)", question: "What does .indexOf() return if an item is NOT found in the array?", choices: ["0", "false", "-1", "null"], correctIndex: 2 },
  { subject: "Programming", lesson: "Chapter 52: Array Operations (1)", question: "What does ['a', 'b', 'c'].join('-') return?", choices: ["['a-b-c']", "'a-b-c'", "'abc'", "3"], correctIndex: 1 },
  { subject: "Programming", lesson: "Chapter 53: Array Operations (2)", question: "Which array method removes the LAST item from an array?", choices: [".shift()", ".pop()", ".delete()", ".cut()"], correctIndex: 1 },
  { subject: "Programming", lesson: "Chapter 53: Array Operations (2)", question: "Which array method adds a new item to the BEGINNING of an array?", choices: [".push()", ".unshift()", ".prepend()", ".start()"], correctIndex: 1 },

  // === EXTRA ENGLISH QUESTIONS (WRITING, RHETORIC & READING) ===
  { subject: "English", lesson: "Paragraph Structure", question: "What is the role of a topic sentence in a body paragraph?", choices: ["To introduce the main idea of that specific paragraph", "To list all sources cited", "To end the entire essay", "To replace the thesis statement"], correctIndex: 0 },
  { subject: "English", lesson: "Rhetorical Appeals", question: "Which rhetorical appeal relies on logic, facts, and evidence?", choices: ["Ethos", "Pathos", "Logos", "Hyperbole"], correctIndex: 2 },
  { subject: "English", lesson: "Rhetorical Appeals", question: "Which rhetorical appeal connects with the audience's emotions?", choices: ["Logos", "Pathos", "Ethos", "Syntax"], correctIndex: 1 },
  { subject: "English", lesson: "Literary Devices", question: "What is personification?", choices: ["Giving human qualities or actions to non-human objects or ideas", "Repeating consonant sounds", "Exaggerating for comedic effect", "Comparing two things with 'like'"], correctIndex: 0 },
  { subject: "English", lesson: "Essay Transitions", question: "Which transition word best introduces a contrasting idea?", choices: ["Furthermore", "However", "Similarly", "For example"], correctIndex: 1 },
  { subject: "English", lesson: "Critical Reading", question: "What does the word 'tone' refer to in a passage?", choices: ["The author's attitude toward the subject or audience", "The font size of the text", "The number of paragraphs", "The dictionary definition of a word"], correctIndex: 0 },

  // === EXTRA HISTORY QUESTIONS (HISTORICAL THINKING & WORLD/REGIONAL CONTEXT) ===
  { subject: "History", lesson: "Historical Evidence", question: "What is a secondary source in history?", choices: ["An analysis or interpretation created later by historians using primary sources", "A diary written during the event", "An original treaty", "A photograph taken at the scene"], correctIndex: 0 },
  { subject: "History", lesson: "Historical Analysis", question: "What does 'corroboration' mean when studying historical documents?", choices: ["Comparing multiple sources to check where they agree or disagree", "Ignoring sources that disagree", "Memorizing dates only", "Translating a text word for word"], correctIndex: 0 },
  { subject: "History", lesson: "Cause & Effect", question: "What is the difference between a short-term trigger and a long-term cause?", choices: ["A trigger sparks an immediate event; long-term causes build up over years or decades", "They mean the exact same thing", "Triggers only happen in economics", "Long-term causes happen after the event"], correctIndex: 0 },
  { subject: "History", lesson: "Ancient & Regional History", question: "Why was the Nile River vital to the rise of Ancient Egyptian civilization?", choices: ["Annual flooding deposited fertile silt for agriculture and provided a transport highway", "It blocked all trade with neighbors", "It prevented farming", "It was made of salt water"], correctIndex: 0 },
  { subject: "History", lesson: "Trade & Cultural Exchange", question: "How did Red Sea and Indian Ocean trade networks connect the Horn of Africa and Egypt?", choices: ["Through maritime exchange of goods, ideas, and languages across coastal ports", "They had no contact until the 20th century", "Only through air travel", "By closing all ports to merchants"], correctIndex: 0 },
  { subject: "History", lesson: "Historical Bias", question: "Why should historians evaluate a source's point of view (POV)?", choices: ["To understand how the author's background and purpose shaped what they recorded", "To prove every source is completely false", "To skip reading the document", "To count how many pages it has"], correctIndex: 0 }
];

// === PART B: SHUFFLE, QUIZ ENGINE, FLASHCARDS & TRILINGUAL GLOSSARY ===
let customQuestions = JSON.parse(localStorage.getItem("studyHubCustomQuiz")) || [
  { subject: "Custom", lesson: "My Custom Cards", question: "Click '+ Add Custom Question' below to create your own quiz or flashcard!", choices: ["Saved automatically in your browser!", "Deleted on refresh", "Requires a paid account", "Offline only"], correctIndex: 0 }
];

let activeMode = "quiz", activeSubject = "Programming", currentIndex = 0, answeredCurrent = false;
let currentList = defaultQuestions.filter(item => item.subject === "Programming");

let streak = Number(localStorage.getItem("studyHubStreak")) || 0;
let xp = Number(localStorage.getItem("studyHubXP")) || 0;
const streakEl = document.getElementById("streak-count"), xpEl = document.getElementById("xp-count");
streakEl.textContent = streak; xpEl.textContent = xp;

function loadSubjectList() {
  currentList = activeSubject === "Custom"
    ? [...customQuestions]
    : defaultQuestions.filter(item => item.subject === activeSubject);
  currentIndex = 0;
  renderArena();
}

function renderArena() {
  const item = currentList[currentIndex % currentList.length];
  answeredCurrent = false;

  document.getElementById("card-lesson-tag").textContent = item.lesson;
  document.getElementById("card-counter").textContent = ((currentIndex % currentList.length) + 1) + " / " + currentList.length;
  document.getElementById("question-text").textContent = item.question;

  const choicesGrid = document.getElementById("quiz-choices");
  const feedbackEl = document.getElementById("quiz-feedback");
  const ansBox = document.getElementById("flashcard-answer-box");
  const flipBtn = document.getElementById("flip-btn");
  const nextBtn = document.getElementById("next-btn");

  feedbackEl.textContent = "";
  ansBox.classList.add("hidden");

  if (activeMode === "quiz") {
    choicesGrid.classList.remove("hidden");
    flipBtn.classList.add("hidden");
    nextBtn.textContent = "Next →";
    choicesGrid.innerHTML = "";

    ["A", "B", "C", "D"].forEach((ltr, idx) => {
      const btn = document.createElement("button");
      btn.className = "choice-btn";
      btn.textContent = ltr + ". " + item.choices[idx];
      btn.addEventListener("click", () => {
        if (answeredCurrent) return;
        answeredCurrent = true;
        const all = choicesGrid.querySelectorAll(".choice-btn");
        all.forEach(b => (b.disabled = true));
        if (idx === item.correctIndex) {
          btn.classList.add("correct");
          feedbackEl.style.color = "#15803d";
          feedbackEl.textContent = "✅ Correct! +10 XP";
          streak++; xp += 10;
        } else {
          btn.classList.add("wrong");
          all[item.correctIndex].classList.add("correct");
          feedbackEl.style.color = "#b91c1c";
          feedbackEl.textContent = "❌ Answer: " + item.choices[item.correctIndex];
          streak = 0;
        }
        localStorage.setItem("studyHubStreak", streak);
        localStorage.setItem("studyHubXP", xp);
        streakEl.textContent = streak; xpEl.textContent = xp;
      });
      choicesGrid.appendChild(btn);
    });
  } else {
    choicesGrid.classList.add("hidden");
    flipBtn.classList.remove("hidden");
    nextBtn.textContent = "Next Card →";
    document.getElementById("flashcard-answer-text").textContent = item.choices[item.correctIndex];
  }
}

const modeQuizBtn = document.getElementById("mode-quiz-btn"), modeCardBtn = document.getElementById("mode-card-btn");
modeQuizBtn.addEventListener("click", () => { activeMode = "quiz"; modeQuizBtn.classList.add("active"); modeCardBtn.classList.remove("active"); renderArena(); });
modeCardBtn.addEventListener("click", () => { activeMode = "flashcard"; modeCardBtn.classList.add("active"); modeQuizBtn.classList.remove("active"); renderArena(); });

document.getElementById("flip-btn").addEventListener("click", () => document.getElementById("flashcard-answer-box").classList.toggle("hidden"));
document.getElementById("next-btn").addEventListener("click", () => { currentIndex++; renderArena(); });

// Shuffle Questions Button
document.getElementById("shuffle-btn").addEventListener("click", () => {
  currentList.sort(() => Math.random() - 0.5);
  currentIndex = 0;
  renderArena();
});

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    activeSubject = tab.dataset.subject;
    loadSubjectList();
  });
});

const addForm = document.getElementById("add-card-form");
document.getElementById("toggle-add-btn").addEventListener("click", () => addForm.classList.toggle("hidden"));
addForm.addEventListener("submit", e => {
  e.preventDefault();
  customQuestions.push({
    subject: "Custom", lesson: "My Custom Cards",
    question: document.getElementById("new-question").value.trim(),
    choices: [
      document.getElementById("new-answer").value.trim(),
      document.getElementById("wrong-1").value.trim() || "None of the above",
      document.getElementById("wrong-2").value.trim() || "Syntax Error",
      document.getElementById("wrong-3").value.trim() || "Undefined"
    ],
    correctIndex: 0
  });
  localStorage.setItem("studyHubCustomQuiz", JSON.stringify(customQuestions));
  addForm.reset();
  addForm.classList.add("hidden");
  document.querySelector('[data-subject="Custom"]').click();
});

loadSubjectList();

// 4. Multilingual Glossary
const glossary = [
  { en: "Algorithm", ar: "خوارزمية", so: "Hab-raac xisaabeed" },
  { en: "Variable", ar: "متغير", so: "Doorsoome" },
  { en: "Function", ar: "دالة", so: "Shaqo / Hawl" },
  { en: "Loop", ar: "حلقة تكرارية", so: "Wareeg" },
  { en: "Array", ar: "مصفوفة", so: "Taxane / Liis" },
  { en: "Database", ar: "قاعدة بيانات", so: "Kaydka xogta" },
  { en: "Browser", ar: "متصفح", so: "Daalacade" },
  { en: "Code / Programming", ar: "برمجة", so: "Barnaamij-samayn" },
  { en: "Policy / Debate", ar: "سياسة / مناظرة", so: "Siyaasad / Dood" },
  { en: "Community", ar: "مجتمع", so: "Bulsho" }
];

const glossaryBody = document.getElementById("glossary-body");
function renderGlossary(filterText = "") {
  glossaryBody.innerHTML = "";
  const q = filterText.toLowerCase();
  glossary.filter(item => item.en.toLowerCase().includes(q) || item.ar.includes(q) || item.so.toLowerCase().includes(q))
    .forEach(item => {
      const tr = document.createElement("tr");
      const td1 = document.createElement("td"); td1.textContent = item.en; td1.style.fontWeight = "700";
      const td2 = document.createElement("td"); td2.textContent = item.ar;
      const td3 = document.createElement("td"); td3.textContent = item.so;
      const td4 = document.createElement("td");
      const b1 = document.createElement("button"); b1.className = "tool-btn"; b1.textContent = "🔊";
      b1.addEventListener("click", () => speechSynthesis.speak(new SpeechSynthesisUtterance(item.en)));
      const b2 = document.createElement("button"); b2.className = "tool-btn"; b2.textContent = "📋";
      b2.addEventListener("click", () => { navigator.clipboard.writeText(item.en + " - " + item.ar + " - " + item.so); alert("Copied: " + item.en); });
      td4.append(b1, b2);
      tr.append(td1, td2, td3, td4);
      glossaryBody.appendChild(tr);
    });
}
document.getElementById("glossary-search").addEventListener("input", e => renderGlossary(e.target.value));
renderGlossary();
