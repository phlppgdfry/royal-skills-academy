export type SearchEntry = { id:string; type:"les"|"case"|"begrip"; domain:string; title:string; text:string; href:string };
const normalized = (s:string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("nl-BE");
export function searchContent(entries: SearchEntry[], query:string, type = "", domain = "") {
  const terms = normalized(query.trim().slice(0,200)).split(/\s+/).filter(Boolean);
  return entries.filter(e => (!type || e.type === type) && (!domain || e.domain === domain) && terms.every(t => normalized(`${e.title} ${e.text}`).includes(t)));
}
