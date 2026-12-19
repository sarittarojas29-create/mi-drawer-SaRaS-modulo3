import { createReducer, on } from "@ngrx/store";
import { Noticia } from "../noticias.service";
import { leerAhora, limpiarLecturas } from "./lecturas.actions";

export interface EstadoLecturas {
    noticias: Noticia[];
}

export interface EstadoApp {
    lecturas: EstadoLecturas;
}

export const estadoInicial: EstadoLecturas = {
    noticias: []
};

export const lecturasReducer = createReducer(
    estadoInicial,
    on(leerAhora, (estado, { noticia }) => ({
        ...estado,
        noticias: estado.noticias.some(n => n.id === noticia.id)
            ? estado.noticias
            : [noticia, ...estado.noticias]
    })),
    on(limpiarLecturas, (estado) => ({
        ...estado,
        noticias: []
    }))
);

export const seleccionarLecturas = (estado: EstadoApp) => estado.lecturas.noticias;