import { Component, OnInit } from '@angular/core'
import { Application } from '@nativescript/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Store } from '@ngrx/store'
import { Toasty } from '@triniwiz/nativescript-toasty'
import { Observable } from 'rxjs'
import { FavoritosService } from '../favoritos.service'
import { Noticia } from '../noticias.service'
import { leerAhora } from '../store/lecturas.actions'
import { EstadoApp } from '../store/lecturas.reducer' 


@Component({
  standalone: false,
  selector: 'Featured',
  templateUrl: './featured.component.html',
})
export class FeaturedComponent implements OnInit {
  favoritos$: Observable<Noticia[]>

  constructor(
    private favoritosService: FavoritosService,
    private store: Store<EstadoApp>,
  ) {}

  ngOnInit(): void {
    this.favoritos$ = this.favoritosService.favoritos$
  }

  quitar(noticia: Noticia): void {
    this.favoritosService.quitar(noticia.id)
  }

  leer(noticia: Noticia): void {
    this.store.dispatch(leerAhora({ noticia }))
    new Toasty({ text: 'Agregada a lecturas' }).show()
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
