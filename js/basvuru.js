import { validateApplication } from "./dogrulama.js";

const section = document.querySelector("#basvuru");
const form = document.querySelector("#basvuru-formu");
const selected = document.querySelector("#secili-ilan");
const error = document.querySelector("#form-hata");
let currentJob;
let trigger;

export function openApplication(job, button) {
  currentJob = job;
  trigger = button;
  form.reset();
  error.textContent = "";
  selected.textContent = `${job.title} · ${job.company}`;
  section.hidden = false;
  selected.focus();
}

function closeApplication() {
  section.hidden = true;
  currentJob = undefined;
  trigger?.focus();
}

export function setupApplication(onSave) {
  form.noValidate = true;
  document.querySelector("#vazgec").addEventListener("click", closeApplication);
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!currentJob) return;
    const fields = Object.fromEntries(new FormData(form));
    const checked = validateApplication(fields);
    if (checked.message) {
      error.textContent = checked.message;
      form.elements.namedItem(checked.field).focus();
      return;
    }
    error.textContent = "";
    const saveError = onSave(currentJob, checked.values);
    if (saveError) {
      error.textContent = saveError;
      return;
    }
    closeApplication();
  });
}
