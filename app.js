const MODELS = [
  { group: "OpenAI", label: "ChatGPT", value: "OpenAI ChatGPT" },
  { group: "OpenAI", label: "GPT-6.2 Astra", value: "OpenAI GPT-6.2 Astra" },
  { group: "OpenAI", label: "GPT-6.2 Sol", value: "OpenAI GPT-6.2 Sol" },
  { group: "OpenAI", label: "GPT-6.1 Terra", value: "OpenAI GPT-6.1 Terra" },
  { group: "OpenAI", label: "GPT-6 Luna", value: "OpenAI GPT-6 Luna" },
  { group: "Anthropic", label: "Claude Fable 5.2", value: "Anthropic Claude Fable 5.2" },
  { group: "Anthropic", label: "Claude Opus 5.5", value: "Anthropic Claude Opus 5.5" },
  { group: "Anthropic", label: "Claude Sonnet 5.5", value: "Anthropic Claude Sonnet 5.5" },
  { group: "Anthropic", label: "Claude Haiku 5.5", value: "Anthropic Claude Haiku 5.5" },
  { group: "Google", label: "Gemini 4 Carbon", value: "Google Gemini 4 Carbon" },
  { group: "Google", label: "Gemini 4 Neon", value: "Google Gemini 4 Neon" },
  { group: "Google", label: "Gemini 4 Hydrogen", value: "Google Gemini 4 Hydrogen" },
  { group: "Google", label: "Gemini 3.8 Flash", value: "Google Gemini 3.8 Flash" },
  { group: "More models", label: "Microsoft Copilot", value: "Microsoft Copilot" },
  { group: "More models", label: "Perplexity Sonar", value: "Perplexity Sonar" },
  { group: "More models", label: "Meta Muse Wonder", value: "Meta Muse Wonder" },
  { group: "More models", label: "Meta Muse Spark 1.3", value: "Meta Muse Spark 1.3" },
  { group: "More models", label: "Meta Muse Ember", value: "Meta Muse Ember" },
  { group: "More models", label: "DeepSeek V4.1 Flash", value: "DeepSeek V4.1 Flash" },
  { group: "More models", label: "DeepSeek V4 Pro", value: "DeepSeek V4 Pro" },
  { group: "More models", label: "Mistral Large 4", value: "Mistral Large 4" },
  { group: "More models", label: "Mistral Small 4", value: "Mistral Small 4" },
  { group: "More models", label: "Grok 4.7", value: "xAI Grok 4.7" },
  { group: "", label: "Other model…", value: "Other model" }
];

const TEMPLATES = [
  {
    value: "email",
    label: "Email",
    request: "Draft an email to [recipient] about [purpose].",
    context: "Recipient: [name or role]\nRelationship: [how you know them]\nKey details: [relevant facts]",
    requirements: "Use a clear subject line\nKeep the tone [professional, friendly, etc.]\nInclude a clear next step if needed",
    format: "",
    tone: "Professional and friendly",
    audience: "[recipient]",
    length: "medium"
  },
  {
    value: "study-plan",
    label: "Study plan",
    request: "Create a study plan for [subject or exam] over [time period].",
    context: "Current level: [starting point]\nAvailable study time: [hours per day or week]\nImportant dates: [exam or milestones]",
    requirements: "Break topics into manageable sessions\nInclude review and practice\nSchedule realistic breaks and checkpoints",
    format: "Use numbered steps, and include only steps needed to fulfill the request.",
    tone: "Encouraging and practical",
    audience: "A learner studying [subject or exam]",
    length: "medium"
  },
  {
    value: "kids-worksheet",
    label: "Kids' worksheet",
    request: "Create a printable worksheet for children ages [age range] about [topic].",
    context: "Learning level: [level]\nTime available: [minutes]\nMaterials: [optional materials]",
    requirements: "Use age-appropriate language\nGive clear directions\nInclude an answer key at the end",
    format: "",
    tone: "Playful and encouraging",
    audience: "Children ages [age range]",
    length: "medium"
  },
  {
    value: "presentation-outline",
    label: "Presentation outline",
    request: "Create a presentation outline about [topic] for [audience], approximately [number] slides.",
    context: "Purpose: [inform, persuade, teach, etc.]\nTime limit: [minutes]\nAudience knowledge: [beginner, intermediate, or advanced]",
    requirements: "Give each slide a clear title\nUse a logical progression\nInclude a brief opening and conclusion",
    format: "Use numbered steps, and include only steps needed to fulfill the request.",
    tone: "Clear and engaging",
    audience: "[audience]",
    length: "medium"
  },
  {
    value: "code-review",
    label: "Code review",
    request: "Review the code or diff below for correctness and maintainability.",
    context: "Paste the code or diff here. Include the language and intended behavior.",
    requirements: "Prioritize concrete bugs and risks\nReference relevant code or lines\nIf no issues are found, say so briefly",
    format: "",
    tone: "Objective and constructive",
    audience: "The code author or maintainer",
    length: "medium"
  },
  {
    value: "summary",
    label: "Summary",
    request: "Summarize the text below.",
    context: "Paste the source text here. Intended reader: [audience].",
    requirements: "Preserve the main points\nKeep claims faithful to the source\nMention important caveats",
    format: "Use a concise, plain-language response.",
    tone: "Neutral",
    audience: "[audience]",
    length: "short"
  }
];

