export async function getJobs() {
  const response = await fetch(new URL("../data/ilanlar.json", import.meta.url));
  if (!response.ok) throw new Error("İlan dosyası okunamadı.");
  return response.json();
}

export function jobCard(job) {
  const card = document.createElement("article");
  card.className = "job";
  const parts = [
    ["span", "badge", job.type], ["h3", "", job.title],
    ["p", "company", job.company], ["p", "meta", [job.city, job.mode].join(" · ")],
    ["p", "description", job.description],
  ];
  for (const [tag, className, label] of parts) {
    const el = document.createElement(tag);
    el.className = className;
    el.textContent = label;
    card.append(el);
  }
  return card;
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
