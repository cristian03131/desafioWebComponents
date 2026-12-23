export const renderizarFormContact = (container = null) => {
    if (!container) return;

    const sectionEl = document.createElement("section");
    const contactFormHeaderEl = document.createElement("div");
    const contactFormTitle = document.createElement("h2");
    const formEl = document.createElement("form");
    const contactFormRowEl = document.createElement("div");
    const nameFieldEl = document.createElement("div");
    const emailFieldEl = document.createElement("div");
    const labelNombreEl = document.createElement("label");
    const inputNombreEl = document.createElement("input");
    const labelEmailEl = document.createElement("label");
    const inputEmailEl = document.createElement("input");
    const mensajeFieldEl = document.createElement("div");
    const labelMensaje = document.createElement("label");
    const textAreaMensaje = document.createElement("textarea");
    const contactFormActions = document.createElement("div");
    const buttonSubmit = document.createElement("button");
    const textoSubmit = document.createElement("span");
    const imgIconoSend = document.createElement("img");
    const mensajeError = document.createElement("p");
    const mensajeExito = document.createElement("p");
    let timeoutExito = null;

    sectionEl.className = "contact-form";
    contactFormHeaderEl.className = "contact-form__header";
    contactFormTitle.className = "contact-form__title";
    formEl.className = "contact-form__body";
    contactFormRowEl.className = "contact-form__row";
    nameFieldEl.className = "contact-form__field";
    emailFieldEl.className = "contact-form__field";
    mensajeFieldEl.className = "contact-form__field";
    contactFormActions.className = "contact-form__actions";
    mensajeError.className = "contact-form__mensaje-error";
    mensajeExito.className = "contact-form__mensaje-exito";

    mensajeError.setAttribute("role", "alert");
    mensajeExito.setAttribute("role", "status");

    contactFormTitle.textContent = "Escribime";

    labelNombreEl.htmlFor = "cf-name";
    labelEmailEl.htmlFor = "cf-email";

    inputNombreEl.id = "cf-name";
    inputNombreEl.type = "text";
    inputNombreEl.placeholder = "Tu nombre";
    inputNombreEl.name = "cf-name";

    inputEmailEl.id = "cf-email";
    inputEmailEl.type = "email";
    inputEmailEl.placeholder = "tu@mail.com";
    inputEmailEl.name = "cf-email";

    labelMensaje.htmlFor = "cf-message";
    textAreaMensaje.id = "cf-message";
    textAreaMensaje.rows = "5";
    textAreaMensaje.name = "cf-message";

    imgIconoSend.src = "./assets/icons/iconoSend.svg";
    imgIconoSend.alt = "";
    imgIconoSend.setAttribute("aria-hidden", "true");

    textoSubmit.textContent = "Enviar";
    buttonSubmit.type = "submit";
    buttonSubmit.replaceChildren(textoSubmit, imgIconoSend);

    labelNombreEl.textContent = "Nombre";
    labelEmailEl.textContent = "Email";
    labelMensaje.textContent = "Mensaje";

    sectionEl.append(contactFormHeaderEl, formEl);
    contactFormHeaderEl.appendChild(contactFormTitle);

    formEl.append(
        contactFormRowEl,
        mensajeFieldEl,
        contactFormActions,
        mensajeError,
        mensajeExito
    );

    contactFormRowEl.append(nameFieldEl, emailFieldEl);
    nameFieldEl.append(labelNombreEl, inputNombreEl);
    emailFieldEl.append(labelEmailEl, inputEmailEl);

    mensajeFieldEl.append(labelMensaje, textAreaMensaje);
    contactFormActions.appendChild(buttonSubmit);

    const regexNombre = /^[\p{L}\s'-]+$/u;
    const regexEmail = /^[^@\s]+@[^@\s]+\.[a-zA-Z]{2,}$/;
    formEl.noValidate = true;

    const enviarEmailContacto = async (payload) => {
        const res = await fetch("https://apx.school/api/utils/email-to-student", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(payload)
        });

        if (!res.ok) {
            throw new Error(`Error HTTP: ${res.status}`);
        }
    };

    const setEstadoSubmit = (enviando) => {
        buttonSubmit.disabled = enviando;
        textoSubmit.textContent = enviando ? "Enviando..." : "Enviar";
        if (!buttonSubmit.contains(textoSubmit) || !buttonSubmit.contains(imgIconoSend)) {
            buttonSubmit.replaceChildren(textoSubmit, imgIconoSend);
        }
    };

    formEl.addEventListener("submit", async (e) => {
        e.preventDefault();

        const nombre = inputNombreEl.value.trim();
        const email = inputEmailEl.value.trim();
        const mensaje = textAreaMensaje.value.trim();

        mensajeError.textContent = "";
        mensajeExito.textContent = "";

        if (nombre === "") {
            mensajeError.textContent = "El campo de nombre no puede estar vacío";
            return;
        }
        if (!regexNombre.test(nombre)) {
            mensajeError.textContent = "El nombre no puede contener numeros ni simbolos";
            return;
        }
        if (nombre.length < 3) {
            mensajeError.textContent = "El nombre debe tener al menos 3 caracteres";
            return;
        }
        if (nombre.length > 12) {
            mensajeError.textContent = "El nombre debe tener como maximo 12 caracteres";
            return;
        }

        if (email === "") {
            mensajeError.textContent = "El campo de email no puede estar vacío";
            return;
        }
        if (!regexEmail.test(email)) {
            mensajeError.textContent = "Ingresá un email válido";
            return;
        }

        if (mensaje === "") {
            mensajeError.textContent = "El mensaje no puede estar vacío";
            return;
        }
        if (mensaje.length < 10) {
            mensajeError.textContent = "El campo mensaje no cumple con la cantidad mínima requerida de caracteres";
            return;
        }
        if (mensaje.length > 200) {
            mensajeError.textContent = "El campo mensaje no cumple con la cantidad máxima requerida de caracteres";
            return;
        }

        const datosForm = {
            to: "landeiracris@gmail.com",
            message: `nombre: ${nombre}\n email: ${email}\n mensaje: ${mensaje}`
        };

        try {
            setEstadoSubmit(true);
            await enviarEmailContacto(datosForm);
            clearTimeout(timeoutExito);
            mensajeError.textContent = "";
            mensajeExito.textContent = "";
            mensajeExito.textContent = "¡Sus datos se han enviado exitosamente!";
            formEl.reset();
            timeoutExito = setTimeout(() => {
                mensajeExito.textContent = "";
            }, 4000);
        } catch (error) {
            mensajeError.textContent = "Error, no se pudo enviar el mensaje. Intentalo de nuevo más tarde.";
        } finally {
            setEstadoSubmit(false);
        }
    });

    container.replaceChildren(sectionEl);
};
