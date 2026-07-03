const form = document.querySelector("#query-form");
const questionInput = document.querySelector("#question");
const generateButton = document.querySelector("#generate-button");
const result = document.querySelector("#result");
const queryOutput = document.querySelector("#query-output");
const errorBox = document.querySelector("#error");
const copyButton = document.querySelector("#copy-button");

async function generateQuery() {
  const question = questionInput.value.trim();
  if (!question) return;

  generateButton.disabled = true;
  generateButton.querySelector("span").textContent = "Generating…";
  result.hidden = true;
  errorBox.hidden = true;

  try {
    const response = await fetch("/api/query", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Something went wrong.");

    queryOutput.textContent = data.query;
    result.hidden = false;
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
  } catch (error) {
    errorBox.textContent = error.message;
    errorBox.hidden = false;
  } finally {
    generateButton.disabled = false;
    generateButton.querySelector("span").textContent = "Generate query";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  generateQuery();
});

questionInput.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
    event.preventDefault();
    form.requestSubmit();
  }
});

document.querySelectorAll(".example").forEach((button) => {
  button.addEventListener("click", () => {
    questionInput.value = button.textContent.trim();
    questionInput.focus();
  });
});

copyButton.addEventListener("click", async () => {
  await navigator.clipboard.writeText(queryOutput.textContent);
  copyButton.textContent = "Copied";
  setTimeout(() => { copyButton.textContent = "Copy"; }, 1400);
});
