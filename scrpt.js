document.getElementById('btn-calcular').addEventListener('click', function() {
    // 1. Capturamos los datos que ingresa el usuario
    const monto = parseFloat(document.getElementById('monto').value);
    const dias = parseInt(document.getElementById('dias').value);

    // Validación simple
    if (isNaN(monto) || monto <= 0) {
        alert("Por favor, ingresa un monto válido.");
        return;
    }

    // 2. Datos de prueba (estos luego vendrán de la API del BCRA)
    const bancos = [
        { nombre: "BANCOR", tna: 35.0 },
        { nombre: "Banco Nación", tna: 33.0 },
        { nombre: "Santander", tna: 31.0 },
        { nombre: "BBVA", tna: 30.5 }
    ];

    const tablaBody = document.getElementById('resultado-body');
    tablaBody.innerHTML = ""; // Limpiamos la tabla antes de cargar resultados

    // 3. Calculamos y renderizamos cada fila
    bancos.forEach(banco => {
        // Fórmula financiera: (Monto * TNA * Días) / (365 * 100)
        const interes = (monto * banco.tna * dias) / (365 * 100);
        const total = monto + interes;

        const fila = `
            <tr>
                <td><strong>${banco.nombre}</strong></td>
                <td>${banco.tna}%</td>
                <td>$${interes.toLocaleString('es-AR', {minimumFractionDigits: 2})}</td>
                <td><strong>$${total.toLocaleString('es-AR', {minimumFractionDigits: 2})}</strong></td>
            </tr>
        `;
        tablaBody.innerHTML += fila;
    });
});