export const obtenerUrlSegura = (rawUrl) => {
  if (typeof rawUrl !== "string") return "";

  const valor = rawUrl.trim();
  if (!valor) return "";

  try {
    const parsed = new URL(valor, window.location.origin);
    const protocolosPermitidos = ["https:", "http:"];

    if (!protocolosPermitidos.includes(parsed.protocol)) {
      return "";
    }

    return parsed.href;
  } catch {
    return "";
  }
};

export const createCard = (datos = {}) => {
  if (!datos || typeof datos !== "object") return null;

  const { src, alt, titulo, descripcion, url } = datos;
  if (typeof src !== "string") return null;

  const srcSeguro = obtenerUrlSegura(src);

  if(!srcSeguro) return null;

     const altLimpia = alt ? alt.trim() : "";
     const tituloLimpio = titulo ? titulo.trim() : "Vista previa";
  
     const altL = !altLimpia ? `imagen de ${tituloLimpio}` : altLimpia;
  
  
  const descripcionLimpia = descripcion
    ? descripcion.trim()
    : `descripcion de ${altL}`;

  const articleEl = document.createElement("article");
  articleEl.classList.add("card");
  const imgEl = document.createElement("img");
  const h2El = document.createElement("h2");
  const pEl = document.createElement("p");

  imgEl.src = srcSeguro;
  imgEl.alt = altL;
  h2El.textContent = tituloLimpio;
  pEl.textContent = descripcionLimpia;

  const urlSegura = obtenerUrlSegura(url);

  if (urlSegura) {
    const aEl = document.createElement("a");
    aEl.target = "_blank";
    aEl.rel = "noopener noreferrer";
    aEl.href = urlSegura;
    aEl.textContent = tituloLimpio;
    articleEl.append(imgEl, h2El, pEl, aEl);
  } else {
    articleEl.append(imgEl, h2El, pEl);
  }

  return articleEl;
};

export const renderizarGrillaCards = (container, items = []) => {
  if (!container || typeof container.replaceChildren !== "function") return [];
  if (!Array.isArray(items)) return [];

  container.classList.add("grilla-cards");

  const cards = items
    .map((item) => createCard(item))
    .filter(Boolean);

  container.replaceChildren(...cards);
  return cards;
};
