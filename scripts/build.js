const fs = require("node:fs");
const path = require("node:path");

const projectRoot = path.resolve(__dirname, "..");
const outputDirectory = path.join(projectRoot, "dist");

fs.rmSync(outputDirectory, { recursive: true, force: true });
fs.mkdirSync(path.join(outputDirectory, "src"), { recursive: true });
fs.copyFileSync(path.join(projectRoot, "index.html"), path.join(outputDirectory, "index.html"));
fs.copyFileSync(
  path.join(projectRoot, "src", "notes.js"),
  path.join(outputDirectory, "src", "notes.js")
);

console.log("Build terminé : le dossier dist/ est prêt.");
