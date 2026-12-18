import { getJobs, jobCard, filterJobs } from "./ilanlar.js";

const list = document.querySelector("#ilan-listesi");
const result = document.querySelector("#sonuc");
const filters = document.querySelector("#filtreler");
const query = document.querySelector("#arama");
const type = document.querySelector("#tur");
const city = document.querySelector("#sehir");
let jobs = [];

function fillFilter(select, key) {
  const values = [...new Set(jobs.map(job => job[key]))].sort((a, b) => a.localeCompare(b, "tr"));
  select.append(...values.map(value => new Option(value)));
}

function render() {
  const items = filterJobs(jobs, { query: query.value, type: type.value, city: city.value });
  result.textContent = `${items.length} ilan`;
  if (!items.length) {
    const message = document.createElement("p");
    message.className = "empty";
    message.textContent = "Bu aramaya uygun ilan bulunamadı. Filtreleri değiştirip tekrar dene.";
    list.replaceChildren(message);
    return;
  }
  list.replaceChildren(...items.map(jobCard));
}

try {
  jobs = await getJobs();
  fillFilter(type, "type");
  fillFilter(city, "city");
  filters.addEventListener("submit", event => event.preventDefault());
  query.addEventListener("input", render);
  type.addEventListener("change", render);
  city.addEventListener("change", render);
  render();
} catch (error) {
  list.textContent = error.message;
}
