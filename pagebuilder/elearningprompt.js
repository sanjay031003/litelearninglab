let currentTabIndex = 0;  // 0 = Tab1, 1 = Tab2, 2 = Tab3

const tabButtons = document.querySelectorAll(".tab-button");
const tabPages = document.querySelectorAll(".tab-page");
const prevBtn = document.getElementById("prevTabBtn");
const nextBtn = document.getElementById("nextTabBtn");

function showTab(index) {
    tabPages.forEach((page, i) => {
        page.style.display = i === index ? "block" : "none";
    });

    tabButtons.forEach((btn, i) => {
        if (i === index) btn.classList.add("active-tab");
        else btn.classList.remove("active-tab");
    });

    currentTabIndex = index;

    const getPromptBtn = document.getElementById("getPromptBtn");
    const nextTabBtn = document.getElementById("nextTabBtn");

    // Show Prompt button only on last tab (Tab 3 = index 2)
    getPromptBtn.style.display = index === 2 ? "inline-block" : "none";

    // Hide Next button on last tab
    nextTabBtn.style.display = (index === tabPages.length - 1) ? "none" : "inline-block";

    // ⭐ NEW: Reset scroll to top when switching tabs
    const scrollContainer = document.getElementById("scroll");
    if (scrollContainer) scrollContainer.scrollTop = 0;
}


// ⭐ CLICK ON TAB HEADER
tabButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => showTab(index));
});

// ⭐ PREVIOUS BUTTON
prevBtn.addEventListener("click", () => {
    if (currentTabIndex > 0) {
        showTab(currentTabIndex - 1);
    }
});

// ⭐ NEXT BUTTON
nextBtn.addEventListener("click", () => {
    if (currentTabIndex < tabPages.length - 1) {
        showTab(currentTabIndex + 1);
    }
});

// ⭐ Default load first tab
showTab(0);





const languageList = [
  "English", "Tamil", "Telugu", "Hindi", "Malayalam", "Kannada",
  "Bengali", "Marathi", "Gujarati", "Punjabi", "Urdu",
  "French", "Spanish", "German", "Arabic",
  "Chinese", "Japanese", "Korean", "Russian"
];

function toggleLangBoxDropdown() {
    const dropdown = document.getElementById("langBoxDropdown");
    dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
    if (dropdown.style.display === "block") showLangBoxDropdown(languageList);
}

function showLangBoxDropdown(list) {
    const dropdown = document.getElementById("langBoxDropdown");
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
            document.getElementById("langBoxSearchInput").value = lang;
            dropdown.style.display = "none";
        };

        dropdown.appendChild(item);
    });
}

function filterLangBoxOptions() {
    const inputVal = document.getElementById("langBoxSearchInput").value.toLowerCase();
    const filtered = languageList.filter(lang => lang.toLowerCase().includes(inputVal));
    showLangBoxDropdown(filtered);
    document.getElementById("langBoxDropdown").style.display = "block";
}

document.addEventListener("click", function (e) {
    const input = document.getElementById("langBoxSearchInput");
    const dropdown = document.getElementById("langBoxDropdown");

    if (!input.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.style.display = "none";
    }
});



// SECONDARY LANGUAGE DROPDOWN

function toggleLangBox2Dropdown() {
    const dropdown = document.getElementById("langBox2Dropdown");
    dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
    if (dropdown.style.display === "block") showLangBox2Dropdown(languageList);
}

function showLangBox2Dropdown(list) {
    const dropdown = document.getElementById("langBox2Dropdown");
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
            document.getElementById("langBox2SearchInput").value = lang;
            dropdown.style.display = "none";
        };

        dropdown.appendChild(item);
    });
}

function filterLangBox2Options() {
    const inputVal = document.getElementById("langBox2SearchInput").value.toLowerCase();
    const filtered = languageList.filter(lang => lang.toLowerCase().includes(inputVal));
    showLangBox2Dropdown(filtered);
    document.getElementById("langBox2Dropdown").style.display = "block";
}

document.addEventListener("click", function (e) {
    const input = document.getElementById("langBox2SearchInput");
    const dropdown = document.getElementById("langBox2Dropdown");

    if (!input.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.style.display = "none";
    }
});




const selectedBg = "#314360";
const unselectedBg = "#F8f9fa";

function toggleTargetAudienceChip(el) {

  const isSelected = el.getAttribute("data-selected") === "true";

  if (!isSelected) {
    el.style.background = selectedBg;
    el.style.color = "white";

    // Add tick if not exists
    if (!el.querySelector(".chip-tick")) {
      const tick = document.createElement("span");
      tick.className = "chip-tick";
      tick.innerHTML = "✔"; // You can replace with an SVG later
      tick.style = "margin-right:6px; font-size:12px;";
      el.prepend(tick);
    }

    el.setAttribute("data-selected", "true");
  } else {
    el.style.background = unselectedBg;
    el.style.color = "#314360";

    // Remove tick
    const tick = el.querySelector(".chip-tick");
    if (tick) tick.remove();

    el.setAttribute("data-selected", "false");
  }
}

function showTargetAudienceAddField() {
  document.getElementById("targetAudienceNewChipField").style.display = "flex";
  document.getElementById("targetAudienceAddBtn").style.display = "none";
}

function addTargetAudienceChip() {
  const val = document.getElementById("targetAudienceNewChipInput").value.trim();
  if (!val) return;

  const chip = document.createElement("div");
  chip.className = "target-chip";

  chip.style = `
    padding:8px 16px;
    display:flex;
    align-items:center;
    font-size:14px;
    border-radius:20px; 
    border:1px solid rgba(103,122,150,0.15);
    background-color:${selectedBg};
    color:white;
    cursor:pointer;
    margin-right:6px;
  `;

  chip.setAttribute("data-selected", "true");

  // Add tick icon by default for the new chip
  const tick = document.createElement("span");
  tick.className = "chip-tick";
  tick.innerHTML = "✔";
  tick.style = "margin-right:6px; font-size:12px;";
  chip.appendChild(tick);

  const textNode = document.createElement("span");
  textNode.innerText = val;
  chip.appendChild(textNode);

  chip.onclick = () => toggleTargetAudienceChip(chip);

  const container = document.getElementById("targetAudienceChipContainer");
  const addBtn = document.getElementById("targetAudienceAddBtn");

  container.insertBefore(chip, addBtn);

  document.getElementById("targetAudienceNewChipInput").value = "";
  closeTargetAudienceAddField();
}




