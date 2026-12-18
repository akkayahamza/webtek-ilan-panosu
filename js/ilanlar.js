export async function getJobs() {
  const response = await fetch(new URL("../data/ilanlar.json", import.meta.url));
  if (!response.ok) throw new Error("İlan dosyası okunamadı.");
  const jobs = await response.json();
  if (!Array.isArray(jobs)) throw new Error("İlan listesi geçerli değil.");
  return jobs;
}

export function element(tag, className, label) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (label !== undefined) el.textContent = label;
  return el;
}

export function jobCard(job, isSaved) {
  const card = element("article", "job");
  card.dataset.kind = job.type === "Staj" ? "intern" : "job";
  const logo = element("span", "monogram", job.company.split(/\s+/).slice(0, 2).map(part => part[0]).join("").toLocaleUpperCase("tr-TR"));
  logo.setAttribute("aria-hidden", "true");
  const head = element("div", "job-head");
  head.append(logo, element("span", "badge", job.type));
  const heading = element("div", "job-title");
  heading.append(element("h3", "", job.title), element("p", "company", job.company));
  const foot = element("div", "job-foot");
  const action = isSaved ? element("a", "btn is-saved", "Kaydedildi ✓") : element("button", "btn", "Başvur");
  if (isSaved) {
    action.href = "#basvurular";
    action.setAttribute("aria-label", `${job.title} başvuru kaydına git`);
  } else {
    action.type = "button";
    action.setAttribute("aria-label", `${job.title} ilanına başvur`);
  }
  foot.append(element("p", "meta", [job.city, job.mode].join(" · ")), action);
  card.append(head, heading, element("p", "description", job.description), foot);
  return { card, action };
}

export function normalize(text) {
  return text.toLocaleLowerCase("tr-TR").normalize("NFD")
    .replace(/\p{M}/gu, "").replaceAll("ı", "i").trim();
}

export function searchJobs(jobs, query = "") {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  return jobs.filter(job => {
    const searchable = normalize([job.title, job.company, job.type, job.city, job.mode, job.description].join(" "));
    return words.every(word => searchable.includes(word));
  });
}

export function filterJobs(jobs, { query = "", type = "", city = "" } = {}) {
  return searchJobs(jobs, query).filter(job =>
    (!type || job.type === type) && (!city || job.city === city)
  );
}
