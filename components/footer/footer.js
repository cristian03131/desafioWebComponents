export const renderizarFooter = (container = null) => {
   if(!container) return;

   const footerEl = document.createElement("footer");
   footerEl.className = "footer";

   const contenedorFooterEl = document.createElement("div");
   contenedorFooterEl.className = "contenedorFooter";

    const contenedorFooterEnlacesEl = document.createElement("div");
   contenedorFooterEnlacesEl.className = "contenedorFooterEnlaces";

    const contenedorFooterIconosEl = document.createElement("div");
   contenedorFooterIconosEl.className = "contenedorFooterIconos";

   const linkEnlace = document.createElement("a");
   linkEnlace.className = "aLink";
   linkEnlace.href = "https://apx.school";
   linkEnlace.textContent = "©2022 - https://apx.school";

   const navEl = document.createElement("nav");
   navEl.className = "nav";

   const logoLinkEl = document.createElement("a");
   logoLinkEl.className = "a";

   const logoimgEl = document.createElement("img");
   logoimgEl.className = "imgLogo";
   logoimgEl.src = "./assets/cristian.jpeg";
   logoimgEl.alt = "";

   logoLinkEl.appendChild(logoimgEl);
   logoLinkEl.setAttribute("aria-label","ir al inicio");
   logoLinkEl.href = "./index.html";

   const logoLinkedinEl = document.createElement("img");
   logoLinkedinEl.className = "imgLogoApp";
   logoLinkedinEl.src = "./assets/icons/iconoLinkedin.png";
   logoLinkedinEl.alt = "";

   const logoGithubEl = document.createElement("img");
   logoGithubEl.className = "imgLogoApp";
   logoGithubEl.src = "./assets/icons/iconoGithub.png";
   logoGithubEl.alt = "";

   const logoGmailEl = document.createElement("img");
   logoGmailEl.className = "imgLogoApp";
   logoGmailEl.src = "./assets/icons/iconoGmail.png";
   logoGmailEl.alt = "";

   const linkLinkedinEl = document.createElement("a");
   linkLinkedinEl.className = "a";

    const linkGithubEl = document.createElement("a");
    linkGithubEl.className = "a";

    const linkGmailEl = document.createElement("a");
    linkGmailEl.className = "a";

    linkLinkedinEl.appendChild(logoLinkedinEl);
    linkLinkedinEl.setAttribute("aria-label","ir a linkedin");
    linkLinkedinEl.target = "_blank";
    linkLinkedinEl.rel = "noopener noreferrer";
    linkLinkedinEl.href = "https://www.linkedin.com/in/cristian-landeira";

    linkGithubEl.appendChild(logoGithubEl);
    linkGithubEl.setAttribute("aria-label","ir a github");
    linkGithubEl.target = "_blank";
    linkGithubEl.rel = "noopener noreferrer";
    linkGithubEl.href = "https://github.com/cristian03131";

    linkGmailEl.appendChild(logoGmailEl);
    linkGmailEl.setAttribute("aria-label","Enviar correo");
    linkGmailEl.href = "https://mail.google.com/mail/?view=cm&fs=1&to=cristian.manuel.landeira@gmail.com";
    linkGmailEl.target = "_blank";
    linkGmailEl.rel = "noopener noreferrer";




   const enlaces = [
    {label:"Home", href:"./index.html"},
    {label:"Portfolio", href:"./portfolio.html"},
    {label:"Servicios", href:"./servicios.html"},
    {label:"Contacto", href:"./contacto.html"},
   ]

   const ulEl = document.createElement("ul");

   footerEl.appendChild(contenedorFooterEl);
   contenedorFooterEl.append(logoLinkEl,contenedorFooterEnlacesEl,contenedorFooterIconosEl,linkEnlace);
   contenedorFooterEnlacesEl.appendChild(navEl);
   navEl.appendChild(ulEl);

   const iconoHome = document.createElement("img");
   iconoHome.className = "imgIconosEnlaces";
   iconoHome.src = `./assets/icons/home.svg`;
   iconoHome.alt = "Icono de home";

   const iconoPortfolio = document.createElement("img");
   iconoPortfolio.className = "imgIconosEnlaces";
   iconoPortfolio.src = `./assets/icons/portfolio.svg`;
   iconoPortfolio.alt = "Icono de portfolio";

   const iconoPhone = document.createElement("img");
   iconoPhone.className = "imgIconosEnlaces";
   iconoPhone.src = `./assets/icons/phone.svg`;
   iconoPhone.alt = "Icono de phone";

   const iconoServicios = document.createElement("img");
   iconoServicios.className = "imgIconosEnlaces";
   iconoServicios.src = `./assets/icons/user.svg`;
   iconoServicios.alt = "Icono de user";

   

   const iconos = [iconoHome,iconoPortfolio, iconoServicios, iconoPhone];


   enlaces.forEach((enlace, i) => {
    const liEl = document.createElement("li");
    const aEl = document.createElement("a");
    aEl.className = "a";
    aEl.href = `${enlace.href}`;
    aEl.append(iconos[i],enlace.label);
    liEl.appendChild(aEl);
    ulEl.appendChild(liEl);
    
   })
   
   contenedorFooterIconosEl.append(linkLinkedinEl,linkGithubEl,linkGmailEl);
   container.replaceChildren(footerEl);
  

}