function selectContentDepthChip(selectedChip) {
    const chips = document.querySelectorAll('#contentDepthChipContainer div');

    // Check if the clicked chip is already selected
    const isAlreadySelected = selectedChip.getAttribute("data-selected") === "true";

    // If it's already selected → unselect all and clear value
    if (isAlreadySelected) {
        chips.forEach(chip => {
            chip.style.backgroundColor = '#F8f9fa';
            chip.style.color = '#314360';
            chip.setAttribute("data-selected", "false");

            const tick = chip.querySelector('.chip-tick');
            if (tick) tick.remove();
        });

        window.selectedContentDepth = ""; // no selection
        return;
    }

    // Otherwise: unselect all first
    chips.forEach(chip => {
        chip.style.backgroundColor = '#F8f9fa';
        chip.style.color = '#314360';
        chip.setAttribute("data-selected", "false");

        const tick = chip.querySelector('.chip-tick');
        if (tick) tick.remove();
    });

    // Select the clicked one
    selectedChip.style.backgroundColor = '#314360';
    selectedChip.style.color = 'white';
    selectedChip.setAttribute("data-selected", "true");

    const tickSpan = document.createElement('span');
    tickSpan.className = 'chip-tick';
    tickSpan.innerHTML = '✓';
    tickSpan.style = 'margin-right:6px; font-size:14px;';
    selectedChip.prepend(tickSpan);

    window.selectedContentDepth = selectedChip.innerText.trim();
}


function selectExperienceChip(selectedChip) {
  const chips = document.querySelectorAll('#experienceLevelChipContainer div');

  // Check if clicked chip is already selected
  const isAlreadySelected = selectedChip.getAttribute("data-selected") === "true";

  // If already selected → unselect all and clear global value
  if (isAlreadySelected) {
    chips.forEach(chip => {
      chip.style.backgroundColor = '#F8f9fa';
      chip.style.color = '#314360';
      chip.setAttribute("data-selected", "false");

      const tick = chip.querySelector('.chip-tick');
      if (tick) tick.remove();
    });

    window.selectedExperienceLevel = ""; // no selection state
    return;
  }

  // Otherwise: clear all selections first
  chips.forEach(chip => {
    chip.style.backgroundColor = '#F8f9fa';
    chip.style.color = '#314360';
    chip.setAttribute("data-selected", "false");

    const tick = chip.querySelector('.chip-tick');
    if (tick) tick.remove();
  });

  // Select the clicked one
  selectedChip.style.backgroundColor = '#314360';
  selectedChip.style.color = 'white';
  selectedChip.setAttribute("data-selected", "true");

  const tickSpan = document.createElement('span');
  tickSpan.className = 'chip-tick';
  tickSpan.innerHTML = '✓';
  tickSpan.style = 'margin-right:6px; font-size:14px;';
  selectedChip.prepend(tickSpan);

  window.selectedExperienceLevel = selectedChip.innerText.trim();
}




function selectToneChip(selectedChip) {
    const chips = document.querySelectorAll('#toneChipContainer div');

    const isAlreadySelected = selectedChip.getAttribute("data-selected") === "true";

    if (isAlreadySelected) {
        chips.forEach(chip => {
            chip.style.backgroundColor = '#F8f9fa';
            chip.style.color = '#314360';
            chip.setAttribute("data-selected", "false");

            const tick = chip.querySelector('.chip-tick');
            if (tick) tick.remove();
        });

        window.selectedToneOfContent = "";
        return;
    }

    chips.forEach(chip => {
        chip.style.backgroundColor = '#F8f9fa';
        chip.style.color = '#314360';
        chip.setAttribute("data-selected", "false");

        const tick = chip.querySelector('.chip-tick');
        if (tick) tick.remove();
    });

    selectedChip.style.backgroundColor = '#314360';
    selectedChip.style.color = 'white';
    selectedChip.setAttribute("data-selected", "true");

    const tickSpan = document.createElement('span');
    tickSpan.className = 'chip-tick';
    tickSpan.innerHTML = '✓';
    tickSpan.style = 'margin-right:6px; font-size:14px;';
    selectedChip.prepend(tickSpan);

    window.selectedToneOfContent = selectedChip.innerText.trim();
}




function selectGenerateWhatChip(selectedChip) {
    const chips = document.querySelectorAll('#generateWhatChipContainer div');

    const isAlreadySelected = selectedChip.getAttribute("data-selected") === "true";

    if (isAlreadySelected) {
        chips.forEach(chip => {
            chip.style.backgroundColor = '#F8f9fa';
            chip.style.color = '#314360';
            chip.setAttribute("data-selected", "false");

            const tick = chip.querySelector('.chip-tick');
            if (tick) tick.remove();
        });

        window.selectedGenerateWhat = "";
        return;
    }

    chips.forEach(chip => {
        chip.style.backgroundColor = '#F8f9fa';
        chip.style.color = '#314360';
        chip.setAttribute("data-selected", "false");

        const tick = chip.querySelector('.chip-tick');
        if (tick) tick.remove();
    });

    selectedChip.style.backgroundColor = '#314360';
    selectedChip.style.color = 'white';
    selectedChip.setAttribute("data-selected", "true");

    const tickSpan = document.createElement('span');
    tickSpan.className = 'chip-tick';
    tickSpan.innerHTML = '✓';
    tickSpan.style = 'margin-right:6px; font-size:14px;';
    selectedChip.prepend(tickSpan);

    window.selectedGenerateWhat = selectedChip.innerText.trim();

  // 🔥 Immediately enable/disable copy button on chip change
const copyBtn = document.getElementById("copySecondaryPromptBtn");

if (copyBtn) {

    // Find the currently selected chip
    const selectedChip = document.querySelector('#generateWhatChipContainer div[data-selected="true"]');

    const selectedText = selectedChip 
        ? selectedChip.innerText.replace("✓", "").trim()
        : "";

    if (selectedText === "Course Content") {

        // Disable button
        copyBtn.style.background = "#B0B8C4";  // grey
        copyBtn.style.cursor = "not-allowed";
        copyBtn.style.opacity = "0.7";

    } else {

        // Enable button
        copyBtn.style.background = "#314360";  // blue
        copyBtn.style.cursor = "pointer";
        copyBtn.style.opacity = "1";

    }

}
}



