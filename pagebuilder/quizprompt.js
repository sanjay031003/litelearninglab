function toggleQuizIncludeChip(el) {

  const selectedBg = "rgb(49, 67, 96)";     // #314360 in rgb
  const unselectedBg = "rgb(248, 249, 250)"; // #f8f9fa in rgb

  // If unselected → select it
  if (el.style.background === "" || el.style.background === unselectedBg) {
    el.style.background = "#314360";
    el.style.color = "white";
  }
  // If selected → unselect it
  else {
    el.style.background = "#f8f9fa";
    el.style.color = "#314360";
  }
}


function showQuizIncludeAddField() {
  document.getElementById("quizIncludeNewChipField").style.display = "flex";
  document.getElementById("quizIncludeAddBtn").style.display = "none";
}

function addQuizIncludeChip() {
  const val = document.getElementById("quizIncludeNewChipInput").value.trim();
  if (!val) return;

  const chip = document.createElement("div");
  chip.className = "quiz-chip";
  chip.innerText = val;
  chip.onclick = () => toggleQuizIncludeChip(chip);
  chip.style = "padding:8px 16px; font-size:14px; border-radius:20px; border: 1px solid rgba(103, 122, 150, 0.15);background-color: #F8f9fa;color : #314360; cursor:pointer;";

  const container = document.getElementById("quizIncludeChipContainer");
  const addBtn = document.getElementById("quizIncludeAddBtn");

  container.insertBefore(chip, addBtn);

  document.getElementById("quizIncludeNewChipInput").value = "";
  closeQuizIncludeAddField();
}

function closeQuizIncludeAddField() {
  document.getElementById("quizIncludeNewChipField").style.display = "none";
  document.getElementById("quizIncludeAddBtn").style.display = "inline-block";
}

/* Auto close field when clicking outside */
document.addEventListener("click", function(e) {
  const field = document.getElementById("quizIncludeNewChipField");
  const addBtn = document.getElementById("quizIncludeAddBtn");
  const input  = document.getElementById("quizIncludeNewChipInput");

  if (field.style.display === "flex" &&
      input.value.trim() === "" &&
      !field.contains(e.target) &&
      !addBtn.contains(e.target)) 
  {
    closeQuizIncludeAddField();
  }
});

function toggleFeedbackType() {
  const val = document.getElementById("showFeedback").value;
  const dropdown = document.getElementById("feedbackTypeDropdown");

  if (val === "yes") {
    dropdown.disabled = false;
    dropdown.style.opacity = "1";
  } else {
    dropdown.disabled = true;
    dropdown.style.opacity = "0.5";  // slightly faded to show disabled
  }
}

function toggleTimerInputs() {
  const value = document.getElementById("timerSetting").value;
  const block = document.getElementById("timerInputBlock");

  if (value === "overall" || value === "standard" || value === "custom") {
    block.style.display = "flex";   // 🔥 show
  } else {
    block.style.display = "none";   // 🚫 hide
  }
}

function toggleAudienceChip(el) {

  const selectedBg = "rgb(49, 67, 96)"; // #314360 in rgb
  const unselectedBg = "rgb(248, 249, 250)"; // #f8f9fa in rgb

  // If unselected → select it
  if (el.style.background === "" || el.style.background === unselectedBg) {
    el.style.background = "#314360";
    el.style.color = "white";
  }
  // If selected → unselect it
  else {
    el.style.background = "#f8f9fa";
    el.style.color = "#314360";
  }
}


// Show Add Field
function showAddAudienceChipField() {
  document.getElementById("newAudienceChipField").style.display = "flex";

  // Hide the +Add button
  document.getElementById("addAudienceChipBtn").style.display = "none";
}

// Add new chip
function addAudienceChip() {
  const value = document.getElementById("newAudienceChipInput").value.trim();
  if (!value) return;

  const chip = document.createElement("div");
  chip.className = "audienceChip";
  chip.innerText = value;
  chip.onclick = () => toggleAudienceChip(chip);
  chip.style = `
    padding:8px 16px;
    font-size:14px;
    border-radius:20px;
    border: 1px solid rgba(103, 122, 150, 0.15);background-color: #F8f9fa;color : #314360;
    cursor:pointer;
  `;

  const container = document.getElementById("quizAudienceChipContainer");
  const addBtn = document.getElementById("addAudienceChipBtn");

  container.insertBefore(chip, addBtn);

  document.getElementById("newAudienceChipInput").value = "";
  closeAddAudienceChipField();
}

