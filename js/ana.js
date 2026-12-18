import { getJobs, jobCard } from "./ilanlar.js";

const list = document.querySelector("#ilan-listesi");
const result = document.querySelector("#sonuc");
let jobs = [];

function render(items) {
  result.textContent = `${items.length} ilan`;
  list.replaceChildren(...items.map(jobCard));
}

try {
  jobs = await getJobs();
  render(jobs);
} catch (error) {
  list.textContent = error.message;
}
