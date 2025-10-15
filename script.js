// JavaScript to connect UI and TypeScript-generated logic
import { generateCloneCode } from "./script.ts";

document.getElementById("generateBtn").addEventListener("click", () => {
  const input = document.getElementById("projectInput").value.trim();
  const output = document.getElementById("codeOutput");

  if (!input) {
    output.textContent = "⚠️ Please enter a project name.";
    return;
  }

  const code = generateCloneCode(input);
  output.textContent = code;
});
