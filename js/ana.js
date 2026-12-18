import { readApplications, writeApplications } from "./depo.js";
import { setupApplication, openApplication } from "./basvuru.js";
import { getJobs, jobCard, filterJobs, element } from "./ilanlar.js";

const list = document.querySelector("#ilan-listesi");
const result = document.querySelector("#sonuc");
const filters = document.querySelector("#filtreler");
const query = document.querySelector("#arama");
const type = document.querySelector("#tur");
const city = document.querySelector("#sehir");
const records = document.querySelector("#basvuru-listesi");
const status = document.querySelector("#basvuru-durum");
const recordTitle = document.querySelector("#basvuru-liste-baslik");
const count = document.querySelector("#kayit-sayisi");
const dateFormat = new Intl.DateTimeFormat("tr-TR", { dateStyle: "medium" });
let jobs;
let applications = readApplications();

function removeApplication(jobId, index) {
  try {
    const next = applications.filter(item => item.jobId !== jobId);
    writeApplications(next);
    applications = next;
    renderApplications();
    render();
    const buttons = records.querySelectorAll("button");
    (buttons[Math.min(index, buttons.length - 1)] || recordTitle).focus();
    status.textContent = "Başvuru listenden kaldırıldı.";
  } catch {
    status.textContent = "Tarayıcı depolamaya izin vermedi. Kayıt kaldırılamadı.";
  }
}

function renderApplications() {
  count.textContent = applications.length;
  if (!applications.length) {
    const heading = element("strong", "", "Henüz kayıtlı başvurun yok.");
    records.replaceChildren(heading, element("p", "", "Bir ilandaki Başvur düğmesiyle ilk kaydını oluşturabilirsin."));
    return;
  }
  const ul = element("ul", "records");
  applications.forEach((application, index) => {
    const li = element("li");
    const details = element("div");
    const meta = element("div", "record-meta");
    meta.append(element("span", "", application.company));
    const date = new Date(application.date);
    if (!Number.isNaN(date.getTime())) {
      const time = element("time", "", dateFormat.format(date));
      time.dateTime = date.toISOString();
      meta.append(time);
    }
    details.append(element("strong", "", application.title), meta);
    const button = element("button", "btn secondary", "Kaldır");
    button.type = "button";
    button.setAttribute("aria-label", `${application.title} başvurusunu kaldır`);
    button.addEventListener("click", () => removeApplication(application.jobId, index));
    li.append(details, button);
    ul.append(li);
  });
  records.replaceChildren(ul);
}

setupApplication(job => {
  if (applications.some(item => item.jobId === job.id)) return "Bu ilan zaten başvurularında kayıtlı.";
  const next = [{ jobId: job.id, title: job.title, company: job.company, date: new Date().toISOString() }, ...applications];
  try {
    writeApplications(next);
    applications = next;
  } catch {
    return "Tarayıcı depolamaya izin vermedi. Başvuru kaydedilemedi.";
  }
}, () => {
  renderApplications();
  render();
  status.textContent = "Başvuru listene eklendi.";
  recordTitle.focus();
});
renderApplications();

function fillFilter(select, key) {
  const values = [...new Set(jobs.map(job => job[key]))].sort((a, b) => a.localeCompare(b, "tr"));
  select.replaceChildren(select.options[0], ...values.map(value => new Option(value)));
}

function render() {
  if (!jobs) return;
  const { value: search } = query;
  const items = filterJobs(jobs, { query: search, type: type.value, city: city.value });
  result.textContent = items.length === jobs.length ? `${jobs.length} ilan` : `${items.length} ilan bulundu`;
  if (!items.length) {
    const message = element("div", "empty");
    const button = element("button", "btn secondary", "Filtreleri temizle");
    button.type = "reset";
    button.setAttribute("form", filters.id);
    message.append(element("strong", "", "Aramana uygun ilan bulunamadı."), element("p", "", "Başka bir kelime dene veya filtreleri temizle."), button);
    list.replaceChildren(message);
    return;
  }
  const saved = new Set(applications.map(item => item.jobId));
  list.replaceChildren(...items.map(job => {
    const { card, action } = jobCard(job, saved.has(job.id));
    if (action.tagName === "BUTTON") action.addEventListener("click", () => openApplication(job, action));
    return card;
  }));
}

async function loadJobs() {
  list.setAttribute("aria-busy", "true");
  list.replaceChildren(element("p", "empty", "İlanlar yükleniyor…"));
  try {
    jobs = await getJobs();
    fillFilter(type, "type");
    fillFilter(city, "city");
    render();
  } catch {
    result.textContent = "";
    const message = element("div", "empty");
    const retry = element("button", "btn secondary", "Tekrar dene");
    retry.type = "button";
    retry.addEventListener("click", loadJobs, { once: true });
    message.append(element("strong", "", "İlanlar yüklenemedi."), element("p", "", "Bağlantını kontrol edip yeniden deneyebilirsin."), retry);
    list.replaceChildren(message);
  } finally {
    list.setAttribute("aria-busy", "false");
  }
}

filters.addEventListener("submit", event => event.preventDefault());
query.addEventListener("input", render);
type.addEventListener("change", render);
city.addEventListener("change", render);
filters.addEventListener("reset", event => {
  event.preventDefault();
  query.value = type.value = city.value = "";
  render();
  query.focus();
});
window.addEventListener("storage", event => {
  if (event.key !== null && event.key !== "webtek-basvurular-v1") return;
  applications = readApplications();
  renderApplications();
  render();
});
await loadJobs();
