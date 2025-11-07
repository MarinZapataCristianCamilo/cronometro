// ---------- FUNCIÓN DE FORMATO ----------
function formatoTiempo(segundosTotales) {
    const minutos = Math.floor(segundosTotales / 60);
    const segundos = segundosTotales % 60;
    return `${String(minutos).padStart(2, "0")} : ${String(segundos).padStart(2, "0")}`;
}

// ---------- PARTE 1 ----------
let intervalo1;
let tiempoRestante1 = 0;
let corriendo1 = false;

const inputTiempo = document.getElementById("tiempoInput");
const tiempo1 = document.getElementById("tiempo1");
const estado1 = document.getElementById("estado1");

document.getElementById("iniciar1").addEventListener("click", () => {
    if (corriendo1) return;
    let valor = parseInt(inputTiempo.value);
    if (isNaN(valor) || valor <= 0) return alert("Ingrese un tiempo válido");

    tiempoRestante1 = valor;
    corriendo1 = true;
    estado1.textContent = "Ejecutándose...";
    tiempo1.textContent = formatoTiempo(tiempoRestante1);

    console.log("🕒 [TAREA INDIVIDUAL] Cronómetro 1 iniciado.");

    intervalo1 = setInterval(() => {
        tiempoRestante1--;
        tiempo1.textContent = formatoTiempo(tiempoRestante1);
        console.log(`⏱️ [TAREA INDIVIDUAL] Segundos restantes: ${tiempoRestante1}`);

        if (tiempoRestante1 <= 0) {
            clearInterval(intervalo1);
            estado1.textContent = "En pausa";
            corriendo1 = false;
            console.log("✅ [TAREA INDIVIDUAL] Cronómetro 1 finalizado.");
        }
    }, 1000);
});

document.getElementById("pausar1").addEventListener("click", () => {
    if (!corriendo1) return;
    clearInterval(intervalo1);
    corriendo1 = false;
    estado1.textContent = "En pausa";
    console.log("⏸️ [TAREA INDIVIDUAL] Cronómetro 1 en pausa.");
});

document.getElementById("reiniciar1").addEventListener("click", () => {
    clearInterval(intervalo1);
    corriendo1 = false;
    tiempo1.textContent = "00 : 00";
    estado1.textContent = "En pausa";
    console.log("🔄 [TAREA INDIVIDUAL] Cronómetro 1 reiniciado.");
});

// ---------- PARTE 2 ----------
let tiempos = [10, 20, 30]; // tiempos iniciales (en segundos)
let tiemposActuales = [...tiempos];
let intervalos = [null, null, null];
let enEjecucion = false;

const elementosTiempo = [
    document.getElementById("tiempo2"),
    document.getElementById("tiempo3"),
    document.getElementById("tiempo4"),
];
const elementosEstado = [
    document.getElementById("estado2"),
    document.getElementById("estado3"),
    document.getElementById("estado4"),
];

// Iniciar los tres cronómetros
document.getElementById("iniciarTodos").addEventListener("click", () => {
    if (enEjecucion) return;
    enEjecucion = true;

    tiemposActuales = [...tiempos]; // reinicia tiempos al iniciar
    console.log("🚀 [MULTITAREA] Iniciando cronómetros simultáneos...");

    for (let i = 0; i < 3; i++) {
        elementosEstado[i].textContent = "Ejecutándose...";
        elementosTiempo[i].textContent = formatoTiempo(tiemposActuales[i]);

        console.log(`▶️ [MULTITAREA] Cronómetro ${i + 2} iniciado.`);

        intervalos[i] = setInterval(() => {
            tiemposActuales[i]--;
            elementosTiempo[i].textContent = formatoTiempo(tiemposActuales[i]);
            console.log(`⏱️ [MULTITAREA] Cronómetro ${i + 2}: ${tiemposActuales[i]}s restantes`);

            if (tiemposActuales[i] <= 0) {
                clearInterval(intervalos[i]);
                elementosEstado[i].textContent = "En pausa";
                console.log(`✅ [MULTITAREA] Cronómetro ${i + 2} finalizado.`);
            }
        }, 1000);
    }

    // cuando todos acaben
    setTimeout(() => {
        enEjecucion = false;
        console.log("🏁 [MULTITAREA] Todos los cronómetros han terminado.");
    }, Math.max(...tiempos) * 1000);
});

// Reiniciar todos
document.getElementById("reiniciarTodos").addEventListener("click", () => {
    for (let i = 0; i < 3; i++) {
        clearInterval(intervalos[i]);
        tiemposActuales[i] = tiempos[i];
        elementosTiempo[i].textContent = "00 : 00";
        elementosEstado[i].textContent = "En pausa";
        console.log(`🔄 [MULTITAREA] Cronómetro ${i + 2} reiniciado.`);
    }
    enEjecucion = false;
    console.log("🧩 [MULTITAREA] Todos los cronómetros reiniciados.");
});

// Añadir tiempo a un cronómetro específico
function añadirTiempoIndividual(index) {
    tiempos[index] += 5;
    tiemposActuales[index] += 5;
    elementosTiempo[index].textContent = formatoTiempo(tiemposActuales[index]);
    console.log(`⏰ [MULTITAREA] Se añadieron 5s al cronómetro ${index + 2}.`);
}

