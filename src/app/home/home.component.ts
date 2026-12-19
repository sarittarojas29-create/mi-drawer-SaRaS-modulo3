import { Component, OnInit } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'
import { Store } from '@ngrx/store'
import { Observable } from 'rxjs'
import { Noticia } from '../noticias.service'
import { UsuarioService } from '../usuario.service'
import { limpiarLecturas } from '../store/lecturas.actions'
import { EstadoApp, seleccionarLecturas } from '../store/lecturas.reducer'

@Component({
  standalone: false,
  selector: 'Home',
  templateUrl: './home.component.html',
})
export class HomeComponent implements OnInit {
  lecturas$: Observable<Noticia[]>
  nombre$: Observable<string>

  constructor(
    private store: Store<EstadoApp>,
    private usuarioService: UsuarioService,
  ) {}

  ngOnInit():  void {
    this.lecturas$ = this.store.select(seleccionarLecturas)
    this.nombre$ = this.usuarioService.nombre$
  }

  limpiar(): void {
    this.store.dispatch(limpiarLecturas())
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