function closeTargetAudienceAddField() {
  document.getElementById("targetAudienceNewChipField").style.display = "none";
  document.getElementById("targetAudienceAddBtn").style.display = "inline-block";
}

document.addEventListener("click", function(e) {
  const field = document.getElementById("targetAudienceNewChipField");
  const addBtn = document.getElementById("targetAudienceAddBtn");
  const input  = document.getElementById("targetAudienceNewChipInput");

  if (
      field.style.display === "flex" &&
      input.value.trim() === "" &&
      !field.contains(e.target) &&
      !addBtn.contains(e.target)
  ) {
    closeTargetAudienceAddField();
  }
});



function openSubtopicInput() {
    // Show input row
    document.getElementById("subtopicInputRow").style.display = "flex";

    // Hide the + Add Subtopic button
    document.getElementById("showSubtopicInputBtn").style.display = "none";
}


function addSubtopicChip() {
    const val = document.getElementById("subtopicInputField").value.trim();
    if (!val) return;

    const container = document.getElementById("subtopicChipContainer");

    // CREATE CHIP
    const chip = document.createElement("div");
    chip.style = `
        padding:8px 14px;
        font-size:14px;
        border-radius:20px;
        border:1px solid rgba(103, 122, 150, 0.15);
        background:#F8f9fa;
        color:#314360;
        display:flex;
        align-items:center;
        gap:8px;
    `;

    const text = document.createElement("span");
    text.innerText = val;

    const del = document.createElement("button");
    del.innerHTML = "✕";
    del.style = `
        background:#d9534f;
        color:white;
        border:none;
        width:20px;
        height:20px;
        border-radius:50%;
        cursor:pointer;
        padding:0;
        font-size:13px;
        line-height:14px;
    `;
    del.onclick = () => chip.remove();

    chip.appendChild(text);
    chip.appendChild(del);

    // ADD CHIP BEFORE THE BUTTON
    container.appendChild(chip);

    // CLEAR INPUT
    document.getElementById("subtopicInputField").value = "";

    // HIDE INPUT ROW AGAIN
    document.getElementById("subtopicInputRow").style.display = "none";

    // SHOW the + Add Subtopic button again
    document.getElementById("showSubtopicInputBtn").style.display = "inline-block";

    // Ensure button stays LAST
    moveAddSubtopicButtonLast();
}

function moveAddSubtopicButtonLast() {
    const btn = document.getElementById("showSubtopicInputBtn");
    const wrapper = btn.parentNode;

    // remove and re-append the button so it moves to the end
    wrapper.appendChild(btn);
}


function toggleReferenceInput() {
    const toggle = document.getElementById("noReferenceToggle");
    const input = document.getElementById("referenceSourcesInput");

    if (toggle.checked) {
        input.disabled = true;
        input.style.opacity = "0.5";
    } else {
        input.disabled = false;
        input.style.opacity = "1";
    }
}




function toggleBloomChip(el) {

  const selectedBg = "#314360";
  const unselectedBg = "#f8f9fa";

  const selectedRgb = "rgb(49, 67, 96)";
  const unselectedRgb = "rgb(248, 249, 250)";

  const currentBg = window.getComputedStyle(el).backgroundColor;

  // ---- TOGGLE STATE ----
  if (currentBg === unselectedRgb) {
    // Select state
    el.style.background = selectedBg;
    el.style.color = "white";
    
    // Add tick if not exists
    if (!el.querySelector(".chip-tick")) {
      const tick = document.createElement("span");
      tick.className = "chip-tick";
      tick.innerHTML = "✓";
      tick.style = "margin-right:6px;font-size:14px;";
      el.prepend(tick);
    }

  } else {
    // Deselect state
    el.style.background = unselectedBg;
    el.style.color = "#314360";

    // Remove tick if exists
    const tick = el.querySelector(".chip-tick");
    if (tick) tick.remove();
  }

  // ---- UPDATE HIDDEN VALUE ----
  const selectedValues = [];
  document.querySelectorAll(".bloom-chip").forEach(chip => {
    if (window.getComputedStyle(chip).backgroundColor === selectedRgb) {
      selectedValues.push(chip.getAttribute("data-value"));
    }
  });

  document.getElementById("bloomTaxonomyValue").value = selectedValues.join(",");
}


function toggleRequiredChip(el) {
  const isSelected = el.getAttribute("data-selected") === "true";

  if (isSelected) {
    deselectRequiredChip(el);
  } else {
    selectRequiredChip(el);
  }

  updateRequiredHiddenValue();
}

function selectRequiredChip(chip) {
  chip.style.background = "#314360";
  chip.style.color = "white";
  chip.setAttribute("data-selected", "true");

  // Add tick
  if (!chip.querySelector(".chip-tick")) {
    const tick = document.createElement("span");
    tick.className = "chip-tick";
    tick.innerHTML = "✓";
    tick.style = "margin-right:6px;font-size:14px;";
    chip.prepend(tick);
  }
}

function deselectRequiredChip(chip) {
  chip.style.background = "#F8f9fa";
  chip.style.color = "#314360";
  chip.setAttribute("data-selected", "false");

  const tick = chip.querySelector(".chip-tick");
  if (tick) tick.remove();
}

function updateRequiredHiddenValue() {
  const selected = [];
  document.querySelectorAll(".required-chip").forEach(chip => {
    if (chip.getAttribute("data-selected") === "true") {
      selected.push(chip.getAttribute("data-value"));
    }
  });
  document.getElementById("requiredSectionsValue").value = selected.join(",");
}

/* ---- ADD NEW CHIP ---- */

function showRequiredAddField() {
  document.getElementById("requiredNewChipField").style.display = "flex";
  document.getElementById("requiredAddBtn").style.display = "none";
}

