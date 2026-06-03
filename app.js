const sourceEl = document.getElementById("source");
const targetEl = document.getElementById("target");
const statusEl = document.getElementById("status");
const charCountEl = document.getElementById("char-count");
const clearBtn = document.getElementById("clear-btn");
const copyBtn = document.getElementById("copy-btn");

const API_URL = "https://api.mymemory.translated.net/get";
const DEBOUNCE_MS = 500;

let debounceTimer = null;
let currentRequestId = 0;

function setStatus(text, kind = "") {
  statusEl.textContent = text;
  statusEl.className = kind;
}

async function translate(text) {
  const requestId = ++currentRequestId;
  setStatus("Translating...", "loading");

  try {
    const url = `${API_URL}?q=${encodeURIComponent(text)}&langpair=en|fr`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();

    if (requestId !== currentRequestId) return;

    if (data.responseStatus !== 200 && data.responseStatus !== "200") {
      throw new Error(data.responseDetails || "Translation failed");
    }

    targetEl.value = data.responseData.translatedText;
    setStatus("Translated", "success");
  } catch (err) {
    if (requestId !== currentRequestId) return;
    setStatus(`Error: ${err.message}`, "error");
  }
}

sourceEl.addEventListener("input", () => {
  const text = sourceEl.value.trim();
  charCountEl.textContent = `${sourceEl.value.length} characters`;

  clearTimeout(debounceTimer);

  if (!text) {
    targetEl.value = "";
    setStatus("Idle");
    currentRequestId++;
    return;
  }

  debounceTimer = setTimeout(() => translate(text), DEBOUNCE_MS);
});

clearBtn.addEventListener("click", () => {
  sourceEl.value = "";
  targetEl.value = "";
  charCountEl.textContent = "0 characters";
  setStatus("Idle");
  sourceEl.focus();
});

copyBtn.addEventListener("click", async () => {
  if (!targetEl.value) return;
  try {
    await navigator.clipboard.writeText(targetEl.value);
    const original = copyBtn.textContent;
    copyBtn.textContent = "Copied!";
    setTimeout(() => (copyBtn.textContent = original), 1500);
  } catch {
    targetEl.select();
    document.execCommand("copy");
  }
});
