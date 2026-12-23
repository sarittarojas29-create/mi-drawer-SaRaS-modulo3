# Módulo 3 · Noticias con servidor Express, favoritos y Redux

Tercera entrega del curso de **NativeScript + Angular**. La app consulta un servidor propio (Express, expuesto con Ngrok), muestra noticias de tecnología con búsqueda, permite guardar favoritas, conserva el nombre del usuario en el dispositivo y usa **Redux (NgRx)** para llevar el registro de lo que se "lee ahora".

- **Autora:** Saray (GitHub: `sarittarojas29-create`)
- **Repositorio:** https://github.com/sarittarojas29-create/mi-drawer-modulo3
- **Módulo anterior:** [mi-drawer-modulo2](https://github.com/sarittarojas29-create/mi-drawer-modulo2) · **Siguiente:** [mi-drawer-modulo4](https://github.com/sarittarojas29-create/mi-drawer-modulo4)

## Requisitos y dónde se cumplen

| # | Requisito | Cómo y dónde | Estado |
|---|---|---|---|
| 1 | App Express con webservice GET y filtro por querystring | `servidor/index.js`: `GET /noticias?q=texto` | Hecho y probado |
| 2 | Listado con caja de texto y botón de búsqueda | `src/app/search/` (`TextField`, botón **Buscar** y `ListView`) | Hecho y probado |
| 3 | Variable de configuración con la URL de Ngrok | `src/app/config.ts` (`CONFIG.apiUrl`) | Hecho y probado |
| 4 | Service de Angular que hace la solicitud http | `src/app/noticias.service.ts` (`Http.request`) | Hecho y probado |
| 5 | Settings que lee el nombre de usuario de forma persistente | `settings.component.ts` y `usuario.service.ts` con `ApplicationSettings` | Hecho y probado |
| 6 | Pantalla para editar el nombre y persistirlo | `src/app/settings/editar-nombre.component.*`, ruta `/settings/editar` | Hecho y probado |
| 7 | Ícono de favorito en el listado de búsqueda | Estrella ⭐/☆ en `search.component.html`; lógica en `favoritos.service.ts` | Hecho y probado |
| 8 | Favoritos listados en su sección | Pantalla `featured` (Favoritos) | Hecho y probado |
| 9 | "Leer ahora" que despacha una action de Redux | `featured.component.ts` → `store.dispatch(leerAhora({ noticia }))`; actions y reducer en `src/app/store/` | Hecho y probado |
| 10 | Lista reactiva en la pantalla principal con `select` | `home.component.ts` → `store.select(seleccionarLecturas)` y `| async` | Hecho y probado |

## Tecnologías

NativeScript 9 con Angular 22, **NgRx (`@ngrx/store` 22)**, RxJS, Express y `cors` (Node.js), Ngrok, `ApplicationSettings` de `@nativescript/core`, `@triniwiz/nativescript-toasty`.

## Arquitectura en breve

```
[App NativeScript] --Http.request--> [URL de Ngrok] --> [Express :3000]  GET /noticias?q=...
      │
      ├── NoticiasService    (solicitud http; usa CONFIG.apiUrl)
      ├── UsuarioService     (nombre guardado con ApplicationSettings)
      ├── FavoritosService   (favoritos guardados con ApplicationSettings)
      └── Store (NgRx)       (lecturas: action leerAhora → reducer → select en Home)
```

El servidor responde una lista JSON con `id`, `titulo` y `categoria`.

## Instalación y ejecución

Se necesitan **tres terminales abiertas a la vez** y una cuenta gratuita de Ngrok.

**Terminal 1: servidor**

```
cd servidor
npm install
node index.js
```

**Terminal 2: túnel de Ngrok**

```
ngrok http 3000
```

Copia **solo** la dirección `https://...ngrok-free.dev` que aparece antes de la flecha y pégala en `src/app/config.ts`, sin barra final:

```typescript
export const CONFIG = {
    apiUrl: "https://TU-DIRECCION.ngrok-free.dev"
};
```

**Terminal 3: la app**

```
npm install
ns run android
```

> La dirección de Ngrok puede cambiar cada vez que se reinicia el túnel; si cambia, solo se edita `config.ts`.

## Cómo probar cada función

1. **Search:** se cargan todas las noticias. Escribe `ia` y presiona **Buscar**.
2. Toca la ☆ de algunas noticias: pasan a ⭐ y sale un toast.
3. **Favoritos:** aparecen las marcadas. Toca **Leer ahora** en una.
4. **Inicio:** aparece en "Lecturas recientes" y se actualiza sola.
5. **Settings → Editar nombre:** guarda un nombre; se ve en Settings, en Inicio y en el encabezado del menú. Cierra y abre la app: el nombre y los favoritos se conservan.

## Problemas encontrados y cómo se resolvieron

- **"Everything up-to-date" al subir:** la copia seguía apuntando al repositorio del módulo anterior. Se corrigió con `git remote set-url origin` y se comprobó con `git remote -v`.
- **Ngrok mandaba a un buscador:** se había copiado toda la línea con la flecha; se debe copiar solo la URL. Además, el comando lleva únicamente el puerto (`ngrok http 3000`).
- **"No se puede conectar con el servidor":** el servidor y Ngrok deben estar encendidos mientras se prueba la búsqueda.
- **Nombre fijo en el menú:** el encabezado decía "User Name" escrito a mano; se reemplazó por un `BehaviorSubject` en `UsuarioService`, que avisa cada cambio.
- **Respuestas que no actualizaban la pantalla:** se envolvieron en `NgZone.run`.
- **Redux:** errores de una letra (`ngrx/store` sin arroba, `EstadoaApp`, `lectura.reducer`, `?length`) que rompieron la compilación en cadena.

## Limitaciones

- El estado de Redux (lecturas) vive en memoria: se vacía al cerrar la app. Los favoritos y el nombre sí persisten.
- El filtro del servidor busca el texto dentro de las palabras (`includes`), por lo que `q=ia` también encuentra palabras que contienen esas letras. Se dejó así a propósito.

## Capturas

![Búsqueda](docs/busqueda.png)
![Favoritos](docs/favoritos.png)
![Inicio con lecturas](docs/inicio.png)
![Settings](docs/settings.png)
![Servidor y Ngrok](docs/ngrok.png)

## Uso de herramientas de IA

Se usó **Claude (Anthropic)** como asistente para guiar los pasos, explicar comandos y depurar errores. La autora ejecutó, probó y corrigió el proyecto. 

## Autoría

Saray · Ingeniería en Sistemas
