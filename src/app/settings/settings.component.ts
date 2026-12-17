import { Component,NgZone, OnInit } from '@angular/core';
import { RouterExtensions } from "@nativescript/angular";
import { Application, Page } from '@nativescript/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { UsuarioService } from "../usuario.service";


@Component({
  selector: 'Settings',
  templateUrl: './settings.component.html',
  standalone: false,
})
export class SettingsComponent implements OnInit {
  nombre: string = "";

  constructor(
    private usuarioService: UsuarioService,
    private routerExtensions: RouterExtensions,
    private page: Page,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    this.nombre = this.usuarioService.obtenerNombre();

    this.page.on("navigatedTo", () => {
      this.zone.run(() => {
        this.nombre = this.usuarioService.obtenerNombre();
      });
    });
  }

  editar(): void {
    this.routerExtensions.navigate(["/settings/editar"]);
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView();
    sideDrawer.showDrawer();
  }
}
