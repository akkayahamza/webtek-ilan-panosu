import { readApplications, writeApplications } from "./depo.js";
import { setupApplication, openApplication } from "./basvuru.js";
import { getJobs, jobCard, filterJobs } from "./ilanlar.js";

const list = document.querySelector("#ilan-listesi");
const result = document.querySelector("#sonuc");
const filters = document.querySelector("#filtreler");
const query = document.querySelector("#arama");
const type = document.querySelector("#tur");
const city = document.querySelector("#sehir");
let jobs = [];
let applications = readApplications();
const records = document.querySelector("#basvuru-listesi");
const status = document.querySelector("#basvuru-durum");

function renderApplications() {
  if (!applications.length) {
    records.textContent = "Henüz kayıtlı başvuru yok.";
    return;
  }
  const ul = document.createElement("ul");
  ul.className = "records";
  for (const application of applications) {
    const li = document.createElement("li");
    const title = document.createElement("strong");
    title.textContent = application.title;
    const company = document.createElement("span");
    company.textContent = application.company;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn secondary";
    button.textContent = "Kaldır";
    button.setAttribute("aria-label", `${application.title} başvurusunu kaldır`);
    button.addEventListener("click", () => {
      const next = applications.filter(item => item.jobId !== application.jobId);
      try {
        writeApplications(next);
        applications = next;
        renderApplications();
        const target = records.querySelector("button") || document.querySelector(".masthead a:last-child");
        target.focus();
        status.textContent = "Başvuru listenden kaldırıldı.";
      } catch {
        status.textContent = "Tarayıcı depolamaya izin vermedi. Kayıt kaldırılamadı.";
      }
    });
    const details = document.createElement("div");
    details.append(title, company);
    li.append(details, button);
    ul.append(li);
  }
  records.replaceChildren(ul);
}

setupApplication(job => {
  if (applications.some(item => item.jobId === job.id)) {
    return "Bu ilan zaten başvurularında kayıtlı.";
  }
  const next = [{ jobId: job.id, title: job.title, company: job.company, date: new Date().toISOString() }, ...applications];
  try {
    writeApplications(next);
  } catch {
    return "Tarayıcı depolamaya izin vermedi. Başvuru kaydedilemedi.";
  }
  applications = next;
  renderApplications();
  status.textContent = "Başvuru listene eklendi.";
});
renderApplications();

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
  list.replaceChildren(...items.map(job => {
    const card = jobCard(job);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn";
    button.textContent = "Başvur";
    button.setAttribute("aria-label", `${job.title} ilanına başvur`);
    button.addEventListener("click", () => openApplication(job, button));
    card.append(button);
    return card;
  }));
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