const HISTORY_STORAGE_KEY = "pointspec.savedBriefs.v1";
const EXAMPLE_BRIEF = {
  request: "Explain how a REST API works to a beginner in under 200 words.",
  context: "The reader has no programming experience.",
  requirements: ["Use one simple analogy", "Keep technical terms to a minimum"],
  tone: "Clear and friendly",
  audience: "A beginner with no programming experience",
  length: "short",
  format: ""
};

const form = document.querySelector("#prompt-form");
const requestInput = document.querySelector("#request");
const contextInput = document.querySelector("#context");
const requirementsInput = document.querySelector("#requirements");
const templateSelect = document.querySelector("#template");
const toneInput = document.querySelector("#tone");
const audienceInput = document.querySelector("#audience");
const targetSelect = document.querySelector("#ai-target");
const customAiInput = document.querySelector("#custom-ai");
const formatSelect = document.querySelector("#format");
const lengthSelect = document.querySelector("#length");
const scopeLockInput = document.querySelector("#scope-lock-toggle");
const scopeLockPanel = document.querySelector("#scope-lock-panel");
const scopeLockTitle = document.querySelector("#scope-lock-title");
const scopeLockDescription = document.querySelector("#scope-lock-description");
const scopeLockState = document.querySelector("#scope-lock-state");
const promptText = document.querySelector("#prompt-text");
const promptNote = document.querySelector("#prompt-note");
const previewExampleLabel = document.querySelector("#preview-example-label");
const copyButton = document.querySelector("#copy-button");
const copyLabel = document.querySelector("#copy-label");
const outputCount = document.querySelector("#output-count");
const saveBriefButton = document.querySelector("#save-brief-button");
const historyStatus = document.querySelector("#history-status");
const historyEmpty = document.querySelector("#history-empty");
const historyList = document.querySelector("#history-list");
let savedBriefs = [];
let historyAvailable = true;
let copyResetTimer;

const countWords = (text) => text.trim() ? text.trim().split(/\s+/).length : 0;

function populateModelOptions() {
  const groups = new Map();

  MODELS.forEach((model) => {
    let parent = targetSelect;
    if (model.group) {
      if (!groups.has(model.group)) {
        const group = document.createElement("optgroup");
        group.label = model.group;
        groups.set(model.group, group);
        targetSelect.append(group);
      }
      parent = groups.get(model.group);
    }

    const option = document.createElement("option");
    option.value = model.value;
    option.textContent = model.label;
    parent.append(option);
  });
}

function populateTemplateOptions() {
  TEMPLATES.forEach((template) => {
    const option = document.createElement("option");
    option.value = template.value;
    option.textContent = template.label;
    templateSelect.append(option);
  });
}

function applyTemplate() {
  const template = TEMPLATES.find((item) => item.value === templateSelect.value);
  if (!template) return;

  requestInput.value = template.request;
  contextInput.value = template.context;
  requirementsInput.value = template.requirements;
  toneInput.value = template.tone;
  audienceInput.value = template.audience;
  formatSelect.value = template.format;
  lengthSelect.value = template.length;
  templateSelect.value = "";
  updateAll();
}

