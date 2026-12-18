import { Component, OnInit } from '@angular/core'
import { Application } from '@nativescript/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Observable } from 'rxjs'
import { FavoritosService } from '../favoritos.service'
import { Noticia } from '../noticias.service' 


@Component({
  standalone: false,
  selector: 'Featured',
  templateUrl: './featured.component.html',
})
export class FeaturedComponent implements OnInit {
  favoritos$: Observable<Noticia[]>

  constructor(private favoritosService: FavoritosService) {}

  ngOnInit(): void {
    this.favoritos$ = this.favoritosService.favoritos$
  }

  quitar(noticia: Noticia): void {
    this.favoritosService.quitar(noticia.id)
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