// Close add field if empty when clicking outside
document.addEventListener("click", function (e) {
  const field = document.getElementById("newAudienceChipField");
  const addBtn = document.getElementById("addAudienceChipBtn");
  const input = document.getElementById("newAudienceChipInput");

  if (
    field.style.display === "flex" &&
    input.value.trim() === "" &&
    !field.contains(e.target) &&
    !addBtn.contains(e.target)
  ) {
    closeAddAudienceChipField();
  }
});

function closeAddAudienceChipField() {
  document.getElementById("newAudienceChipField").style.display = "none";
  document.getElementById("addAudienceChipBtn").style.display = "inline-block";
}




function toggleBloomChip(el) {

  const selectedBg = "#314360";    // your selected color
  const unselectedBg = "#f8f9fa";  // your unselected color

  const currentBg = window.getComputedStyle(el).backgroundColor;

  // Convert hex → rgb for comparison
  const selectedRgb = "rgb(49, 67, 96)";
  const unselectedRgb = "rgb(248, 249, 250)";

  // If unselected → select
  if (currentBg === unselectedRgb) {
    el.style.background = selectedBg;
    el.style.color = "white";
  }
  // If selected → unselect
  else {
    el.style.background = unselectedBg;
    el.style.color = "#314360";
  }

  // Collect selected values
  const selectedValues = [];
  document.querySelectorAll(".bloom-chip").forEach(chip => {
    const chipBg = window.getComputedStyle(chip).backgroundColor;
    if (chipBg === selectedRgb) {
      selectedValues.push(chip.getAttribute("data-value"));
    }
  });

  // Save to hidden input
  document.getElementById("bloomObjectiveValue").value = selectedValues.join(",");

}





function handleQuizTypeChange() {
  const type = document.getElementById("quizTypeMain").value;
  const section = document.getElementById("caseStudyTypeSection");
  const regularQuestions = document.getElementById("regularQuestionCountSection");

  if (type === "caseStudy") {
    section.style.display = "flex";  // show case study section
    regularQuestions.style.display = "none"; // hide number of questions section
  } else {
    section.style.display = "none"; // hide case study block
    regularQuestions.style.display = "flex"; // show number of questions section

    // reset case study values when switching back to regular
    document.getElementById("caseStudyDynamicFields").innerHTML = "";
    document.getElementById("caseStudySubType").value = "";
  }

  
  
}


function handleCaseStudySubtype() {
  const subType = document.getElementById("caseStudySubType").value;

  // Hide all blocks
  document.getElementById("block_single_multi").style.display = "none";
  document.getElementById("block_multi_one").style.display = "none";
  document.getElementById("block_multi_multi").style.display = "none";

  // Show relevant block
  if (subType === "single_multi") {
    document.getElementById("block_single_multi").style.display = "flex";
  }
  else if (subType === "multi_one") {
    document.getElementById("block_multi_one").style.display = "flex";
  }
  else if (subType === "multi_multi") {
    document.getElementById("block_multi_multi").style.display = "flex";  // IMPORTANT
  }
  // ⭐ Block BOTH always
  updateNatureDropdownBasedOnCaseStudy();
}






function renumberVisibleLabels() {
  const labels = document.querySelectorAll(".numbered-label");
  let count = 1;

  labels.forEach(label => {
    const wrapper = label.closest("div");

    // Skip hidden rows
    if (!wrapper || wrapper.style.display === "none") return;

    // Get text after number (remove existing numbering)
    const text = label.textContent.replace(/^\d+(\.\d+)*\s*/, "");

    // Apply new numbering
    label.textContent = count + ". " + text;

    count++;
  });
}



