import { createAction, props } from "@ngrx/store";
import { Noticia } from "../noticias.service";

export const leerAhora = createAction(
    "[Favoritos] Leer ahora",
    props<{ noticia: Noticia }>()
);

export const limpiarLecturas = createAction(
    "[Home] Limpiar lectura"
);