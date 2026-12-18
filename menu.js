// menu a tre lineette sul telefono; senza JavaScript restano i link normali
const barra = document.querySelector(".barra"), tasto = barra.querySelector(".lineette");
document.documentElement.classList.add("con-menu");
const apri = si => { barra.classList.toggle("aperta", si); tasto.setAttribute("aria-expanded", si); };
tasto.addEventListener("click", () => apri(!barra.classList.contains("aperta")));
addEventListener("keydown", e => { if (e.key === "Escape" && barra.classList.contains("aperta")) { apri(false); tasto.focus(); } });
