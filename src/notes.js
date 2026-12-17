(function (root) {
  function calculateAverage(grades) {
    if (!Array.isArray(grades) || grades.length === 0) {
      throw new TypeError("Veuillez saisir au moins une note.");
    }

    if (!grades.every((grade) => typeof grade === "number" && Number.isFinite(grade))) {
      throw new TypeError("Toutes les notes doivent être des nombres valides.");
    }

    return grades.reduce((total, grade) => total + grade, 0) / grades.length;
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { calculateAverage };
  } else {
    root.calculateAverage = calculateAverage;
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