function updateNatureDropdownBasedOnCaseStudy() {
  const caseType = document.getElementById("caseStudySubType").value;

  const optIndependent = document.getElementById("opt_independent");
  const optSequential = document.getElementById("opt_sequential");
  const optBoth = document.getElementById("opt_both");

  // RESET all first
  optIndependent.disabled = false;
  optSequential.disabled = false;
  optBoth.disabled = false;

  

  // APPLY RULES
  if (caseType === "single_multi") {
    // Block BOTH only
    optBoth.disabled = true;
  }
  else if (caseType === "multi_one") {
    // Block Sequential and Both
    optSequential.disabled = true;
    optBoth.disabled = true;
  }
  else if (caseType === "multi_multi") {
    // Block Independent and Sequential
    optIndependent.disabled = true;
    optSequential.disabled = true;
  }
}















function handleSourceTypeChange() {
  const type = document.getElementById("sourceInputType").value;
  const pasteBox = document.getElementById("sourcePasteBox");

  if (type === "paste") {
    pasteBox.style.display = "block";
  } else {
    pasteBox.style.display = "none"; // upload = no textarea
  }
}

// Character limit indicator (11000)
document.addEventListener("input", function () {
  const textarea = document.getElementById("sourcePasteTextarea");
  if (!textarea) return;

  const countDisplay = document.getElementById("pasteCharCount");
  const length = textarea.value.length;

  countDisplay.textContent = `${length} / 11000`;

  // ✔ Only change count color — no red border
  if (length >= 11000) {
    countDisplay.style.color = "red";
  } else {
    countDisplay.style.color = "#555";
  }
});
// Character limit for Additional Information (11000)
document.addEventListener("input", function () {
  const textarea = document.getElementById("additionalInfoTextarea");
  if (!textarea) return;

  const countDisplay = document.getElementById("additionalInfoCount");
  const length = textarea.value.trim().length;

  countDisplay.textContent = `${length} / 11000`;

  // ✔ Only counter turns red; textarea border remains normal
  countDisplay.style.color = length >= 11000 ? "red" : "#555";
});



const languageList = [
  "English", "Tamil", "Telugu", "Hindi", "Malayalam", "Kannada",
  "Bengali", "Marathi", "Gujarati", "Punjabi", "Urdu",
  "French", "Spanish", "German", "Arabic",
  "Chinese", "Japanese", "Korean", "Russian"
];

function toggleLanguageDropdown() {
    const dropdown = document.getElementById("languageDropdown");
    dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
    if (dropdown.style.display === "block") showLanguageDropdown(languageList);
}

function showLanguageDropdown(list) {
    const dropdown = document.getElementById("languageDropdown");
    dropdown.innerHTML = "";

    list.forEach(lang => {
        const item = document.createElement("div");
        item.innerText = lang;
        item.style.cssText = `
          padding:8px; 
          cursor:pointer;
          font-size:14px;
        `;
        item.onmouseover = () => item.style.background = "#f0f0f0";
        item.onmouseout  = () => item.style.background = "white";

        item.onclick = () => {
            document.getElementById("languageSearchInput").value = lang;
            dropdown.style.display = "none";
        };

        dropdown.appendChild(item);
    });
}

function filterLanguageOptions() {
    const inputVal = document.getElementById("languageSearchInput").value.toLowerCase();
    const filtered = languageList.filter(lang => lang.toLowerCase().includes(inputVal));
    showLanguageDropdown(filtered);
    document.getElementById("languageDropdown").style.display = "block";
}

document.addEventListener("click", function (e) {
    const input = document.getElementById("languageSearchInput");
    const dropdown = document.getElementById("languageDropdown");

    if (!input.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.style.display = "none";
    }
});


function handleGetPrompt() {
  // 1) Save data from UI into window.promptData
  savePromptData();

  // 2) Generate prompt string
  const output = generateFinalPrompt(window.promptData);

  // 3) Put it in the textarea
 document.getElementById("finalPromptOutput").textContent = output;


  // 4) Show the output section
  showPromptOutput();
}



function hidePromptOnEdit(event) {
  // Do not hide when user interacts with prompt textarea itself
  if (event && event.target.id === "finalPromptOutput") {
    return;
  }

  // Hide prompt output and show placeholder again
  const row = document.getElementById("promptOutputRow");
  const placeholder = document.getElementById("placeholderMessage");

  if (row) row.style.display = "none";
  if (placeholder) placeholder.style.display = "flex";
}



