export function formatDateISOToDDMMYYYY(iso) {
  const d = new Date(iso);
  const dd = String(d.getDate()).padStart(2,'0');
  const mm = String(d.getMonth()+1).padStart(2,'0');
  const yyyy = d.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

export function toMeters(cmString) {
  const cm = Number(cmString);
  if (isNaN(cm)) return 'unknown';
  return (cm / 100).toFixed(2) + ' m';
}

export function toKg(massString) {
  const m = Number(String(massString).replace(',',''));
  if (isNaN(m)) return 'unknown';
  return m + ' kg';
}

export function getPicsumForId(id){
  // use a deterministic seed so same id => same image
  return `https://picsum.photos/seed/sw-${id}/400/300`;
}
