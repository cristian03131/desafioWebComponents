import { renderizarHeader} from "../../components/header/header.js";
import { renderizarFooter } from "../../components/footer/footer.js";

const invocarComponenteHeader = () => {
    const header = document.getElementById("header-container");
    if (header) {
            renderizarHeader(header);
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