document.addEventListener("DOMContentLoaded", function () {

  const copyBtn = document.getElementById("copySecondaryPromptBtn");
  const outputDiv = document.getElementById("finalPromptOutput");
  const toast = document.getElementById("copyToast");

  if (!copyBtn || !outputDiv || !toast) return;

  copyBtn.addEventListener("click", function () {

    // Get visible text (preserves line breaks)
    const textToCopy = outputDiv.innerText.trim();

    if (!textToCopy) return;

    // Copy to clipboard
    navigator.clipboard.writeText(textToCopy).then(() => {

      // Show toast
      toast.classList.add("show");

      // Hide toast after 2 seconds
      setTimeout(() => {
        toast.classList.remove("show");
      }, 2000);

    }).catch(err => {
      console.error("Copy failed:", err);
    });
  });

});





window.addEventListener("DOMContentLoaded", () => {

  // 1) Whenever user edits anything → hide prompt
  const allFields = document.querySelectorAll(
    "input, select, textarea, .quiz-chip, .audienceChip, .bloom-chip"
  );

  allFields.forEach(el => {
    if (el.id === "finalPromptOutput") return;  // don't bind to prompt box

    el.addEventListener("input", hidePromptOnEdit);
    el.addEventListener("change", hidePromptOnEdit);
    el.addEventListener("click", hidePromptOnEdit);
  });

  // 2) Make the main button work as "Get Prompt"
  const btn = document.getElementById("saveButton");
  if (btn) {
    btn.innerText = "Get Prompt";
    btn.style.background = "#00897B";
    btn.onclick = handleGetPrompt;
  }
});





//------------------------------------------------------
// 1) EMPTY STRUCTURE FOR PROMPT ENGINE
//------------------------------------------------------
const createEmptyPrompt = () => ({
  language: "",
  quizType: "",
  quizInclude: [],
  questionNature: "",
  numberOfQuestions: "",
  shuffle: "",
  showFeedback: "",
  feedbackType: "",
  timerSetting: "",
  timerMinutes: "",
  timerSeconds: "",
  audience: [],
  complexity: "",
  performanceReview: "",
  passingPercentage: "",
  bloomObjective: [],
  sourceType: "",
  pastedContent: "",
  additionalInfo: "",
  // ⭐ NEW FIELDS
  industryType: "",
  userrole: "",

  // ⭐ CASE STUDY NEW FIELDS
  caseStudyType: "",                // (single_multi / multi_one / multi_multi)
  cs_questionCount_single: "",
  cs_caseCount_one: "",
  cs_caseCount_multi: "",
  cs_questionCount_multi: ""
  
});

//------------------------------------------------------
// GLOBAL STORAGE
//------------------------------------------------------
if (!window.promptData) {
  window.promptData = createEmptyPrompt();
}