function isSavedBrief(value) {
  if (!value || typeof value !== "object" || typeof value.id !== "string" ||
      typeof value.title !== "string" || typeof value.savedAt !== "string" ||
      !value.brief || typeof value.brief !== "object") {
    return false;
  }

  const brief = value.brief;
  return ["request", "context", "requirements", "tone", "audience", "length", "format", "target", "customModel"]
    .every((key) => typeof brief[key] === "string") &&
    typeof brief.scopeLock === "boolean";
}

function setHistoryStatus(message, isError = false) {
  historyStatus.textContent = message;
  historyStatus.hidden = !message;
  historyStatus.classList.toggle("is-error", isError);
}

function renderSavedBriefs() {
  historyList.replaceChildren();
  historyEmpty.hidden = savedBriefs.length > 0;

  savedBriefs.forEach((entry) => {
    const item = document.createElement("li");
    item.className = "history-item";

    const details = document.createElement("details");
    const summary = document.createElement("summary");
    const title = document.createElement("span");
    title.className = "history-title";
    title.textContent = entry.title.length > 72 ? `${entry.title.slice(0, 72).trim()}…` : entry.title;
    const savedAt = document.createElement("span");
    savedAt.className = "history-date";
    savedAt.textContent = new Date(entry.savedAt).toLocaleString();
    summary.append(title, savedAt);
    details.append(summary);

    const fields = document.createElement("div");
    fields.className = "history-fields";
    [
      ["Request", entry.brief.request],
      ["Context", entry.brief.context],
      ["Must-have details", entry.brief.requirements],
      ["Tone", entry.brief.tone],
      ["Audience", entry.brief.audience],
      ["Length", entry.brief.length],
      ["Response format", entry.brief.format],
      ["Scope lock", entry.brief.scopeLock ? "On" : "Off"],
      ["Model", entry.brief.customModel || entry.brief.target]
    ].forEach(([label, value]) => {
      if (!value) return;
      const field = document.createElement("p");
      const fieldLabel = document.createElement("strong");
      fieldLabel.textContent = `${label}: `;
      const fieldValue = document.createElement("span");
      fieldValue.textContent = value;
      field.append(fieldLabel, fieldValue);
      fields.append(field);
    });
    details.append(fields);

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-brief-button";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete saved brief: ${entry.title}`);
    deleteButton.addEventListener("click", () => deleteSavedBrief(entry.id));

    item.append(details, deleteButton);
    historyList.append(item);
  });
}

function initializeSavedBriefs() {
  try {
    const stored = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    if (!Array.isArray(parsed) || !parsed.every(isSavedBrief)) {
      throw new Error("Saved brief data has an invalid format.");
    }
    savedBriefs = parsed;
  } catch (error) {
    historyAvailable = false;
    setHistoryStatus("Saved briefs could not be read from local storage. Check browser storage and reload.", true);
  }

  renderSavedBriefs();
}

function getCurrentBrief() {
  return {
    request: requestInput.value,
    context: contextInput.value,
    requirements: requirementsInput.value,
    tone: toneInput.value,
    audience: audienceInput.value,
    length: lengthSelect.value,
    format: formatSelect.value,
    target: targetSelect.value,
    customModel: customAiInput.value,
    scopeLock: scopeLockInput.checked
  };
}

function saveBrief() {
  const brief = getCurrentBrief();
  if (!brief.request.trim() || !historyAvailable) return;

  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    title: brief.request.trim(),
    savedAt: new Date().toISOString(),
    brief
  };
  const nextSavedBriefs = [entry, ...savedBriefs];

  try {
    window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(nextSavedBriefs));
  } catch (error) {
    setHistoryStatus("Could not save the brief. Browser storage may be unavailable or full.", true);
    return;
  }

  savedBriefs = nextSavedBriefs;
  renderSavedBriefs();
  setHistoryStatus("Brief saved on this device.");
}

