const formulario = document.getElementById("formCita");
const mensajeExito = document.getElementById("mensajeExito");

formulario.addEventListener("submit", function(event) {

    event.preventDefault(); // bloquea envio automatico

    let esValido = true;
    mensajeExito.textContent = "";

    const campos = formulario.querySelectorAll(".campo");

    campos.forEach(campo => {
        const input = campo.querySelector("input, select, textarea");
        const error = campo.querySelector(".error");

        if (!input.checkValidity()) {
            esValido = false;
            input.classList.add("error-borde");

            if (input.validity.valueMissing) {
                error.textContent = "Este campo es obligatorio";
            } else if (input.validity.typeMismatch) {
                error.textContent = "Formato no válido.";
            } else if (input.validity.tooShort) {
                error.textContent = "debe tener más caracteres.";
            } else if (input.validity.rangeOverflow || input.validity.rangeUnderflow) {
                error.textContent = "valor fuera de rango permitido.";
            }
        } else {
            input.classList.remove("error-borde");
            error.textContent = "";
        }
    });

    // validación logica addicional
    const edad = document.getElementById("edad").value;
    const especialidad = document.getElementById("especialidad").value;

    if (edad < 18 && especialidad === "traumatologia") {
        esValido = false;
        alert("Los menores deben solicitar primero Medicina General.");
    }

    // validar fecha futura
    const fecha = new Date(document.getElementById("fecha").value);
    const hoy = new Date();
    hoy.setHours(0,0,0,0);

    if (fecha < hoy) {
        esValido = false;
        alert("no se puede seleccionar una fecha pasada");
    }

    if (esValido) {
        mensajeExito.textContent = "Solicitud enviada correctamente";
        formulario.reset();
    }
});