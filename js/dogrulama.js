export function validateApplication(fields) {
  const values = Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, String(value).trim()]));
  if (!values.name || values.name.length < 3 || values.name.length > 100) {
    return { field: "name", message: "Ad soyad 3–100 karakter olmalı." };
  }
  if (!values.email || values.email.length > 150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    return { field: "email", message: "Geçerli bir e-posta adresi gir." };
  }
  if (!values.note || values.note.length < 10 || values.note.length > 600) {
    return { field: "note", message: "Başvuru notu 10–600 karakter olmalı." };
  }
  return { values };
}