function deleteSavedBrief(id) {
  const nextSavedBriefs = savedBriefs.filter((entry) => entry.id !== id);
  try {
    window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(nextSavedBriefs));
  } catch (error) {
    setHistoryStatus("Could not delete the brief from browser storage.", true);
    return;
  }

  savedBriefs = nextSavedBriefs;
  renderSavedBriefs();
  setHistoryStatus("Brief deleted.");
}

function updateCounter(input, counter) {
  counter.textContent = `${input.value.length} / ${input.maxLength}`;
}

function getPromptStyle() {
  const model = targetSelect.value;
  if (model.startsWith("Anthropic ")) {
    return { family: "claude", note: "Claude style: structured prompt sections." };
  }
  if (model.startsWith("OpenAI ")) {
    return { family: "openai", note: "OpenAI style: concise, direct instructions." };
  }
  if (model.startsWith("Google ")) {
    return { family: "google", note: "Gemini style: labeled task and context." };
  }
  return { family: "general", note: "General style: balanced prompt structure." };
}

function formatPrompt({ request, target, context, tone, audience, length, requirements, format, scopeLock }) {
  const style = getPromptStyle();
  const sections = [];

  if (style.family === "claude") {
    sections.push(`You are responding for ${target}.`);
    sections.push(`## Task\n${request}`);
    if (context) sections.push(`## Context\n${context}`);
    if (tone) sections.push(`## Tone\n${tone}`);
    if (audience) sections.push(`## Audience\n${audience}`);
    if (length) sections.push(`## Length\n${length}`);
    if (requirements.length) {
      sections.push(`## Must-have details\n${requirements.map((item) => `- ${item}`).join("\n")}`);
    }
    if (format) sections.push(`## Response format\n${format}`);
    if (scopeLock) {
      sections.push("## Scope\nFulfill only the request and its stated must-have details. Do not add tasks, features, suggestions, assumptions, or unrelated information. If essential information is missing, ask one concise clarifying question instead of guessing.");
    }
  } else if (style.family === "openai") {
    sections.push(`For ${target}, fulfill this request:\n${request}`);
    if (context) sections.push(`Context: ${context}`);
    if (tone) sections.push(`Tone: ${tone}`);
    if (audience) sections.push(`Audience: ${audience}`);
    if (length) sections.push(`Length: ${length}`);
    if (requirements.length) sections.push(`Include: ${requirements.join("; ")}`);
    if (format) sections.push(`Format: ${format}`);
    if (scopeLock) {
      sections.push("Stay within the request and its required details. Ask one brief clarifying question only if essential information is missing.");
    }
  } else if (style.family === "google") {
    sections.push(`Task\n${request}`);
    if (context) sections.push(`Context\n${context}`);
    if (tone) sections.push(`Tone\n${tone}`);
    if (audience) sections.push(`Audience\n${audience}`);
    if (length) sections.push(`Length\n${length}`);
    if (requirements.length) {
      sections.push(`Requirements\n${requirements.map((item) => `- ${item}`).join("\n")}`);
    }
    if (format) sections.push(`Response format\n${format}`);
    if (scopeLock) {
      sections.push("Boundaries\nStay within the task and listed requirements. If essential information is missing, ask one concise question rather than guessing.");
    }
  } else {
    sections.push(`You are responding to this request for ${target}.\n\nREQUEST\n${request}`);
    if (context) sections.push(`RELEVANT CONTEXT\n${context}`);
    if (tone) sections.push(`TONE\n${tone}`);
    if (audience) sections.push(`AUDIENCE\n${audience}`);
    if (length) sections.push(`LENGTH\n${length}`);
    if (requirements.length) {
      sections.push(`MUST-HAVE DETAILS\n${requirements.map((item) => `- ${item}`).join("\n")}`);
    }
    if (format) sections.push(`RESPONSE FORMAT\n${format}`);
    if (scopeLock) {
      sections.push("SCOPE\nFulfill only the request and its stated must-have details. Do not add tasks, features, suggestions, assumptions, or unrelated information. If essential information is missing, ask one concise clarifying question instead of guessing.");
    }
  }

  return sections.join("\n\n");
}

