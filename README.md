# DOCE

Aplicación web estática para planificar y documentar 12 escapadas por Galicia y el norte de Portugal.

## Distancias y tiempos

Las distancias y los tiempos son aproximaciones para el trayecto de ida en coche desde el centro de Vigo (42.2388, -8.7226) hasta el punto de cada destino, calculadas con [OSRM](https://project-osrm.org/). No incluyen desplazamientos entre las paradas del itinerario. La ruta, el tráfico, los peajes y el punto exacto de salida o llegada pueden cambiar las cifras. En Costa da Vela se utiliza el acceso por carretera más próximo al punto del mapa.

## Desarrollo local

```bash
npm install
npm run dev
```

## Producción

```bash
npm run build
npm run preview
```

## Despliegue en GitHub Pages

1. Crea un repositorio en GitHub y sube el proyecto a la rama `main`.
2. En el repositorio abre **Settings > Pages**.
3. En **Build and deployment**, selecciona **GitHub Actions**.
4. Cada push a `main` ejecutará `.github/workflows/deploy.yml` y publicará `dist`.

`vite.config.ts` utiliza `base: './'`, por lo que los recursos funcionan dentro de un subdirectorio como `/nombre-repositorio/`. La navegación usa `HashRouter`.

## Datos personales

Estados, fechas, notas y valoraciones se guardan en `localStorage`. Las fotografías se guardan en IndexedDB. Los datos pertenecen a este navegador: utiliza **Ajustes** para exportar una copia periódicamente.
