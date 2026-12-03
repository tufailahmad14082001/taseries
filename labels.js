/* TA SERIES — display labels and folder colours (minimalist design).
   Display names only: the underlying file/folder names in tree.js
   and data.js are never renamed. Used by material.html (folder and
   file rows, breadcrumbs) and nursing-ethics-quiz.html (chapter
   titles). Loaded before the page's own script. */
(function () {
  "use strict";
  var LABELS = {
    "COURSE GRIDE": "Course Grid",
    "2.COURSE GRID": "Course Grid",
    "METERIALS": "Materials",
    "Bills of Rights": "Bill of Rights",
    "Ethical Dilemma in Professional Practice": "Ethical Dilemmas in Professional Practice",
    "2023'SLIDES": "2023 Slides",
    "Z FOR PRINT": "Print-ready Files",
    "Z. CHECKLIST": "Checklist",
    "0. Special": "Special Materials",
    "1.SLIDES [NEW • OLD]": "Slides · New & Archive",
    "1. SLIDES": "Slides"
  };
  /* Substring cleanups, applied after an exact match fails. Order
     matters: the longer "Ethical Dilemma in Professional Practice"
     is handled by the exact map above; "Ethical Dilemma" alone only
     ever appears as part of that title. */
  var SUBS = [
    ["AHN_II", "MSN II / AHN II"],
    ["AHN II", "MSN II / AHN II"],
    ["COURSE GRIDE", "Course Grid"],
    ["METERIALS", "Materials"],
    ["2023'SLIDES", "2023 Slides"],
    ["SLIDES 2023", "2023 Slides"],
    ["2023 SLIDES", "2023 Slides"],
    ["Z FOR PRINT", "Print-ready Files"],
    ["Z. CHECKLIST", "Checklist"],
    ["1.SLIDES [NEW • OLD]", "Slides · New & Archive"],
    ["2.COURSE GRID", "Course Grid"],
    ["0. Special", "Special Materials"]
  ];
  window.TA_LABELS = LABELS;
  window.taLabel = function (name) {
    var s = String(name == null ? "" : name);
    if (Object.prototype.hasOwnProperty.call(LABELS, s)) return LABELS[s];
    /* Case-insensitive exact match (e.g. "Course Gride"). */
    var keys = Object.keys(LABELS), i;
    for (i = 0; i < keys.length; i++) {
      if (keys[i].toLowerCase() === s.toLowerCase()) return LABELS[keys[i]];
    }
    var out = s;
    for (i = 0; i < SUBS.length; i++) {
      out = out.split(SUBS[i][0]).join(SUBS[i][1]);
    }
    return out;
  };

  /* One colour family for all folders (handbook p.11 — solid flat
     folders): every folder pine; the Slides Book is ink.
     Subfolders keep the colour, one shade lighter. */
  var COLORS = {
    "TA SERIES Slides Book": "#202a27",
    "Semester 1": "#183d34",
    "Semester 2": "#183d34",
    "Semester 3": "#183d34",
    "Semester 4": "#183d34",
    "Semester 5": "#183d34",
    "Semester 6": "#183d34",
    "Semester 7": "#183d34",
    "Semester 8": "#183d34"
  };
  var LIGHTER = {
    "TA SERIES Slides Book": "#315b4f",
    "Semester 1": "#315b4f",
    "Semester 2": "#315b4f",
    "Semester 3": "#315b4f",
    "Semester 4": "#315b4f",
    "Semester 5": "#315b4f",
    "Semester 6": "#315b4f",
    "Semester 7": "#315b4f",
    "Semester 8": "#315b4f"
  };
  window.TA_FOLDER_COLORS = COLORS;
  window.taFolderColor = function (name, topName) {
    var n = String(name == null ? "" : name);
    if (Object.prototype.hasOwnProperty.call(COLORS, n)) return COLORS[n];
    var top = String(topName == null ? "" : topName);
    if (top && top !== n && Object.prototype.hasOwnProperty.call(LIGHTER, top)) return LIGHTER[top];
    /* Deeper folders: inherit the top folder's colour, lighter. */
    var m = /Semester\s*([1-8])/.exec(top || n);
    if (m) return LIGHTER["Semester " + m[1]];
    if (/slides book/i.test(top || n)) return LIGHTER["TA SERIES Slides Book"];
    return "#183d34";
  };
})();
