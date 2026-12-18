import { validateApplication } from "./dogrulama.js";

const dialog = document.querySelector("#basvuru");
const form = document.querySelector("#basvuru-formu");
const selected = document.querySelector("#secili-ilan");
const error = document.querySelector("#form-hata");
const note = form.elements.namedItem("note");
const counter = document.querySelector("#not-sayac");
let currentJob;
let trigger;

function clearError(field) {
  field.removeAttribute("aria-invalid");
  document.querySelector(`#${field.id}-hata`).textContent = "";
}

function updateCount() {
  counter.textContent = `${note.value.length} / ${note.maxLength}`;
}

export function openApplication(job, button) {
  currentJob = job;
  trigger = button;
  form.reset();
  for (const field of [form.elements.namedItem("name"), form.elements.namedItem("email"), note]) clearError(field);
  updateCount();
  error.textContent = "";
  selected.textContent = `${job.title} · ${job.company}`;
  dialog.showModal();
  selected.focus();
}

export function setupApplication(onSave, onSaved) {
  form.noValidate = true;
  for (const id of ["kapat", "vazgec"]) document.querySelector(`#${id}`).addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    currentJob = undefined;
    if (dialog.returnValue === "saved") {
      dialog.returnValue = "";
      onSaved();
    } else if (trigger?.isConnected) trigger.focus();
    trigger = undefined;
  });
  form.addEventListener("input", event => {
    if (event.target.hasAttribute("aria-invalid")) clearError(event.target);
    if (event.target === note) updateCount();
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!currentJob) return;
    const checked = validateApplication(Object.fromEntries(new FormData(form)));
    if (checked.message) {
      const field = form.elements.namedItem(checked.field);
      field.setAttribute("aria-invalid", "true");
      document.querySelector(`#${field.id}-hata`).textContent = checked.message;
      error.textContent = "";
      field.focus();
      return;
    }
    const saveError = onSave(currentJob);
    if (saveError) {
      error.textContent = saveError;
      return;
    }
    dialog.close("saved");
  });
}
