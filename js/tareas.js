export class Tarea {
    constructor(id, nombre, completada = false) {
        this.id = id;
        this.nombre = nombre.trim();
        this.completada = completada;
    }
}

export class ListaDeTareas {
    constructor(tareas = []) {
        this.listaDeTareas = tareas
            .filter(tarea => tarea && typeof tarea.nombre === 'string')
            .map(tarea => new Tarea(tarea.id, tarea.nombre, Boolean(tarea.completada)));
    }

    agregarTarea(tarea) {
        const nombre = tarea.nombre.trim();
        if (!nombre) return false;

        this.listaDeTareas.push(new Tarea(tarea.id, nombre, tarea.completada));
        return true;
    }

    eliminarTarea(id) {
        const longitudInicial = this.listaDeTareas.length;
        this.listaDeTareas = this.listaDeTareas.filter(tarea => tarea.id !== id);
        return this.listaDeTareas.length !== longitudInicial;
    }

    marcarTarea(id) {
        const tarea = this.listaDeTareas.find(item => item.id === id);
        if (!tarea) return false;

        tarea.completada = !tarea.completada;
        return true;
    }

    marcarTodas(completada) {
        this.listaDeTareas.forEach(tarea => {
            tarea.completada = completada;
        });
    }
}