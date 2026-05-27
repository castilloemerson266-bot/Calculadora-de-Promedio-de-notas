const calcularBtn = document.getElementById("calcularBtn");
const popup = document.getElementById("popup");
const cerrarPopup = document.getElementById("cerrarPopup");

function mostrarPopup(promedio, estado) {
    document.getElementById("promedioFinal").textContent = promedio.toFixed(2);
    const estadoFinal = document.getElementById("estadoFinal");
    estadoFinal.textContent = estado;
    estadoFinal.className = `estado-badge ${estado === "Aprobado" ? "aprobado" : "reprobado"}`;
    popup.classList.remove("oculto");
    popup.setAttribute("aria-hidden", "false");
}

function cerrarVentanaEmergente() {
    popup.classList.add("oculto");
    popup.setAttribute("aria-hidden", "true");
}

function calcularPromedio() {

    let n1 = Number(document.getElementById("nota1").value);
    let n2 = Number(document.getElementById("nota2").value);
    let n3 = Number(document.getElementById("nota3").value);

    if (!n1 || !n2 || !n3) {
        alert("Ingrese las tres notas");
        return;
    }

    let promedio = (n1 + n2 + n3) / 3;

    let estado = promedio >= 60 ? "Aprobado" : "Reprobado";

    alert(
        "Promedio: " + promedio.toFixed(2) +
        "\nEstado: " + estado
    );
}