//------------------------------------------------------
// SAVE FUNCTION
//------------------------------------------------------
function savePromptData() {

  // read chips
  const quizInclude = Array.from(
    document.querySelectorAll("#quizIncludeChipContainer .quiz-chip")
  )
    .filter(el => el.style.background === "rgb(49, 67, 96)")
    .map(el => el.innerText.trim());

  const audience = Array.from(
    document.querySelectorAll("#quizAudienceChipContainer .audienceChip")
  )
    .filter(el => el.style.background === "rgb(49, 67, 96)")
    .map(el => el.innerText.trim());


    const bloomObjective = Array.from(
    document.querySelectorAll("#bloomObjectiveChipContainer .bloom-chip")
  )
  .filter(el => window.getComputedStyle(el).backgroundColor === "rgb(49, 67, 96)")
  .map(el => el.getAttribute("data-value"));




  //------------------------------------------------------
  // SAVE INTO STRUCTURE
  //------------------------------------------------------
  window.promptData = {
    language: document.getElementById("languageSearchInput").value.trim() || "English",
    quizType: document.getElementById("quizTypeMain").value,
    quizInclude,
    questionNature: document.getElementById("questionNature").value,
    numberOfQuestions: document.getElementById("numberOfQuestions").value,
    shuffle: document.getElementById("shuffleSetting").value,
    showFeedback: document.getElementById("showFeedback").value,
    feedbackType: document.getElementById("feedbackTypeDropdown").value,
    timerSetting: document.getElementById("timerSetting").value,
    timerMinutes: document.getElementById("timerMinutesInput").value,
    timerSeconds: document.getElementById("timerSecondsInput").value,
    audience,
    complexity: document.getElementById("complexityDropdown").value,
    performanceReview: document.getElementById("detailedPerformanceDropdown").value,
    passingPercentage: document.getElementById("passingPercentageInput").value,
    bloomObjective,  
    sourceType: document.getElementById("sourceInputType").value,
    pastedContent: document.getElementById("sourcePasteTextarea")?.value || "",
    additionalInfo: document.getElementById("additionalInfoTextarea").value.trim(),
     // ⭐ NEW FIELDS YOU ADDED
    industryType: document.getElementById("industryType").value.trim(),
    userrole: document.getElementById("userTypeInput").value.trim(),

    // ⭐ CASE STUDY FIELDS
    caseStudyType: document.getElementById("caseStudySubType").value,

    // Blocks (may not exist depending on type)
    cs_questionCount_single: document.getElementById("cs_questionCount_single")?.value || "",
    cs_caseCount_one: document.getElementById("cs_caseCount_one")?.value || "",
    cs_caseCount_multi: document.getElementById("cs_caseCount_multi")?.value || "",
    cs_questionCount_multi: document.getElementById("cs_questionCount_multi")?.value || ""
  };

console.log("🔥 SAVED DATA:", window.promptData);
  //------------------------------------------------------
  // 🔥 POPUP AFTER SAVING
  //------------------------------------------------------
}




document.getElementById("excelDownloadBtn")
        .addEventListener("click", downloadExcelBasedOnType, true);


function downloadExcelBasedOnType() {
  const type = document.getElementById("quizTypeMain").value;

  let fileUrl = "";
  let downloadName = "";

  if (type === "regular") {
    fileUrl = "regular.xlsx";
    downloadName = "RegularTemplate.xlsx";
  } else {
    fileUrl = "casestudy.xlsx";
    downloadName = "CaseStudyTemplate.xlsx";
  }

  const a = document.createElement("a");
  a.href = fileUrl;
  a.download = downloadName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}




// --- 1) INITIAL STATE ---
document.getElementById("promptOutputRow").style.display = "none";


// --- 2) SHOW PROMPT OUTPUT WHEN USER CLICKS GET PROMPT ---
function showPromptOutput() {
    document.getElementById("promptOutputRow").style.display = "flex";
    document.getElementById("placeholderMessage").style.display = "none";

}







const DISPLAY_MAP = {
  quizType: {
    regular: "Regular Quiz",
    case: "Case Study Quiz"
  },

  quizInclude: {
    single: "Single Correct Answer",
    multiple: "Multiple Correct Answer",
    fill: "Fill-in-the-blanks",
    case: "Case Study"
  },

  questionNature_regular: {
    independent: "Independent questions (Each question should be written as an independent quiz question. The questions must not depend on each other).",
    sequential: "Sequential question (we can proceed with the second question only after completing the first question. It’s a sequence of Follow-up questions).",
    both: "Both Independent and Sequential (a few case Quiz with Independent questions and some Quiz with Sequential questions)."
  },

  // --- CASE STUDY ---
  questionNature_case: {
    independent: "Independent question (each question need to be related main scenario in case study but the questions need not be directly related to other questions.).",
    sequential: "Sequential question (we can proceed with the second question only after completing the first question. It’s a sequence of Follow-up questions).",
    both: "Both Independent and Sequential (a few case studies with Independent questions and some case studies with Sequential questions)."
  },


  feedbackType: {
    correctIncorrect: "Correct & Incorrect feedback (explaining why the choice is correct and explaining why the choice is incorrect ).",
    specificEach: "Specific feedback for each choice(explaining why the particular choice is correct or incorrect. Need feedback for each correct answer (justification on that is correct) and each incorrect answer choice (why that is incorrect)."
  },

  timerSetting: {
    overall: "Overall timer",
    standard: "Standard time per question",
    custom: "Custom time per question",
    na: "No timer"
  },

  complexity: {
    simple: "Simple",
    medium: "Medium",
    complex: "Complex",
    mixed: "Mixed difficulty"
  },

  performanceReview: {
    yes: "Yes",
    no: "No"
  },

  shuffle: {
    none: "No shuffle",
    options: "Shuffle options only",
    questions: "Shuffle questions only",
    both: "Shuffle both"
  },

 bloomObjective: {
  remember: 'Questions have to be of Bloom’s Taxonomy Level "Remember" aiming to check the learner’s ability to recall.',
  understand: 'Questions have to be of Bloom’s Taxonomy Level "Understand" aiming to check the learner’s ability to explain.',
  apply: 'Questions have to be of Bloom’s Taxonomy Level "Apply" aiming to check the learner’s ability to use information.',
  analyze: 'Questions have to be of Bloom’s Taxonomy Level "Analyze" aiming to check the learner’s ability to examine and compare.',
  evaluate: 'Questions have to be of Bloom’s Taxonomy Level "Evaluate" aiming to check the learner’s ability to assess or justify.',
  create: 'Questions have to be of Bloom’s Taxonomy Level "Create" aiming to check the learner’s ability to make or design.'
},

  caseStudySubType: {

    single_multi: "Case Study Quiz with Single Case Study - Multiple Questions",
    multi_one: "Case Study Quiz with Multiple Case Studies – One question for each Case Study",
    multi_multi: "Case Study with Multiple Case Studies - Multiple Questions"
  }
};



