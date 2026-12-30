# Costa Rica se camina

Mapa y galería de recorridos 3D ilustrados por el patrimonio histórico de Costa Rica.
Investigación y modelos: Jimena Murillo Murillo.

Todos los archivos van sueltos, sin carpetas, para poder subirlos desde la página de GitHub.

## Cambiar o agregar archivos

En el repositorio, tocá **Add file > Upload files**, arrastrá los archivos y tocá **Commit changes**.
Si un archivo ya existe con el mismo nombre, se reemplaza.

## Agregar un recorrido

1. Poné a cada archivo el nombre corto del modelo adelante, por ejemplo:
   - `guayabo.html`: el recorrido
   - `guayabo-portada.jpg`: imagen horizontal para la galería (1600 × 1000)
   - `guayabo-figura.png`: dibujo recortado, con fondo transparente, para el mapa (unos 360 px)
2. Buscá la ubicación: abrí el sitio con `#ubicar` al final de la dirección, acercá el mapa y tocá el punto exacto.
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
| `imagen`, `figura`, `enlace` | Nombres de los archivos del paso 1 |

El modelo aparece solo en el mapa, en el buscador y en la galería de su provincia.

## Editar textos

- Título y presentación del sitio: `index.html`
- Pistas de Correos: `correos.html`, en la lista `PISTAS` (`n` título, `t` explicación, `q` pregunta, `f` fuente)
- Pistas de la Casona de Santa Rosa: `casona.html`, en la misma lista `PISTAS`
- Los otros ocho recorridos: cada uno en su página (`ruinas.html`, `basilica.html`, `ujarras.html`, `museo.html`, `fanal.html`, `fortin.html`, `grecia.html`, `blackstar.html`), en la lista `pistas`

Esos ocho comparten tres archivos: `recorrido.js` y `recorrido.css` (la caminata, los botones y las fichas) y `taller.js` (las piezas con que se dibujan los edificios). Si falta uno, no abre ninguno de los ocho.

## Créditos

- Ubicación de Correos y calles del mapa: © colaboradores de OpenStreetMap (ODbL).
- Planta y ubicación de la Casona de Santa Rosa: © colaboradores de OpenStreetMap (ODbL).
- Fotos `casona-foto-`: Julián Monge-Nájera, 9 de julio de 1999, vía Wikimedia Commons, CC BY-SA 4.0. `casona-foto-corral.jpg`: Rodtico21, vía Wikimedia Commons, CC BY-SA 4.0. Todas están recortadas y conservan esa licencia.
- Fotos de los otros recorridos, vía Wikimedia Commons, recortadas y con su licencia original. Cada ficha enlaza a la foto completa:
  - `ruinas-foto-`: Daniel Vargas, 2010, CC BY-SA 3.0.
  - `ujarras-foto-`: Mario Roberto Durán Ortiz, 2022, CC BY-SA 4.0.
  - `basilica-foto-`: Mario Roberto Durán Ortiz, 2018, CC BY-SA 4.0. `cupula`: Esteban Folch, 2017, CC BY-SA 4.0. `juana`: Rodtico21, 2014, CC BY-SA 2.0.
  - `museo-foto-`: Mario Roberto Durán Ortiz, 2019 y 2020, CC BY-SA 4.0. `balas` y `comandantes`: Antonio Solera, 2010, CC BY 3.0. `torreones`: John Wolf, 2009, CC BY 2.0.
  - `fanal-foto-`: Mario Roberto Durán Ortiz, 2023, CC BY-SA 4.0. `reloj`: Guanlong D., 2012, CC BY 2.0. `sol`: Pequeño mar, 2024, CC BY-SA 4.0.
  - `fortin-foto-`: Axxis10, 2010, CC BY-SA 4.0.
  - `grecia-foto-fachada.jpg`: The LEAF Project, 2012, CC BY-SA 2.0. `grecia-foto-altar.jpg`: Jerrye y Roy Klotz, 2009, CC BY-SA 3.0.
  - `blackstar-foto-esquina.jpg`: Wuapinmon, 2011, CC BY-SA 3.0. `blackstar-foto-incendio.jpg`: AndSalx95, 2016, CC BY-SA 4.0.
- Ubicación y largo de los ocho lugares: © colaboradores de OpenStreetMap (ODbL).
- Límites de provincias: Natural Earth (dominio público). Son generalizados: sirven para orientarse, no para medir.
- Bibliotecas: Leaflet y Three.js. Letras: Josefin Sans y Karla. Sus licencias están en los archivos `LICENCIA-`.
