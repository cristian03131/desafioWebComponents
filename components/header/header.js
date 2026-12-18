export const renderizarHeader = (container = null) => {
     if(!container) return;
     
    const headerEl = document.createElement("header");
    headerEl.className = "header";

    const navEl = document.createElement("nav");
    navEl.className = "nav";

    const imgLogo = document.createElement("img");
    const logoLinkEl = document.createElement("a");
    imgLogo.src = "./assets/cristian.jpeg";
    imgLogo.alt = "";
    imgLogo.className = "img";

    logoLinkEl.append(imgLogo);
    logoLinkEl.setAttribute("aria-label", "Ir al inicio");
    logoLinkEl.href = "./index.html";

    const enlaces = [
        {label:"Portfolio",href:"./portfolio.html"},
        {label:"Servicios",href:"./servicios.html"},
        {label:"Contacto",href:"./contacto.html"},
    ]

    const btnEl = document.createElement("button");
    btnEl.type = "button";
    btnEl.className = "button";

    const ulEl = document.createElement("ul");
    ulEl.className = "ul";

    headerEl.append(logoLinkEl,navEl);
    navEl.append(ulEl,btnEl)

    enlaces.forEach(enlace => {
       const liEl = document.createElement("li");
       const aEl = document.createElement("a");

       aEl.href = `${enlace.href}`;
       aEl.className = "a";
       aEl.textContent = `${enlace.label}`;
       
       liEl.append(aEl);
       ulEl.append(liEl);
      
    })

    container.replaceChildren(headerEl);

    btnEl.setAttribute("aria-expanded", "false");
    btnEl.setAttribute("aria-label","Abrir menú");
    btnEl.textContent = "☰";

    btnEl.addEventListener('click', () => {
       const abierta = navEl.classList.toggle("is-open");
       btnEl.setAttribute("aria-expanded", String(abierta));
       btnEl.setAttribute("aria-label", abierta ? "Cerrar menú" : "Abrir menú");
       btnEl.textContent = abierta ? "✕" : "☰";
    })
}


