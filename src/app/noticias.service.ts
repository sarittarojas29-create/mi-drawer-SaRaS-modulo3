import { Injectable } from "@angular/core";
import { Http } from "@nativescript/core";
import { CONFIG } from "./config";

export interface Noticia {
    id: number;
    titulo: string; 
    categoria: string;
}

@Injectable({
    providedIn: "root"
})

export class NoticiasService {
    buscar(texto: string): Promise<Noticia[]> {
        const url = CONFIG.apiUrl + "/noticias?q=" + encodeURIComponent(texto);

        return Http.request({
            url: url,
            method: "GET", 
            headers: {
                "Accept": "application/json",
                "ngrok-skip-browser-warning": "true"
            }
        }).then(respuesta => {
            if (respuesta.statusCode !== 200) {
                throw new Error("El servidor respondió ocn código " + respuesta.statusCode);
            }
            return respuesta.content.toJSON() as Noticia[];
        });
    }
}