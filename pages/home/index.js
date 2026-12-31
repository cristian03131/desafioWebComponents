import { renderizarHeader} from "../../components/header/header.js";
import { renderizarFooter } from "../../components/footer/footer.js";
import { renderizarFormContact } from "../../components/contact-form/contact-form.js";

const invocarComponenteHeader = () => {
    const header = document.getElementById("header-container");
    if (header) {
            renderizarHeader(header);
        }
}

const renderizarBienvenida = async () => {
   
    try{
        const contenedorEl = document.getElementById("contenedor-bienvenida");

        if(!contenedorEl) return null;
        
        const spanElHola = document.createElement("span");
        const spanElSoy = document.createElement("span");
        const spanElNombre = document.createElement("span");
        const h2El = document.createElement("h2");
        const imgEl = document.createElement("img");

        spanElHola.className ="texto-blanco";
        spanElSoy.className ="texto-celeste";
        spanElNombre.className ="texto-celeste";
        
        const res = await fetch("https://cdn.contentful.com/spaces/s9kvom8dajax/environments/master/entries?access_token=wYklfL_GY7rc-O5yfsroB8a2dQaEd56HNy_QwRLvV_M&content_type=bienvenida")

        if(!res.ok) throw Error("Hubo un error al procesar los datos");

        const data = await res.json();
        
        const primeraEntrada = data.items?.[0];
        if(!primeraEntrada) return null;
        const tituloRaw = (primeraEntrada?.fields?.titulo ?? "").trim();
        const [, saludo = "", prefijo = "", nombre = ""] =
        tituloRaw.match(/^(\S+)\s+(\S+)\s*(.*)$/) ?? [];
        
       
        const idImg = primeraEntrada.fields.imagen?.sys?.id;
        spanElHola.textContent = saludo;
        spanElSoy.textContent = prefijo;
        spanElNombre.textContent = nombre;
        const assetEncontrado = data.includes?.Asset?.find(obj => idImg === obj.sys?.id);
        const urlImagen = assetEncontrado?.fields?.file?.url;
        if(!urlImagen) return null;
        imgEl.src = urlImagen.startsWith("//") ? "https:" + urlImagen : urlImagen;
        imgEl.alt = "Ilustración vectorial de un cohete para la sección de bienvenida";

       

         const nodosTitulo = [spanElHola];

        if (prefijo) {
            nodosTitulo.push(document.createElement("br"), spanElSoy);
        }

        if (nombre) {
            const brNombre = document.createElement("br");
            brNombre.className = "br-mobile";
            nodosTitulo.push(brNombre, " ", spanElNombre);
        }

         h2El.replaceChildren(...nodosTitulo);
         contenedorEl.replaceChildren(h2El, imgEl);
         
         return;

    }catch(error){
        console.error("Hubo un error al procesar los datos", error);
    }
}



const invocarComponenteContactForm = () => {
    const form = document.getElementById("form-container");
    if (form) {
            renderizarFormContact(form);
        }
}

const invocarComponenteFooter = () => {
    const footer = document.getElementById("footer-container");
    if (footer) {
        renderizarFooter(footer);
    }
}

invocarComponenteHeader();
renderizarBienvenida();
renderizarPresentacion();
invocarComponenteFooter();
invocarComponenteContactForm();