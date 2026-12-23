import { renderizarHeader} from "../../components/header/header.js";
import { renderizarFooter } from "../../components/footer/footer.js";
import { renderizarFormContact } from "../../components/contact-form/contact-form.js";

const invocarComponenteHeader = () => {
    const header = document.getElementById("header-container");
    if (header) {
            renderizarHeader(header);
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
invocarComponenteFooter();
invocarComponenteContactForm();