function addRequiredChip() {
  const val = document.getElementById("requiredNewChipInput").value.trim();
  if (!val) return;

  const container = document.getElementById("requiredSectionsChipContainer");

  const chip = document.createElement("div");
  chip.className = "required-chip";
  chip.setAttribute("data-value", val);
  chip.setAttribute("style",
    "padding:8px 16px; font-size:14px; border-radius:20px;" +
    "border:1px solid rgba(103,122,150,0.15);" +
    "background:#314360; color:white; cursor:pointer;");
  chip.onclick = () => toggleRequiredChip(chip);

  chip.innerHTML = `<span class="chip-tick" style="margin-right:6px;font-size:14px;">✓</span>${val}`;

  container.insertBefore(chip, document.getElementById("requiredAddBtn"));

  document.getElementById("requiredNewChipInput").value = "";
  updateRequiredHiddenValue();

  // reset UI
  document.getElementById("requiredNewChipField").style.display = "none";
  document.getElementById("requiredAddBtn").style.display = "inline-block";
}


function toggleContentLengthChip(selectedChip) {
  const chips = document.querySelectorAll('.content-length-chip');
  const isAlreadySelected = selectedChip.getAttribute("data-selected") === "true";

  // If user clicks the already selected chip → unselect it
  if (isAlreadySelected) {
    resetChip(selectedChip);
    document.getElementById("selectedContentLength").value = "";
    return;
  }

  // Otherwise deselect all first
  chips.forEach(chip => resetChip(chip));

  // Then activate clicked chip
  activateChip(selectedChip);

  // Save selection
  document.getElementById("selectedContentLength").value = selectedChip.getAttribute("data-value");
}

function activateChip(chip) {
  chip.style.background = "#314360";
  chip.style.color = "white";
  chip.setAttribute("data-selected", "true");

  const tick = document.createElement("span");
  tick.className = "chip-tick";
  tick.innerHTML = "✓";
  tick.style = "margin-right:6px;font-size:14px;";
  chip.prepend(tick);
}

function resetChip(chip) {
  chip.style.background = "#F8f9fa";
  chip.style.color = "#314360";
  chip.setAttribute("data-selected", "false");

  const tick = chip.querySelector(".chip-tick");
  if (tick) tick.remove();
}

function toggleFormatChip(chip) {
  const isSelected = chip.getAttribute("data-selected") === "true";

  if (isSelected) {
    deselectFormatChip(chip);
  } else {
    selectFormatChip(chip);
  }

  updateOutputFormatValue();
}

function selectFormatChip(chip) {
  chip.style.background = "#314360";
  chip.style.color = "white";
  chip.setAttribute("data-selected", "true");

  if (!chip.querySelector(".chip-tick")) {
    const tick = document.createElement("span");
    tick.className = "chip-tick";
    tick.innerHTML = "✓";
    tick.style = "margin-right:6px;font-size:14px;";
    chip.prepend(tick);
  }
}

function deselectFormatChip(chip) {
  chip.style.background = "#F8f9fa";
  chip.style.color = "#314360";
  chip.setAttribute("data-selected", "false");

  const tick = chip.querySelector(".chip-tick");
  if (tick) tick.remove();
}

function updateOutputFormatValue() {
  const selected = [];
  document.querySelectorAll(".format-chip[data-selected='true']").forEach(chip => {
    selected.push(chip.getAttribute("data-value"));
  });
  document.getElementById("preferredOutputFormatValue").value = selected.join(",");
}

/* ---- Add New Chip ---- */

function showOutputFormatAddField() {
  document.getElementById("outputFormatNewChipField").style.display = "flex";
  document.getElementById("outputFormatAddBtn").style.display = "none";
}

function addOutputFormatChip() {
  const val = document.getElementById("outputFormatNewChipInput").value.trim();
  if (!val) return;

  const container = document.getElementById("outputFormatChipContainer");

  const chip = document.createElement("div");
  chip.className = "format-chip";
  chip.setAttribute("data-value", val);
  chip.style = "padding:8px 16px;font-size:14px;border-radius:20px;border:1px solid rgba(103,122,150,0.15);background:#314360;color:white;cursor:pointer;";
  chip.onclick = () => toggleFormatChip(chip);

  chip.innerHTML = `<span class="chip-tick" style="margin-right:6px;font-size:14px;">✓</span>${val}`;

  container.insertBefore(chip, document.getElementById("outputFormatAddBtn"));

  document.getElementById("outputFormatNewChipInput").value = "";
  updateOutputFormatValue();

  document.getElementById("outputFormatNewChipField").style.display = "none";
  document.getElementById("outputFormatAddBtn").style.display = "inline-block";
}





function toggleIncludeChip(el) {
  const isSelected = el.getAttribute("data-selected") === "true";
  isSelected ? deselectIncludeChip(el) : selectIncludeChip(el);
  updateIncludeHiddenValue();
}

function selectIncludeChip(chip) {
  chip.style.background = "#314360";
  chip.style.color = "white";
  chip.setAttribute("data-selected", "true");

  if (!chip.querySelector(".chip-tick")) {
    chip.insertAdjacentHTML("afterbegin", `<span class="chip-tick" style="margin-right:6px;font-size:14px;">✓</span>`);
  }
}

function deselectIncludeChip(chip) {
  chip.style.background = "#F8f9fa";
  chip.style.color = "#314360";
  chip.setAttribute("data-selected", "false");

  const tick = chip.querySelector(".chip-tick");
  if (tick) tick.remove();
}

function updateIncludeHiddenValue() {
  const selected = [...document.querySelectorAll(".include-chip")]
    .filter(chip => chip.getAttribute("data-selected") === "true")
    .map(chip => chip.getAttribute("data-value"));

  document.getElementById("includeExamplesValue").value = selected.join(",");
}

/* ---- ADD NEW CHIP ---- */

function showIncludeAddField() {
  document.getElementById("includeExamplesNewChipField").style.display = "flex";
  document.getElementById("includeExamplesAddBtn").style.display = "none";
}

function addIncludeChip() {
  const val = document.getElementById("includeExamplesNewChipInput").value.trim();
  if (!val) return;

  const container = document.getElementById("includeExamplesChipContainer");

  const chip = document.createElement("div");
  chip.className = "include-chip";
  chip.dataset.value = val;
  chip.dataset.selected = "true";
  chip.style.cssText = "padding:8px 16px; font-size:14px; border-radius:20px; border:1px solid rgba(103,122,150,0.15); background:#314360; color:white; cursor:pointer;";
  chip.innerHTML = `<span class="chip-tick" style="margin-right:6px;font-size:14px;">✓</span>${val}`;
  chip.onclick = () => toggleIncludeChip(chip);

  container.insertBefore(chip, document.getElementById("includeExamplesAddBtn"));

  document.getElementById("includeExamplesNewChipInput").value = "";
  updateIncludeHiddenValue();

  document.getElementById("includeExamplesNewChipField").style.display = "none";
  document.getElementById("includeExamplesAddBtn").style.display = "inline-block";
}