function buildPrompt() {
  const request = requestInput.value.trim();
  const target = targetSelect.value === "Other model"
    ? customAiInput.value.trim() || "your chosen model"
    : targetSelect.value;
  const selectedFormat = formatSelect.value;
  const hasRequest = Boolean(request);
  const brief = hasRequest
    ? {
      request,
      target,
      context: contextInput.value.trim(),
      tone: toneInput.value.trim(),
      audience: audienceInput.value.trim(),
      length: lengthSelect.value,
      requirements: requirementsInput.value.split(/\r?\n/).map((line) => line.trim()).filter(Boolean),
      format: formatSelect.value,
      scopeLock: scopeLockInput.checked
    }
    : { ...EXAMPLE_BRIEF, target, scopeLock: scopeLockInput.checked };
  const prompt = formatPrompt(brief);
  const style = getPromptStyle();

  promptNote.textContent = style.note;
  promptNote.hidden = !hasRequest;
  previewExampleLabel.hidden = hasRequest;
  promptText.textContent = prompt;
  promptText.hidden = false;
  copyButton.disabled = !hasRequest;
  outputCount.textContent = `${countWords(prompt)} words`;
  document.querySelector("#target-label").textContent = `For ${target}`;
  document.querySelector("#format-label").textContent = selectedFormat
    ? formatSelect.options[formatSelect.selectedIndex].text
    : "Flexible format";
}

function updateCopyLabel(label) {
  copyLabel.textContent = label;
  window.clearTimeout(copyResetTimer);
  if (label !== "Copy prompt") {
    copyResetTimer = window.setTimeout(() => {
      copyLabel.textContent = "Copy prompt";
    }, 1800);
  }
}

async function copyPrompt() {
  if (!promptText.textContent) return;
  try {
    if (window.pointSpec && typeof window.pointSpec.copyText === "function") {
      await window.pointSpec.copyText(promptText.textContent);
    } else {
      await navigator.clipboard.writeText(promptText.textContent);
    }
    updateCopyLabel("Copied!");
  } catch (error) {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(promptText);
    selection.removeAllRanges();
    selection.addRange(range);
    updateCopyLabel("Select & copy");
  }
}

function syncCustomAi() {
  const isCustom = targetSelect.value === "Other model";
  customAiInput.hidden = !isCustom;
  customAiInput.setAttribute("aria-required", String(isCustom));
}

function syncScopeLock() {
  const isEnabled = scopeLockInput.checked;
  scopeLockPanel.classList.toggle("is-off", !isEnabled);
  scopeLockTitle.textContent = `Scope lock is ${isEnabled ? "on" : "off"}`;
  scopeLockDescription.textContent = isEnabled
    ? "Keep responses focused on your request."
    : "No scope instruction will be added to the prompt.";
  scopeLockState.textContent = isEnabled ? "ON" : "OFF";
}

function loadExample() {
  requestInput.value = "Explain how a REST API works to a beginner in under 200 words.";
  contextInput.value = "The reader has no programming experience.";
  requirementsInput.value = "Use one simple analogy\nKeep technical terms to a minimum";
  toneInput.value = "Clear and friendly";
  audienceInput.value = "A beginner with no programming experience";
  lengthSelect.value = "short";
  formatSelect.value = "Use a concise, plain-language response.";
  updateAll();
  requestInput.focus();
}

function updateAll() {
  updateCounter(requestInput, document.querySelector("#request-count"));
  updateCounter(contextInput, document.querySelector("#context-count"));
  updateCounter(requirementsInput, document.querySelector("#requirements-count"));
  saveBriefButton.disabled = !requestInput.value.trim() || !historyAvailable;
  buildPrompt();
  updateCopyLabel("Copy prompt");
}

form.addEventListener("input", updateAll);
form.addEventListener("change", updateAll);
targetSelect.addEventListener("change", () => {
  syncCustomAi();
  updateAll();
});
scopeLockInput.addEventListener("change", () => {
  syncScopeLock();
  updateAll();
});
customAiInput.addEventListener("input", updateAll);
copyButton.addEventListener("click", copyPrompt);
document.querySelector("#sample-button").addEventListener("click", loadExample);
templateSelect.addEventListener("change", applyTemplate);
saveBriefButton.addEventListener("click", saveBrief);

populateModelOptions();
populateTemplateOptions();
initializeSavedBriefs();
syncCustomAi();
syncScopeLock();
updateAll();
