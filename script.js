/* =========================================
RESEARCH WEBSITE — JAVASCRIPT
Part 1 of 2
========================================= */

document.addEventListener("DOMContentLoaded", function () {

/* =====================================
RESEARCH QUESTIONNAIRE DATA
===================================== */

const researchQuestions = [

{
  number: 1,
  title: "Grade Level of Participants",
  type: "Participant profile",
  results: [
    { label: "Grade 12", value: 63.6 },
    { label: "Grade 11", value: 23.2 },
    { label: "Grade 10", value: 23.2 }
  ],
  note: "The reported percentages total 110%. This needs verification against the originally ))responses."
},

{
  number: 2,
  title: "Question 2",
  type: "Yes / No",
  results: [
    { label: "Yes", value: 91.2 },
    { label: "No", value: 8.8 }
  ],
  note: "The No percentage is calculated as the remainder to 100%."
},

{
  number: 3,
  title: "Duration",
  type: "Time period",
  results: [
    { label: "More than 3 months", value: 54.3 },
    { label: "1 week", value: 9.1 },
    { label: "1 to 3 months", value: 9.1 },
    { label: "Not applicable", value: 9.1 },
    { label: "1 to 4 weeks", value: 18.2 }
  ],
  note: "The reported percentages total 99.8%. The categories 1 week and 1 to 4 weeks may overlap; verify the original wording."
},

{
  number: 4,
  title: "Severity of the Impact",
  type: "Impact assessment",
  results: [
    { label: "Very seriously", value: 72.7 },
    { label: "Seriously", value: 27.3 }
  ],
  note: "The Seriously percentage is calculated as the remainder to 100%."
},

{
  number: 5,
  title: "Main Challenge",
  type: "Reported challenge",
  results: [
    { label: "Safety concerns", value: 63.6 },
    { label: "Physiological", value: 9.1 },
    { label: "School closure", value: 27.3 }
  ],
  note: "The School closure percentage is calculated as the remainder. Verify whether 'physiological' is the intended response wording."
},

{
  number: 6,
  title: "Question 6",
  type: "Response distribution",
  results: [
    { label: "No", value: 45.5 },
    { label: "Not sure", value: 27.3 },
    { label: "Yes", value: 27.3 }
  ],
  note: "The reported percentages total 100.1%, which may reflect rounding."
},

{
  number: 7,
  title: "Question 7",
  type: "Response distribution",
  results: [
    { label: "Not sure", value: 27.3 },
    { label: "Probably yes", value: 36.4 },
    { label: "Definitely yes", value: 36.4 }
  ],
  note: "The reported percentages total 100.1%, which may reflect rounding."
},

{
  number: 8,
  title: "Question 8",
  type: "Response distribution",
  results: [
    { label: "Definitely yes", value: 63.6 },
    { label: "Definitely no", value: 18.2 },
    { label: "Probably no", value: 9.1 },
    { label: "Not sure", value: 9.1 }
  ],
  note: "Percentages are presented as reported."
},

{
  number: 9,
  title: "Device Used",
  type: "Technology access",
  results: [
    { label: "Smartphone", value: 81.8 },
    { label: "Laptop", value: 18.2 }
  ],
  note: "The Laptop percentage is calculated as the remainder to 100%."
},

{
  number: 10,
  title: "Preferred Learning Method",
  type: "Learning preference",
  results: [
    { label: "Video-recorded lessons", value: 54.5 },
    { label: "Mobile learning applications", value: 9.1 },
    { label: "Live online classes", value: 36.4 }
  ],
  note: "Percentages are presented as reported."
},

{
  number: 11,
  title: "Barriers to Technology-Based Learning",
  type: "Reported barriers",
  results: [
    { label: "Cost of internet", value: 63.6 },
    { label: "Electricity problem", value: 18.2 },
    { label: "Other", value: 9.1 },
    { label: "Lack of divorce (wording to verify)", value: 9.1 }
  ],
  note: "The phrase 'lack of divorce' is reproduced as supplied and needs checking against the original questionnaire."
},

{
  number: 12,
  title: "Importance of Technology",
  type: "Importance assessment",
  results: [
    { label: "Very important", value: 90.9 },
    { label: "Moderately important", value: 9.1 }
  ],
  note: "The Moderately important percentage is calculated as the remainder to 100%."
},

{
  number: 13,
  title: "Question 13",
  type: "Response distribution",
  results: [
    { label: "Yes", value: 72.7 },
    { label: "Not sure", value: 18.2 },
    { label: "No", value: 9.1 }
  ],
  note: "Percentages are presented as reported."
},

{
  number: 14,
  title: "Question 14",
  type: "Response distribution",
  results: [
    { label: "Not sure", value: 27.3 },
    { label: "No", value: 36.4 },
    { label: "Yes", value: 36.4 }
  ],
  note: "The reported percentages total 100.2%, which may reflect rounding."
},

{
  number: 15,
  title: "Question 15",
  type: "Response distribution",
  results: [
    { label: "Yes", value: 90.9 },
    { label: "Not sure", value: 9.1 }
  ],
  note: "Percentages are presented as reported."
},

{
  number: 16,
  title: "Question 16",
  type: "Response distribution",
  results: [
    { label: "Yes", value: 81.8 },
    { label: "Only they meet the standard requirements", value: 18.2 }
  ],
  note: "The wording of the second response should be verified against the original questionnaire."
},

{
  number: 17,
  title: "Question 17",
  type: "Response distribution",
  results: [
    { label: "Definitely yes", value: 45.5 },
    { label: "Probably yes", value: 27.3 },
    { label: "Not sure", value: 27.3 }
  ],
  note: "The reported percentages total 100.1%, which may reflect rounding."
},

{
  number: 18,
  title: "Question 18",
  type: "Response distribution",
  results: [
    { label: "Yes", value: 81.8 },
    { label: "No", value: 9.1 },
    { label: "Not sure", value: 9.1 }
  ],
  note: "Percentages are presented as reported."
},

{
  number: 19,
  title: "Preferred Digital Learning Features",
  type: "Multiple-response preferences",
  results: [
    { label: "Offline access", value: 81.8 },
    { label: "Video lessons", value: 72.7 },
    { label: "Online examinations", value: 63.6 },
    { label: "Teacher communication", value: 63.6 },
    { label: "Digital textbooks", value: 45.5 },
    { label: "Grade management", value: 45.5 },
    { label: "Progress tracking", value: 45.5 }
  ],
  note: "This is a multiple-response question. Participants could select more than one feature, so percentages do not need to total 100%."
},

{
  number: 20,
  title: "Question 20",
  type: "Original response pending",
  results: [],
  note: "The exact Question 20 results have not yet been supplied. They should be added from the original research data rather than invented."
}

];

/* =====================================
GENERATE QUESTION RESULT CARDS
===================================== */

const resultsContainer = document.getElementById("questionResults");

function createQuestionCard(question) {

const card = document.createElement("article");
card.className = "question-card";

const header = document.createElement("div");
header.className = "question-card-header";

const titleArea = document.createElement("div");

const number = document.createElement("div");
number.className = "question-number";
number.textContent = "QUESTION " + question.number;

const title = document.createElement("h3");
title.textContent = question.title;

titleArea.appendChild(number);
titleArea.appendChild(title);

const badge = document.createElement("span");
badge.className = "question-badge";
badge.textContent = question.type;

header.appendChild(titleArea);
header.appendChild(badge);

card.appendChild(header);

if (question.results.length > 0) {

  question.results.forEach(function (item) {

    const row = document.createElement("div");
    row.className = "result-row";

    const labels = document.createElement("div");
    labels.className = "result-labels";

    const label = document.createElement("span");
    label.textContent = item.label;

    const percentage = document.createElement("strong");
    percentage.textContent = item.value.toFixed(1) + "%";

    labels.appendChild(label);
    labels.appendChild(percentage);

    const track = document.createElement("div");
    track.className = "progress-track";

    const fill = document.createElement("span");
    fill.className = "progress-fill";
    fill.style.width = Math.max(0, Math.min(100, item.value)) + "%";

    track.appendChild(fill);
    row.appendChild(labels);
    row.appendChild(track);

    card.appendChild(row);

  });

} else {

  const pending = document.createElement("p");
  pending.className = "question-description";
  pending.textContent = "Results awaiting verification and entry.";
  card.appendChild(pending);

}

const footer = document.createElement("div");
footer.className = "question-card-footer";
footer.textContent = "Research questionnaire · " + question.type;
card.appendChild(footer);

const details = document.createElement("div");
details.className = "question-details";
details.textContent = question.note;
card.appendChild(details);

const expandButton = document.createElement("button");
expandButton.className = "question-expand";
expandButton.type = "button";
expandButton.textContent = "View data note +";

expandButton.addEventListener("click", function () {
  card.classList.toggle("expanded");

  expandButton.textContent = card.classList.contains("expanded")
    ? "Hide data note −"
    : "View data note +";
});

card.appendChild(expandButton);

return card;

}

function displayQuestions() {

if (!resultsContainer) {
  return;
}

resultsContainer.innerHTML = "";

researchQuestions.forEach(function (question) {
  resultsContainer.appendChild(createQuestionCard(question));
});

}

displayQuestions();

/* =====================================
EXPAND ALL QUESTION NOTES
===================================== */

const expandAllButton = document.getElementById("expandAll");

if (expandAllButton && resultsContainer) {

let allExpanded = false;

expandAllButton.addEventListener("click", function () {

  allExpanded = !allExpanded;

  const cards = resultsContainer.querySelectorAll(".question-card");

  cards.forEach(function (card) {

    if (allExpanded) {
      card.classList.add("expanded");
    } else {
      card.classList.remove("expanded");
    }

    const button = card.querySelector(".question-expand");

    if (button) {
      button.textContent = allExpanded
        ? "Hide data note −"
        : "View data note +";
    }

  });

  expandAllButton.textContent = allExpanded
    ? "Collapse all notes"
    : "Expand all notes";

});

}
/* =====================================
MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {

menuToggle.addEventListener("click", function () {

  const isOpen = mainNav.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";

});

const navLinks = mainNav.querySelectorAll("a");

navLinks.forEach(function (link) {

  link.addEventListener("click", function () {

    mainNav.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";

  });

});

}

/* =====================================
BACK TO TOP BUTTON
===================================== */

const backToTop = document.getElementById("backToTop");

if (backToTop) {

window.addEventListener("scroll", function () {

  if (window.scrollY > 450) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }

});

backToTop.addEventListener("click", function () {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});

}

/* =====================================
CURRENT YEAR
===================================== */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
currentYear.textContent = new Date().getFullYear();
}

