/**
 * ====================================
 * CONFIGURACIÓN INICIAL Y EJECUCIÓN
 * ====================================
 */
document.addEventListener('DOMContentLoaded', () => {
    // Definimos el contenedor donde se inyectará el calendario
    const calendarContainer = document.getElementById('calendar-container');

    // El año para el cual queremos generar el calendario
    const targetYear = 2026; 

    console.log(`Iniciando la generación del calendario para el año ${targetYear}`);
    
    // Llamamos a la función principal
    generateYearCalendar(calendarContainer, targetYear);
});


/**
 * ====================================
 * FUNCIÓN PRINCIPAL DE GENERACIÓN
 * ====================================
 */
function generateYearCalendar(containerElement, year) {
    // En este punto, borraríamos el contenido de ejemplo del HTML (el <h2>Enero</h2>)
    containerElement.innerHTML = '';

    const monthNames = [
        "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
        "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
    ];

    // Bucle para generar los 12 meses
    for (let month = 0; month < 12; month++) {
        // En este punto, crearías la tabla o cuadrícula para el mes
        // Ejemplo de cómo inyectar el título del mes:
        const monthHeader = document.createElement('h2');
        monthHeader.textContent = monthNames[month];
        containerElement.appendChild(monthHeader);

        // AQUÍ ES DONDE IRÍA LA LÓGICA COMPLEJA PARA CALCULAR LOS DÍAS
        // new Date(year, month + 1, 0).getDate() te da el número de días del mes.
        // new Date(year, month, 1).getDay() te da el día de la semana en que empieza el mes.
    }

    console.log("Generación de calendario completada.");
}
