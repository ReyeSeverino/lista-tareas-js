import { Tarea, ListaDeTareas } from './tareas.js';

const CLAVE_ALMACENAMIENTO = 'lista-tareas-js';
const formulario = document.getElementById('formularioTarea');
const input = document.getElementById('inputTarea');
const lista = document.getElementById('listaTareas');
const estadoVacio = document.getElementById('sinTareasSpan');
const contador = document.getElementById('contadorTareas');
const selectorTodas = document.getElementById('selectorMultiple');

function cargarTareas() {
    try {
        const datos = JSON.parse(localStorage.getItem(CLAVE_ALMACENAMIENTO));
        return Array.isArray(datos) ? datos : [];
    } catch {
        return [];
    }
}

const tareas = new ListaDeTareas(cargarTareas());

function crearId() {
    if (globalThis.crypto?.randomUUID) {
        return globalThis.crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function guardarTareas() {
    localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(tareas.listaDeTareas));
}

function renderizarTareas() {
    lista.replaceChildren();

    for (const tarea of tareas.listaDeTareas) {
        const elemento = document.createElement('li');
        elemento.className = 'tarea';
        if (tarea.completada) elemento.classList.add('completada');

        const casilla = document.createElement('input');
        casilla.type = 'checkbox';
        casilla.checked = tarea.completada;
        casilla.className = 'casilla-tarea';
        casilla.setAttribute('aria-label', `Marcar "${tarea.nombre}" como ${tarea.completada ? 'pendiente' : 'completada'}`);
        casilla.dataset.id = tarea.id;

        const nombre = document.createElement('span');
        nombre.className = 'nombre-tarea';
        nombre.textContent = tarea.nombre;

        const botonEliminar = document.createElement('button');
        botonEliminar.type = 'button';
        botonEliminar.className = 'botonEliminar';
        botonEliminar.dataset.id = tarea.id;
        botonEliminar.textContent = 'x';
        botonEliminar.setAttribute('aria-label', `Eliminar "${tarea.nombre}"`);

        elemento.append(casilla, nombre, botonEliminar);
        lista.append(elemento);
    }

    const cantidad = tareas.listaDeTareas.length;
    const completadas = tareas.listaDeTareas.filter(tarea => tarea.completada).length;
    estadoVacio.hidden = cantidad > 0;
    contador.textContent = cantidad === 0
        ? ''
        : `${completadas} de ${cantidad} completadas`;
    selectorTodas.checked = cantidad > 0 && completadas === cantidad;
    selectorTodas.indeterminate = completadas > 0 && completadas < cantidad;
    selectorTodas.disabled = cantidad === 0;
    guardarTareas();
}

formulario.addEventListener('submit', evento => {
    evento.preventDefault();
    const nombre = input.value.trim();
    if (!nombre) {
        input.focus();
        return;
    }

    tareas.agregarTarea(new Tarea(crearId(), nombre, false));
    input.value = '';
    renderizarTareas();
    input.focus();
});

lista.addEventListener('change', evento => {
    if (!evento.target.matches('.casilla-tarea')) return;
    tareas.marcarTarea(evento.target.dataset.id);
    renderizarTareas();
});

lista.addEventListener('click', evento => {
    const boton = evento.target.closest('.botonEliminar');
    if (!boton) return;
    tareas.eliminarTarea(boton.dataset.id);
    renderizarTareas();
});

selectorTodas.addEventListener('change', () => {
    tareas.marcarTodas(selectorTodas.checked);
    renderizarTareas();
});

renderizarTareas();