/* =====================================
SMOOTH SCROLL FOR INTERNAL LINKS
===================================== */

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

link.addEventListener("click", function (event) {

  const targetId = link.getAttribute("href");

  if (!targetId || targetId === "#") {
    return;
  }

  const target = document.querySelector(targetId);

  if (target) {
    event.preventDefault();

    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

});

});

/* =====================================
REVEAL SECTIONS WHEN SCROLLING
===================================== */

const sections = document.querySelectorAll(".article-section");

if ("IntersectionObserver" in window) {

const observer = new IntersectionObserver(function (entries) {

  entries.forEach(function (entry) {

    if (entry.isIntersecting) {
      entry.target.classList.add("section-visible");
      observer.unobserve(entry.target);
    }

  });

}, {
  threshold: 0.08
});

sections.forEach(function (section) {
  observer.observe(section);
});

} else {

sections.forEach(function (section) {
  section.classList.add("section-visible");
});

}

/* =====================================
SIDEBAR ACTIVE SECTION
===================================== */

const sidebarLinks = document.querySelectorAll(".sidebar nav a");

if ("IntersectionObserver" in window && sidebarLinks.length > 0) {

const sectionObserver = new IntersectionObserver(function (entries) {

  entries.forEach(function (entry) {

    if (entry.isIntersecting) {

      sidebarLinks.forEach(function (link) {
        link.classList.remove("active");
      });

      const activeLink = document.querySelector(
        '.sidebar nav a[href="#' + entry.target.id + '"]'
      );

      if (activeLink) {
        activeLink.classList.add("active");
      }

    }

  });

}, {
  rootMargin: "-20% 0px -65% 0px"
});

sections.forEach(function (section) {
  if (section.id) {
    sectionObserver.observe(section);
  }
});

}

/* =====================================
PRINT SUPPORT
===================================== */

const printButtons = document.querySelectorAll("[data-print]");

printButtons.forEach(function (button) {

button.addEventListener("click", function () {
  window.print();
});

});

/* =====================================
ACCESSIBILITY: KEYBOARD MENU
===================================== */

if (menuToggle && mainNav) {

document.addEventListener("keydown", function (event) {

  if (event.key === "Escape") {

    mainNav.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";

  }

});

}

/* =====================================
WEBSITE INITIALIZATION
===================================== */

console.log(
"Research website initialized successfully."
);

console.log(
researchQuestions.length + " questionnaire questions loaded."
);

});
