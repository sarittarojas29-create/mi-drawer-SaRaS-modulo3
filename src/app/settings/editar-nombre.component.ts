import { Component, OnInit } from "@angular/core";
import { RouterExtensions } from "@nativescript/angular";
import { Toasty } from "@triniwiz/nativescript-toasty";
import { UsuarioService } from "../usuario.service";

@Component({
    selector: "ns-editar-nombre",
    templateUrl: "./editar-nombre.component.html",
    standalone: false
})
export class EditarNombreComponent implements OnInit {
    nombre: string = "";

    constructor(
        private usuarioService: UsuarioService,
        private routerExtensions: RouterExtensions 
    ){}
    
    ngOnInit(): void {
        this.nombre = this.usuarioService.obtenerNombre();
    }

    get nombreValido(): boolean {
        return this.nombre.trim().length >= 2;
    }

    guardar(): void {
        this.usuarioService.guardarNombre(this.nombre);
        new Toasty({ text: "Nombre guardado" }).show();
        this.routerExtensions.back();
    }
}