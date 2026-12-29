# Costa Rica se camina

Mapa y galería de recorridos 3D ilustrados por el patrimonio histórico de Costa Rica.
Investigación y modelos: Jimena Murillo Murillo.

## Publicar en GitHub Pages

1. En GitHub, creá un repositorio público, por ejemplo `costa-rica-se-camina`.
2. Entrá a **Add file > Upload files** y arrastrá todo lo que está dentro de esta carpeta (no la carpeta misma).
3. Presioná **Commit changes**.
4. Andá a **Settings > Pages**. En **Source** elegí *Deploy from a branch*, luego la rama `main` y la carpeta `/ (root)`. Guardá.
5. En unos minutos el sitio queda en `https://TU-USUARIO.github.io/costa-rica-se-camina/`.

## Agregar un recorrido

1. Copiá la carpeta del modelo dentro de `modelos/`, por ejemplo `modelos/guayabo/`. Debe tener:
   - `index.html`: el recorrido
   - `portada.jpg`: imagen horizontal para la galería (1600 × 1000)
   - `figura.png`: dibujo recortado, con fondo transparente, para el mapa (unos 360 px)
2. Buscá la ubicación: abrí el sitio con `#ubicar` al final de la dirección
   (`https://TU-USUARIO.github.io/costa-rica-se-camina/#ubicar`), acercá el mapa y tocá el punto exacto.
   Copiá las tres líneas que aparecen: provincia, `lat` y `lng`.
3. En `modelos.json`, copiá el bloque de Correos completo, desde `{` hasta `}`, pegalo debajo y cambiá los datos.
   Entre un bloque y otro va una coma. Después del último no va coma.

| Campo | Qué va |
|---|---|
| `id` | Nombre corto, sin espacios ni tildes |
| `titulo`, `lugar`, `canton` | Como querés que se lean |
| `provincia` | Una de las siete: San José, Alajuela, Cartago, Heredia, Guanacaste, Puntarenas, Limón |
| `lat`, `lng` | Coordenadas del paso 2, sin comillas |
| `epoca`, `tipo` | Año o siglo, y tipo de lugar |
| `resumen` | Una frase para la galería |
| `temas` | Palabras con las que alguien lo buscaría |
| `imagen`, `figura`, `enlace` | Rutas a los archivos del paso 1 |

El modelo aparece solo en el mapa, en el buscador y en la galería de su provincia.

## Editar textos

- Título y presentación del sitio: `index.html`
- Pistas de Correos: `modelos/correos/index.html`, en la lista `PISTAS` (`n` título, `t` explicación, `q` pregunta, `f` fuente)

## Créditos

- Ubicación de Correos y calles del mapa: © colaboradores de OpenStreetMap (ODbL).
- Límites de provincias: Natural Earth (dominio público). Son generalizados: sirven para orientarse, no para medir.
- Bibliotecas: Leaflet y Three.js. Letras: Josefin Sans y Karla. Sus licencias están en cada carpeta.
