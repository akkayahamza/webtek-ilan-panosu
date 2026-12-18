import { getJobs, jobCard, searchJobs } from "./ilanlar.js";

const list = document.querySelector("#ilan-listesi");
const result = document.querySelector("#sonuc");
let jobs = [];

function render(items) {
  result.textContent = `${items.length} ilan`;
  list.replaceChildren(...items.map(jobCard));
}

try {
  jobs = await getJobs();
  const query = document.querySelector("#arama");
  document.querySelector("#filtreler").addEventListener("submit", event => event.preventDefault());
  query.addEventListener("input", () => render(searchJobs(jobs, query.value)));
  render(jobs);
} catch (error) {
  list.textContent = error.message;
}
