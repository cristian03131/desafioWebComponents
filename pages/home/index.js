import { renderizarHeader } from "../../components/header/header.js";

const invocarComponenteHeader = () => {
    const header = document.getElementById("header-container");
    renderizarHeader(header)
}

invocarComponenteHeader();