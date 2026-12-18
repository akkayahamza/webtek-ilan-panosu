const key = "webtek-basvurular-v1";

export function readApplications() {
  try {
    const entries = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(entries) ? entries.filter(entry => entry && typeof entry.jobId === "string" && typeof entry.title === "string" && typeof entry.company === "string") : [];
  } catch {
    return [];
  }
}

export function writeApplications(entries) {
  localStorage.setItem(key, JSON.stringify(entries));
}
