import { Component, NgZone, OnInit } from '@angular/core'
import { Application } from "@nativescript/core"
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Toasty } from '@triniwiz/nativescript-toasty'
import { FavoritosService } from '../favoritos.service'
import { Noticia, NoticiasService } from '../noticias.service'

@Component({
  selector: 'Search',
  templateUrl: './search.component.html',
  standalone: false,
})
export class SearchComponent implements OnInit {
  textoBusqueda: string = ''
  resultados: Noticia[] = []
  mensaje: string = ''

  constructor(
    private noticiasService: NoticiasService,
    private favoritosService: FavoritosService,
    private zone: NgZone,
  ) {}

  ngOnInit(): void {
    this.buscar()
  }

  buscar(): void {
    this.mensaje = 'Buscando...'

    this.noticiasService
      .buscar(this.textoBusqueda.trim())
      .then((noticias) => {
        this.zone.run(() => {
          this.resultados = noticias
          this.mensaje = noticias.length === 0 ? 'No se encontraron noticias' : ''
        })
      })
      .catch((error) => {
        console.log('Error al buscar:', error)
        this.zone.run(() => {
          this.resultados = []
          this.mensaje = 'No se pudo conectar con el servidor. Revisa Ngrok y config.ts'
        })
      })
  }

  esFavorito(noticia: Noticia): boolean {
    return this.favoritosService.esFavorito(noticia.id)
  }

  alternarFavorito(noticia: Noticia): void {
    const quedoFavorita = this.favoritosService.alternar(noticia)
    new Toasty({
      text: quedoFavorita ? 'Agregada a favoritos' : 'Quitada de favoritos',
    }).show()
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
