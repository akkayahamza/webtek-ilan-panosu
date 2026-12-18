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