function toggleSourceOption(chip) {
    const type = chip.getAttribute("data-type");
    const isSelected = chip.getAttribute("data-selected") === "true";

    if (isSelected) {
        // Unselect chip
        deselect(chip);
        toggleArea(type, false);
    } else {
        // Select chip
        select(chip);
        toggleArea(type, true);
    }
}

function select(chip) {
    chip.style.background = '#314360';
    chip.style.color = 'white';
    chip.setAttribute("data-selected", "true");

    const tick = document.createElement('span');
    tick.className = 'chip-tick';
    tick.innerHTML = '✓';
    tick.style = 'margin-right:6px;font-size:14px;';
    chip.prepend(tick);
}

function deselect(chip) {
    chip.style.background = '#F8f9fa';
    chip.style.color = '#314360';
    chip.setAttribute("data-selected", "false");

    const tick = chip.querySelector('.chip-tick');
    if (tick) tick.remove();
}

// Show/hide linked UI independently for each chip
function toggleArea(type, show) {

    if (type === "upload") {
        document.getElementById("uploadNote").style.display = show ? "block" : "none";
    }

    if (type === "paste") {
        document.getElementById("pasteField").style.display = show ? "block" : "none";
    }

    if (type === "link") {
        document.getElementById("linkSection").style.display = show ? "flex" : "none";
    }

    if (type === "book") {
        document.getElementById("bookSection").style.display = show ? "flex" : "none";
    }

    if (type === "researcher") {
        document.getElementById("researcherSection").style.display = show ? "flex" : "none";
    }
}


// Paste character counter
function updatePasteCount(){
    const t=document.getElementById("pasteTextarea");
    const c=document.getElementById("pasteCounter");
    const max=11000;
    if(t.value.length>max) t.value=t.value.substring(0,max);
    c.textContent=`${t.value.length} / ${max}`;
    c.style.color = t.value.length===max ? "red" : "#314360";
}


// Reusable list function
// NEW CHIP BUILDER — replaces the old list system
function createChip(value, containerId) {
    const container = document.getElementById(containerId);

    const chip = document.createElement("div");
    chip.style = `
        padding:8px 14px;
        font-size:14px;
        border-radius:20px;
        border:1px solid rgba(103, 122, 150, 0.15);
        background:#F8f9fa;
        color:#314360;
        display:flex;
        align-items:center;
        gap:8px;
    `;

    const text = document.createElement("span");
    text.innerText = value;

    const removeBtn = document.createElement("button");
    removeBtn.innerHTML = "✕";
    removeBtn.style = `
        background:#d9534f;
        color:white;
        border:none;
        width:20px;
        height:20px;
        border-radius:50%;
        cursor:pointer;
        padding:0;
        font-size:13px;
        line-height:14px;
    `;
    removeBtn.onclick = () => chip.remove();

    chip.appendChild(text);
    chip.appendChild(removeBtn);
    container.appendChild(chip);
}


// INDIVIDUAL ADD FUNCTIONS
function addLinkChip() {
    const input = document.getElementById("linkInput");
    const value = input.value.trim();
    if (!value) return;
    createChip(value, "linkChipContainer");
    input.value = "";
}

function addBookChip() {
    const input = document.getElementById("bookInput");
    const value = input.value.trim();
    if (!value) return;
    createChip(value, "bookChipContainer");
    input.value = "";
}

function addResearcherChip() {
    const input = document.getElementById("researcherInput");
    const value = input.value.trim();
    if (!value) return;
    createChip(value, "researcherChipContainer");
    input.value = "";
}




const createEmptyPrompt = () => ({
  
  // TAB 1 — LANGUAGE & AUDIENCE PROFILE
  language: "",                 // dropdown search (single select)
  secondaryLanguage: "",        // optional dropdown search (single select)
  industryType: "",             // text input
  createdBy: "",                // text input

  targetAudience: [],           // (chips array)
  ageGroup: "",                 // text input
  experienceLevel: "",          // chips (only one active at a time)

  // TAB 2 — CONTENT DETAILS & INPUT
  contentTopic: "",               // text input
  contentDescription: "",         // textarea input

  subtopics: [],                  // chips list
  autoSuggestSubtopics: false,    // toggle: AI adds extra subtopics

  sourceOptions: [],              // chips: upload / paste / link / book / researcher
  pastedSourceText: "",           // textarea content

  referenceLinks: [],             // chips
  referenceBooks: [],             // chips
  referenceResearchers: [],       // chips

  strictAdhere: false,            // toggle: AI must strictly follow uploaded content

  contentDepth: "",               // single chip
  segregationPreference: false,   // toggle

  toneOfContent: "",              // single chip selection
  generateWhat: "",               // single chip selection



   // TAB 3 — STRUCTURE & OUTPUT SETTINGS
  bloomLevel: [],                 // multi-select
  requiredSections: [],           // multi-select

  contentLength: "",             // single-select

  preferredOutputFormat: [],     // multi-select

  includeCitation: false,        // toggle

  additionalInfo: "",            // text input

  additionalInfo2: "",

  includeExamples: [],

});


//------------------------------------------------------
// GLOBAL STORAGE
//------------------------------------------------------
if (!window.promptData) {
  window.promptData = createEmptyPrompt();
}