function display(type, value, data = null) {

  // 🔥 Special handling for questionNature
  if (type === "questionNature") {
    if (data && data.quizType === "caseStudy") {
      return DISPLAY_MAP.questionNature_case?.[value] || value;
    } else {
      return DISPLAY_MAP.questionNature_regular?.[value] || value;
    }
  }

  // default for all other fields
  return DISPLAY_MAP[type]?.[value] || value;
}



function generateFinalPrompt(data) {
  let startLine = "";
if (data.quizType === "regular") {
  if (data.sourceType === "upload") {
    startLine =
      "Based on the attached file and using the provided Excel template structure, create a quiz according to the following specifications.\n";
  } else if (data.sourceType === "paste") {
    startLine =
      "Based on the above pasted content and using the provided Excel template structure, create a quiz according to the following specifications.\n";
  }
}


else if (data.quizType === "caseStudy") {
    // ⭐ CASE STUDY TEMPLATE
    if (data.sourceType === "upload") {
        startLine =
          "Based on the attached file and using the provided Excel template structure, create a Case Study style quiz to make learning interesting for learners according to the following specifications.\n";
    } 
    else if (data.sourceType === "paste") {
        startLine =
          "Based on the above pasted content and using the provided Excel template structure, create a case study according to the following specifications.\n";
    }
}


  // Convert quizInclude chips (single, multiple, fill...)
  const readableQuizInclude = data.quizInclude
    .map(val => display("quizInclude", val.toLowerCase()))
    .join(", ");

    let pastedBlock = "";
if (data.sourceType === "paste" && data.pastedContent.trim() !== "") {
  pastedBlock = `"${data.pastedContent.trim()}"\n`;
}


// === CONDITIONAL REMOVALS ===

// 1. Timer Section
let timerLine = "";
if (data.timerSetting && data.timerSetting !== "none" && data.timerSetting !== "notApplicable") {
  timerLine = `Timer Settings: ${display("timerSetting", data.timerSetting)} — ${data.timerMinutes} minutes ${data.timerSeconds} seconds\n`;
}

// 2. Shuffle Section
let shuffleLine = "";
if (data.shuffle && data.shuffle !== "none" && data.shuffle !== "no") {
  shuffleLine = `Shuffling Options: ${display("shuffle", data.shuffle)}\n`;
}

// 3. Complexity Section (skip if "Select")
let complexityLine = "";
if (data.complexity && data.complexity.toLowerCase() !== "select") {
  complexityLine = `Complexity Level: ${display("complexity", data.complexity)}\n`;
}


// 4. Passing Percentage Section (remove if empty)
let passingLine = "";
if (data.passingPercentage && data.passingPercentage.trim() !== "") {
  passingLine = `Passing Percentage: ${data.passingPercentage}%\n`;
}

let industryLine = "";
if (data.industryType && data.industryType.trim() !== "") {
  industryLine = `Industry Type: ${data.industryType}\n`;
}
let userRoleLine = "";
if (data.userrole && data.userrole.trim() !== "") {
  userRoleLine = `User Role: ${data.userrole}\n`;
}



// ⭐ FINAL BLOOM OBJECTIVE SENTENCE BUILD
let bloomLine = "";
if (data.bloomObjective && data.bloomObjective.length > 0) {

    // Convert chip values → full sentences
    const mapped = data.bloomObjective.map(item => {
        return DISPLAY_MAP.bloomObjective[item.trim().toLowerCase()];
    });

    // Extract text after the word: Questions have to be of Bloom’s Taxonomy Level
    const extractCore = (sentence) => {
        return sentence.replace(/^Questions have to be of Bloom’s Taxonomy Level/i, "").trim();
    };

    // Remove trailing period if exists
    const clean = (txt) => txt.replace(/\.$/, "");

    let finalSentence = "";

    if (mapped.length === 1) {
        // Single = keep full sentence with period
        finalSentence = mapped[0];
    } 
    else {
        // FIRST item full sentence WITHOUT DOT
        let first = clean(mapped[0]);

        // REMAINING: only the part after the taxonomy level, each cleaned
        let restParts = mapped.slice(1).map(x => {
            let core = extractCore(x);  
            core = clean(core);
            return core;
        });

        // JOIN REST using AND ALSO
        let joinedRest = restParts.join(" and also ");

        // FINAL COMBINED SENTENCE
        finalSentence = `${first} and also ${joinedRest}.`;
    }

    bloomLine = `Objective (Bloom’s Taxonomy): ${finalSentence}\n`;
}




// ⭐ CASE STUDY dynamic lines
let csSingleLine = "";
if (data.cs_questionCount_single && data.cs_questionCount_single.trim() !== "") {
  csSingleLine = `Number of Questions : ${data.cs_questionCount_single}\n`;
}

let csOneLine = "";
if (data.cs_caseCount_one && data.cs_caseCount_one.trim() !== "") {
  csOneLine = `Number of Case Studies : ${data.cs_caseCount_one}\n`;
}

let csMultiCaseLine = "";
if (data.cs_caseCount_multi && data.cs_caseCount_multi.trim() !== "") {
  csMultiCaseLine = `Number of Case Studies : ${data.cs_caseCount_multi}\n`;
}

let csMultiQuestionLine = "";
if (data.cs_questionCount_multi && data.cs_questionCount_multi.trim() !== "") {
  csMultiQuestionLine = `Number of Questions : ${data.cs_questionCount_multi}\n`;
}






 // =======================================================================================
  // 🔥🔥 CASE STUDY MODE TEMPLATE (NEW) — USED WHEN USER SELECTS Quiz Type = caseStudy 🔥🔥
  // =======================================================================================

  if (data.quizType === "caseStudy") {

    // Display-friendly case study type name
    const caseStudyTypeLabel =
      DISPLAY_MAP.caseStudySubType[data.caseStudyType] || data.caseStudyType;

    // Determine total questions dynamically
    let totalQs = 0;

    if (data.caseStudyType === "single_multi") {
      totalQs = Number(data.cs_questionCount_single || 0);
    } else if (data.caseStudyType === "multi_one") {
      totalQs = Number(data.cs_caseCount_one || 0);
    } else if (data.caseStudyType === "multi_multi") {
      totalQs =
        Number(data.cs_caseCount_multi || 0) *
        Number(data.cs_questionCount_multi || 0);
    }

    return `
Prompt Engine Output:

${pastedBlock}${startLine}

Quiz Configuration
Type of Quiz: ${caseStudyTypeLabel}
${csSingleLine}${csOneLine}${csMultiCaseLine}${csMultiQuestionLine}Type of Questions Included: ${readableQuizInclude}
Nature of Questions: ${display("questionNature", data.questionNature, data)}
Show Feedback: ${data.showFeedback}
Type of Feedback: ${display("feedbackType", data.feedbackType)}
${shuffleLine}Target Audience: ${data.audience.join(", ")}
${industryLine}${userRoleLine}Detailed Performance Review: ${data.performanceReview}
${bloomLine}Language Preference: ${data.language}
Additional Instructions: ${data.additionalInfo}

Output Format (Excel-Style Table)

Use the Quiz Title as the Excel file name.
Follow the same column structure as per the attached Excel in the Excel output file as well.

Column        Content
A             Title
B             Scenario
C             Question
D             option 1
E             option 2
F             option 3
G             option 4
H             Feedback 1
I             Feedback 2
J             Feedback 3
K             Feedback 4
L             Correct Answer
M             Question Type (Independent, Sequential,)
N             shuffle Type (no shuffle, shuffle questions, shuffle options, shuffle both)




Create one row per question:
…continue until all ${totalQs} questions are generated.

Important:
• Output must strictly follow Excel-friendly formatting exactly as shown.
• Do not add any explanations or commentary outside the table.
• Use the provided Excel template structure for column order and consistency.
• Ensure each question aligns with the selected complexity and Bloom's Level.
• Shuffle the correct answer position internally before generating output.
• If you add more answer options, create additional columns in the template based on the number of options. For example, if there are 4 options and the feedback type is specific for each option, add the needed columns using the same column naming pattern. If there are 6 options, create the extra columns accordingly, keeping the same names for consistency.
• If the feedback type is ‘Correct & Incorrect,’ enter the Correct Feedback in the Feedback 1 column and the Incorrect Feedback in the Feedback 2 column respectively.
• In the Correct Answer column, write only the correct option.
• If the question has only ONE correct answer, just write that single correct answer option. Example: If option B is correct, write: B.
• If the question has MORE THAN ONE correct answer, write all correct option letters separated by commas. Example: If C and A are correct, write: C,a.




Final Instruction:
Return the final result ONLY in Excel- format.
`;
  }


  return `
Prompt Engine Output:

${pastedBlock}
${startLine}

Quiz Configuration
Type of Quiz: ${display("quizType", data.quizType)}
Type of Questions Included: ${readableQuizInclude}
Nature of Questions: ${display("questionNature", data.questionNature, data)}
Number of Questions: ${data.numberOfQuestions}
Show Feedback: ${data.showFeedback}
Type of Feedback: ${display("feedbackType", data.feedbackType)}
${timerLine}Target Audience: ${data.audience.join(", ")}
${complexityLine}${industryLine}${userRoleLine}Additional Instructions: ${data.additionalInfo}
Detailed Performance Review: ${data.performanceReview}
${passingLine}${bloomLine}Language Preference: ${data.language}
${shuffleLine}



Output Format (Excel-Style Table)

Use the Quiz Title as the Excel file name.
Follow the same column structure as the Excel template provided to the user.

Column        Content
A             Title
B             Question
C             option 1
D             option 2
E             option 3
F             option 4
G             Feedback 1
H             Feedback 2
I             Feedback 3
J             Feedback 4
K             Correct Answer
L             Question Type (Independent, Sequential,)



Create one row per question:
Row 1 → Question 1
Row 2 → Question 2
Row 3 → Question 3
…continue until all ${data.numberOfQuestions} questions are generated.

Important:
• Output must strictly follow Excel-friendly formatting exactly as shown.
• Do not add any explanations or commentary outside the table.
• Use the provided Excel template structure for column order and consistency.
• Ensure each question aligns with the selected complexity and Bloom objective.
• Shuffle the correct answer position internally before generating output.
• If you add more answer options, create additional columns in the template based on the number of options. For example, if there are 4 options and the feedback type is specific for each option, add the needed columns using the same column naming pattern. If there are 6 options, create the extra columns accordingly, keeping the same names for consistency.
• If the feedback type is ‘Correct & Incorrect,’ enter the Correct Feedback in the Feedback 1 column and the Incorrect Feedback in the Feedback 2 column respectively.
• In the Correct Answer column, write only the correct option.
• If the question has only ONE correct answer, just write that single correct answer option. Example: If option B is correct, write: B
• If the question has MORE THAN ONE correct answer, write all correct option letters separated by commas. Example: If C and A are correct, write: C,a



Final Instruction:
Return the final result ONLY in Excel- format.
`;
}
