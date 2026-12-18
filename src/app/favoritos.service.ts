import { Injectable } from "@angular/core";
import { ApplicationSettings } from "@nativescript/core";
import { BehaviorSubject } from "rxjs";
import { Noticia } from "./noticias.service";

@Injectable({
    providedIn: "root"
})
export class FavoritosService {
    private readonly clave = "favoritos";

    private favoritosSubject = new BehaviorSubject<Noticia[]>(this.cargar());
    favoritos$ = this.favoritosSubject.asObservable();

    esFavorito(id: number): boolean {
        return this.favoritosSubject.value.some(n => n.id === id);
    }

    alternar(noticia: Noticia): boolean {
        if (this.esFavorito(noticia.id)) {
            this.guardar(this.favoritosSubject.value.filter(n => n.id !== noticia.id));
            return false;
        }

        this.guardar([...this.favoritosSubject.value, noticia]);
        return true;
    }

    quitar(id: number): void {
        this.guardar(this.favoritosSubject.value.filter(n => n.id !== id));
    }

    private cargar(): Noticia[] {
        const texto = ApplicationSettings.getString(this.clave, "[]");
        try {
            return JSON.parse(texto) as Noticia[];
        } catch {
            return [];
        }
    }

    private guardar(lista: Noticia[]): void {
        ApplicationSettings.setString(this.clave, JSON.stringify(lista));
        this.favoritosSubject.next(lista);
    }
}