function saveAllTabs() {

  const cleanText = (txt) => {
  return txt
    // normalize ALL dash types into a single format with spacing
    .replace(/(\d)\s*[-–—]\s*(\d)/g, "$1 – $2")

    // remove emojis, ticks etc.
    .replace(/[\u2713\u2714\u2716\u274C\u2705\u2B55]/g, "")

    // allow alphanumerics, punctuation AND dash types
    .replace(/[^\w\s.,'’()–-]/g, "")  

    // collapse extra spaces
    .replace(/\s+/g, " ")
    .trim();
};



  const getSelectedChips = (selector) => {
    return [...document.querySelectorAll(selector)]
      .filter(chip => chip.style.backgroundColor === "rgb(49, 67, 96)")
      .map(chip => cleanText(chip.dataset?.value || chip.innerText));
  };

  const getAllChips = (selector) => {
    return [...document.querySelectorAll(selector)]
      .filter(chip => !chip.innerText.includes("+"))
      .map(chip => cleanText(chip.dataset?.value || chip.innerText));
  };

  const getSingleChip = (selector) => {
    const chip = [...document.querySelectorAll(selector)]
      .find(chip => chip.style.backgroundColor === "rgb(49, 67, 96)");
    return chip ? cleanText(chip.dataset?.value || chip.innerText) : "";
  };


  //---------------------------------------------
  // 🔹 Tab 1
  //---------------------------------------------

  const targetAudienceArr   = getSelectedChips("#targetAudienceChipContainer .target-chip");
  const experienceLevel     = getSingleChip("#experienceLevelChipContainer div");


  //---------------------------------------------
  // 🔹 Tab 2
  //---------------------------------------------

  const subtopicsArr        = getAllChips("#subtopicChipContainer button, #subtopicChipContainer div");

  const sourceOptions       = getSelectedChips("#sourceChipContainer div");

  const referenceLinks      = getAllChips("#linkChipContainer div");
  const referenceBooks      = getAllChips("#bookChipContainer div");
  const referenceResearchers= getAllChips("#researcherChipContainer div");

  const contentDepth        = getSingleChip("#contentDepthChipContainer div");
  const toneOfContent       = getSingleChip("#toneChipContainer div");
  const generateWhat        = getSingleChip("#generateWhatChipContainer div");


  //---------------------------------------------
  // 🔹 Tab 3
  //---------------------------------------------

  const bloomLevelArr       = getSelectedChips("#bloomTaxonomyChipContainer .bloom-chip");
  const requiredSectionsArr = getSelectedChips("#requiredSectionsChipContainer .required-chip");
  const contentLength       = getSingleChip("#contentLengthChipContainer div");
  const preferredOutputFormat = getSelectedChips("#outputFormatChipContainer .format-chip");
  const includeExamplesArr = getSelectedChips("#includeExamplesChipContainer .include-chip");



  //---------------------------------------------
  // UPDATE GLOBAL DATA STORAGE CLEANLY
  //---------------------------------------------

  window.promptData = {

    // TAB 1
    language: cleanText(document.getElementById("langBoxSearchInput").value),
    secondaryLanguage: cleanText(document.getElementById("langBox2SearchInput").value),
    industryType: cleanText(document.getElementById("industryTypeInput").value),
    createdBy: cleanText(document.getElementById("createdByInput").value),

    targetAudience: targetAudienceArr,
    ageGroup: cleanText(document.getElementById("ageGroupInput").value),
    experienceLevel,


    // TAB 2
    contentTopic: cleanText(document.getElementById("contentTopicInput").value),
    contentDescription: cleanText(document.getElementById("contentDescriptionInput").value),

    subtopics: subtopicsArr,
    autoSuggestSubtopics: document.getElementById("autoSuggestSubtopics").checked,

    sourceOptions,
    pastedSourceText: document.getElementById("pasteTextarea").value.trim(),

    referenceLinks,
    referenceBooks,
    referenceResearchers,

    strictAdhere: document.getElementById("strictAdhereToggle").checked,

    contentDepth,
    segregationPreference: document.getElementById("segregationToggle").checked,
    toneOfContent,
    generateWhat,


    // TAB 3
    bloomLevel: bloomLevelArr,
    requiredSections: requiredSectionsArr,
    contentLength,
    preferredOutputFormat,
    includeCitation: document.getElementById("includeCitationToggle").checked,
    includeExamples: includeExamplesArr,

    additionalInfo: cleanText(document.getElementById("additionalInfoInput").value)
  };

  console.log("🔥 CLEAN SAVED DATA:", window.promptData);
}


document.getElementById("getPromptBtn").addEventListener("click", function () {

    // 1. Save everything
    saveAllTabs();   
    console.log("🔥 Final Saved Prompt Data:", window.promptData);

    // 2. Generate final structured prompt
    const finalPrompt = generateELearningPrompt();

    // 3. Insert into the textarea
   const formatted = finalPrompt.replace(/\n/g, "<br>");
document.getElementById("scrollprompt").innerHTML = formatted;


    // 4. Show output UI
    showPromptOutput();
});


function showPromptOutput() {
    // Hide placeholder
    document.getElementById("placeholderMessage").style.display = "none";

    // Show textarea
    document.getElementById("promptOutputRow").style.display = "flex";
}



function showGeneratedPrompt() {
    saveAllTabs();
    const finalPrompt = generateELearningPrompt();

    document.getElementById("placeholderMessage").style.display = "none";
    document.getElementById("promptOutputRow").style.display = "flex";

    const formatted = finalPrompt.replace(/\n/g, "<br>");
document.getElementById("scrollprompt").innerHTML = formatted;

}






function generateELearningPrompt() {
    const d = window.promptData;

    // -----------------------------------------
    // FIRST SENTENCE BASED ON "Generate What"
    // -----------------------------------------
    let firstSentence = "";

    if (d.generateWhat?.trim() === "Course Content") {
        firstSentence = "Generate eLearning course content exactly as per the below input:\n\n";
    } else if (d.generateWhat?.trim() === "Course Structure Only") {
        firstSentence = "Generate eLearning content structure exactly as per the below input:\n\n";
    } else {
        // fallback if nothing selected
        firstSentence = "Generate eLearning content based on the following setup:\n\n";
    }

    let out = firstSentence;

    


 // ---------------- A. BASIC DETAILS ----------------
let sectionCounter = 1;

// check if this block has any data — if empty, skip full block
if (
    d.language || d.secondaryLanguage ||
    d.industryType ||
    d.createdBy ||
    (d.targetAudience?.length > 0) ||
    d.ageGroup ||
    d.experienceLevel
) {

    out += `A. Basic Details\n\n`; // space only after heading

    // 1) Language
    if (d.language || d.secondaryLanguage) {

        if (d.language && d.secondaryLanguage) {
            out += `${sectionCounter}. Language: Mixed-language content with terminologies alone in ${d.secondaryLanguage} and sentences in ${d.language} as the primary language. (${d.language} Explaniation + ${d.secondaryLanguage} Terminologies) \n`;
        } else {
            out += `${sectionCounter}. Language: ${d.language}\n`;
        }

        sectionCounter++;
    }

    // 2) Industry Type
    if (d.industryType) {
        out += `${sectionCounter}. Industry Type: ${d.industryType}\n`;
        sectionCounter++;
    }

    // 3) Created By
    if (d.createdBy) {
        out += `${sectionCounter}. Created By: ${d.createdBy}\n`;
        sectionCounter++;
    }

    // 4) Target Audience Block
if (d.targetAudience?.length || d.ageGroup || d.experienceLevel) {

    let targetLine = `${sectionCounter}. Target Audience `;

    // Category
    if (d.targetAudience?.length) {
        targetLine += `Category: ${d.targetAudience.join(", ")}`;
    }

    // Age Group
    if (d.ageGroup) {
        targetLine += `${d.targetAudience?.length ? ", " : ""}Age Group: ${d.ageGroup}`;
    }

    // Experience Level
    if (d.experienceLevel) {
        targetLine += `${
            d.targetAudience?.length || d.ageGroup ? ", and " : ""
        }Experience Level is ${d.experienceLevel}`;
    }

    out += targetLine + `\n`;

    sectionCounter++;
}


    out += `\n`;
  }
// ---------------- B. CONTENT DEFINITION ----------------

// determine if this block has any data; if empty → hide full block
if (
    d.contentTopic ||
    d.contentDescription ||
    (d.subtopics?.length > 0) ||
    d.autoSuggestSubtopics ||
    d.contentDepth ||
    d.segregationPreference ||
    d.toneOfContent ||
    (d.bloomLevel?.length > 0) ||
    (d.includeExamples?.length > 0)
) {

    out += `B. Content Definition\n\n`;  // space only after heading

    // ---------------- 1) Content Topic & Description ----------------
    if (d.contentTopic || d.contentDescription) {

        let topicLine = `${sectionCounter}. Content Topic: ${d.contentTopic || ""}`;

        if (d.contentDescription) {
            topicLine += ` (Description: ${d.contentDescription})`;
        }

        out += topicLine + `\n`;
        sectionCounter++;
    }

    // ---------------- 2) Subtopics ----------------
    // ---------------- 2) Subtopics ----------------
if (d.subtopics?.length || d.autoSuggestSubtopics) {

    let subtopicsSentence = `${sectionCounter}. Subtopics to Include: `;

    if (d.subtopics?.length) {
        subtopicsSentence += d.subtopics.filter(s => s.trim()).join(", ");
    }

    // Add period if not present
    if (!subtopicsSentence.trim().endsWith(".")) subtopicsSentence += ".";

    // Append continuation sentence (same line, no line break)
    if (d.autoSuggestSubtopics) {
        subtopicsSentence += ` Ensure all listed subtopics are included and recommend additional subtopics that are more appropriate & required for this topic.`;
    } else {
        subtopicsSentence += ` Ensure all listed subtopics are included.`;
    }

    out += subtopicsSentence + `\n`;
    sectionCounter++;
}

    // ---------------- 3) Content Depth ----------------
    if (d.contentDepth) {
        out += `${sectionCounter}. Content Depth: ${d.contentDepth}\n`;
        sectionCounter++;
    }

    // ---------------- 4) Segregation Preference ----------------
    if (d.segregationPreference) {
        out += `${sectionCounter}. Separate Need-to-Know vs Nice-to-Know content.\n`;
        sectionCounter++;
    }

    // ---------------- 5) Tone of Content ----------------
    if (d.toneOfContent) {
        out += `${sectionCounter}. Tone of Content: ${d.toneOfContent}\n`;
        sectionCounter++;
    }

    // ---------------- 6) Bloom Levels ----------------
    if (d.bloomLevel?.length) {

        // Format values as "Remember, Apply and Analyze"
        const bloomValues = d.bloomLevel.map(v => v.trim());
        let bloomSentence = bloomValues.length > 1
            ? bloomValues.slice(0, -1).join(", ") + " and " + bloomValues.slice(-1)
            : bloomValues[0];

        out += `${sectionCounter}. All aspects of content should definitely match the given Bloom’s Taxonomy Level: ${bloomSentence}\n`;
        sectionCounter++;
    }

    // ---------------- 7) Include Examples ----------------
    if (d.includeExamples?.length) {

        // format list into natural language sentence:
        const examplesList = d.includeExamples.map(v => v.trim());
        let exampleSentence = examplesList.length > 1
            ? examplesList.slice(0, -1).join(", ") + ", and " + examplesList.slice(-1)
            : examplesList[0];

        out += `${sectionCounter}. Include ${exampleSentence} examples.\n`;
        sectionCounter++;
    }

    out += `\n`;
}



// ---------------- C. STRUCTURE & FORMAT PREFERENCES ----------------

// hide full block if everything is empty
if (
    (d.requiredSections?.length > 0) ||
    (d.preferredOutputFormat?.length > 0) ||
    d.contentLength
) {

    out += `C. Structure & Format Preferences\n\n`; // one space after heading

    // 1) Required Sections
    if (d.requiredSections?.length) {

        // convert list to natural sentence with commas + "and"
        const items = d.requiredSections.filter(s => s.trim());
        let line = `${sectionCounter}. Required Sections: `;

        if (items.length > 1) {
            line += items.slice(0, -1).join(", ") + ", and " + items.slice(-1);
        } else {
            line += items[0];
        }

        out += line + `\n`;
        sectionCounter++;
    }

    // 2) Preferred Output Format
    if (d.preferredOutputFormat?.length) {

        const formats = d.preferredOutputFormat.filter(f => f.trim());
        let line = `${sectionCounter}. Preferred Output Format: `;

        if (formats.length > 1) {
            line += formats.slice(0, -1).join(", ") + ", and " + formats.slice(-1);
        } else {
            line += formats[0];
        }

        out += line + `\n`;
        sectionCounter++;
    }

    // 3) Content Length Expectation
    if (d.contentLength) {
        out += `${sectionCounter}. Content Length Expectation: ${d.contentLength}\n`;
        sectionCounter++;
    }

   out += `\n`;
}


// ---------------- D. INPUT SOURCES ----------------
let contentPrinted = false;

// check if this block has any data; if empty → hide whole block
const hasInputSources =
     d.sourceOptions?.includes("Attach File") ||                                      // uploaded file flag
    (d.pastedSourceText && d.pastedSourceText.trim() !== "") ||
    (d.referenceLinks && d.referenceLinks.some(v => v && v.trim() !== "")) ||
    (d.referenceBooks && d.referenceBooks.some(v => v && v.trim() !== "")) ||
    (d.referenceResearchers && d.referenceResearchers.some(v => v && v.trim() !== "")) ||
    d.strictAdhere ||
    d.includeCitation ||
    (d.additionalInfo && d.additionalInfo.trim() !== "");

if (hasInputSources) {

    out += `D. Input Sources\n\n`; // space after heading

    // Attach File Selected
if (d.sourceOptions?.includes("Attach File")) {
    out += `${sectionCounter}. Refer attached file for source content.\n`;
    sectionCounter++;
    contentPrinted = true;
}


    // 2) Pasted Source Content
    if (d.pastedSourceText && d.pastedSourceText.trim() !== "") {
        out += `${sectionCounter}. Refer text below for source content.\n`;
        out += `${d.pastedSourceText.trim()}\n`;
        sectionCounter++;
        contentPrinted = true;
    }

    // 3) Reference Links & Books
    const validLinks  = (d.referenceLinks  || []).filter(v => v && v.trim() !== "");
    const validBooks  = (d.referenceBooks  || []).filter(v => v && v.trim() !== "");
    const validExperts = (d.referenceResearchers || []).filter(v => v && v.trim() !== "");

    // Links
    if (validLinks.length === 1) {
        out += `${sectionCounter}. Reference Source Links: ${validLinks[0]}\n`;
        sectionCounter++;
        contentPrinted = true;
    } else if (validLinks.length > 1) {
        out += `${sectionCounter}. Reference Source Links:\n`;
        validLinks.forEach((link, idx) => {
            out += `Reference Source Link ${idx + 1}: ${link}\n`;
        });
        sectionCounter++;
        contentPrinted = true;
    }

    // Books
    if (validBooks.length === 1) {
        out += `${sectionCounter}. Reference Source Books: ${validBooks[0]}\n`;
        sectionCounter++;
        contentPrinted = true;
    } else if (validBooks.length > 1) {
        out += `${sectionCounter}. Reference Source Books:\n`;
        validBooks.forEach((book, idx) => {
            out += `Reference Source Book ${idx + 1}: ${book}\n`;
        });
        sectionCounter++;
        contentPrinted = true;
    }

    // Experts / Researchers
    if (validExperts.length) {
        let namesJoined = "";

        if (validExperts.length === 1) {
            namesJoined = `“${validExperts[0]}”`;
        } else if (validExperts.length === 2) {
            namesJoined = `“${validExperts[0]}” and “${validExperts[1]}”`;
        } else {
            const allButLast = validExperts.slice(0, -1).map(n => `“${n}”`).join(", ");
            const last = `“${validExperts[validExperts.length - 1]}”`;
            namesJoined = `${allButLast} and ${last}`;
        }

        out += `${sectionCounter}. Refer papers, books, blogs and input from expert named ${namesJoined}.\n`;
        sectionCounter++;
        contentPrinted = true;
    }

    // 4) AI Restriction
    if (d.strictAdhere) {
        out += `${sectionCounter}. Strictly use only provided source content. Do not use AI generated content.\n`;
        sectionCounter++;
        contentPrinted = true;
    }

    // 5) Citation Requirement
    if (d.includeCitation) {
        out += `${sectionCounter}. Include Citation / Reference List.\n`;
        sectionCounter++;
        contentPrinted = true;
    }

    // 6) Additional Instructions
    if (d.additionalInfo && d.additionalInfo.trim() !== "") {
        out += `${sectionCounter}. Additional Instructions: ${d.additionalInfo.trim()}\n`;
        sectionCounter++;
        contentPrinted = true;
    }
}

// -----------------------------------------
// FINAL INSTRUCTION BLOCK (Based on Generate What)
// -----------------------------------------

if (d.generateWhat?.trim() === "Course Structure Only") {

    out += `<span>Generate Course Structure Only first in an editable mode and after I confirm, you can create detailed content for each sub-topic, one at a time.
    <br>For all the topics, give detailed inputs on what key points should be covered as per Content Depth, Bloom’s Taxonomy, and Content Length Expectations defined in the prompt.
    <br>Add the tag “[end of page]” at logical page breaks appropriate for eLearning. Output only the exact requested content. No extra text before or after the answer.</span>\n`;

} else if (d.generateWhat?.trim() === "Course Content") {

    out += `<span>For all the topics, give detailed points that should be covered as per Content Depth, Bloom’s Taxonomy, and Content Length Expectations defined in the prompt.
    <br>Add the tag “[end of page]” at logical page breaks appropriate for eLearning. Output only the exact requested content. No extra text before or after the answer.</span>\n`;

  
}




    return out.trim();
}






document.getElementById("copyFinalPromptBtn").addEventListener("click", () => {
  
  const text = document.getElementById("scrollprompt").innerText.trim();
  if (!text) return;

  navigator.clipboard.writeText(text).then(() => {
    const toast = document.getElementById("copyToast");

    toast.classList.add("show");

    // Hide after 1.5 seconds
    setTimeout(() => {
      toast.classList.remove("show");
    }, 1500);
  });
});






function copyTextFrom(elementId) {
  const text = document.getElementById(elementId).innerText.trim();
  if (!text) return;

  navigator.clipboard.writeText(text).then(() => {
    const toast = document.getElementById("copyToast");
    toast.classList.add("show");

    setTimeout(() => {
      toast.classList.remove("show");
    }, 1500);
  });
}

// Existing main copy button
document.getElementById("copyFinalPromptBtn")?.addEventListener("click", () => {
  copyTextFrom("scrollprompt");
});

// New secondary copy button
document.getElementById("copySecondaryPromptBtn")?.addEventListener("click", () => {

  // Always save latest selection first
  saveAllTabs();

  // If Course Content is selected → block copy
  if (window.promptData.generateWhat === "Course Content") {
      return;
  }

  // Otherwise allow copy
  copyTextFrom("secondaryBox");

});

