const test = require("node:test");
const assert = require("node:assert/strict");
const { calculateAverage } = require("../src/notes");

test("calcule la moyenne de plusieurs notes", () => {
  assert.equal(calculateAverage([12, 16, 14]), 14);
});

test("calcule la moyenne d'une seule note", () => {
  assert.equal(calculateAverage([17]), 17);
});

test("refuse une liste vide", () => {
  assert.throws(() => calculateAverage([]), {
    name: "TypeError",
    message: "Veuillez saisir au moins une note."
  });
});

test("refuse les notes qui ne sont pas des nombres finis", () => {
  assert.throws(() => calculateAverage([10, "12"]), {
    name: "TypeError",
    message: "Toutes les notes doivent être des nombres valides."
  });
  assert.throws(() => calculateAverage([10, Number.NaN]), TypeError);
});
