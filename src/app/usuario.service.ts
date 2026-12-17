import { Injectable } from "@angular/core";
import { ApplicationSettings } from "@nativescript/core";
import { BehaviorSubject } from "rxjs";

@Injectable({
    providedIn: "root"
})

export class UsuarioService {
    private readonly clave = "nombreUsuario";
    
    private nombreSubject = new BehaviorSubject<string>(this.obtenerNombre());
    nombre$ = this.nombreSubject.asObservable();

    obtenerNombre(): string {
        return ApplicationSettings.getString(this.clave, "Invitado");
    }

    guardarNombre(nombre: string): void {
        const limpio = nombre.trim();
        ApplicationSettings.setString(this.clave, limpio);
        this.nombreSubject.next(limpio);
    }
}