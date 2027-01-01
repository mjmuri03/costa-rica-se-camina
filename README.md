# Costa Rica se camina

Mapa y galería de recorridos 3D ilustrados por el patrimonio histórico de Costa Rica.
Investigación y modelos: Jimena Murillo Murillo.

Todos los archivos van sueltos, sin carpetas, para poder subirlos desde la página de GitHub.

## Cambiar o agregar archivos

En el repositorio, tocá **Add file > Upload files**, arrastrá los archivos y tocá **Commit changes**.
Si un archivo ya existe con el mismo nombre, se reemplaza.

## Agregar un recorrido

1. Poné a cada archivo el nombre corto del modelo adelante, por ejemplo:
   - `liberia.html`: el recorrido
   - `liberia-portada.jpg`: imagen horizontal para la galería (1600 × 1000)
   - `liberia-figura.png`: dibujo recortado, con fondo transparente, para el mapa (unos 360 px)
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
- Cada recorrido tiene su página (`correos.html`, `teatronacional.html`, `casona.html` y así con los demás). Ahí están la pregunta de entrada (`pregunta`), el texto (`intro`) y la nota sobre el dibujo (`nota`).

Los dieciséis recorridos comparten tres archivos: `recorrido.js` y `recorrido.css` (la caminata y los botones) y `taller.js` (las piezas con que se dibujan los edificios). Si falta uno, no abre ninguno.

Las pistas se quitaron en diciembre de 2026 para revisarlas. Ya volvieron en el Teatro Nacional y en la Casona de Santa Rosa. Cuando una página vuelve a traer una lista `pistas`, el contador, el recorrido guiado y las fichas aparecen solos.

## Créditos

- Ubicación de Correos y calles del mapa: © colaboradores de OpenStreetMap (ODbL).
- Planta y ubicación de la Casona de Santa Rosa: © colaboradores de OpenStreetMap (ODbL).
- Fotos `casona-foto-`: Julián Monge-Nájera, 9 de julio de 1999, vía Wikimedia Commons, CC BY-SA 4.0. `casona-foto-corral.jpg`: Rodtico21, vía Wikimedia Commons, CC BY-SA 4.0. `casona-foto-patio.jpg`: Jimena Murillo Murillo, 2025 (no viene de Commons). Las de Commons están recortadas y conservan esa licencia.
- Fotos de los otros recorridos, vía Wikimedia Commons, recortadas y con su licencia original. Por ahora no se muestran: vuelven con las pistas revisadas.
  - `ruinas-foto-`: Daniel Vargas, 2010, CC BY-SA 3.0. `placa`, `mojon` y `romanico`: Jimena Murillo Murillo, 2023 (no vienen de Commons).
  - `ujarras-foto-`: Mario Roberto Durán Ortiz, 2022, CC BY-SA 4.0. `azulejo`, `medallon` y `espalda`: Jimena Murillo Murillo, 2023 (no vienen de Commons).
  - `basilica-foto-`: Mario Roberto Durán Ortiz, 2018, CC BY-SA 4.0. `cupula`: Esteban Folch, 2017, CC BY-SA 4.0. `juana`: Rodtico21, 2014, CC BY-SA 2.0. `costado` y `maqueta`: Jimena Murillo Murillo, 2023 (no vienen de Commons).
  - `museo-foto-`: Mario Roberto Durán Ortiz, 2019 y 2020, CC BY-SA 4.0. `balas` y `comandantes`: Antonio Solera, 2010, CC BY 3.0. `torreones`: John Wolf, 2009, CC BY 2.0.
  - `fanal-foto-`: Mario Roberto Durán Ortiz, 2023, CC BY-SA 4.0. `reloj`: Guanlong D., 2012, CC BY 2.0. `sol`: Pequeño mar, 2024, CC BY-SA 4.0.
  - `fortin-foto-`: Axxis10, 2010, CC BY-SA 4.0.
  - `grecia-foto-fachada.jpg`: The LEAF Project, 2012, CC BY-SA 2.0. `grecia-foto-altar.jpg`: Jerrye y Roy Klotz, 2009, CC BY-SA 3.0.
  - `blackstar-foto-esquina.jpg`: Wuapinmon, 2011, CC BY-SA 3.0. `blackstar-foto-incendio.jpg`: AndSalx95, 2016, CC BY-SA 4.0.
  - `coronado-foto-torre.jpg`, `boyeros`, `santos`, `sur` y `kurtze`: Jimena Murillo Murillo, 2026 (no vienen de Commons). `angeles`: Julián Monge-Nájera, 2018, CC BY-SA 4.0. `acero`: Alonso Jiménez Quesada, 2011, CC BY-SA 3.0. `cielo`: Dapscr, 2014, CC BY 3.0.
  - `guayabo-foto-`: Jimena Murillo Murillo, 2023 (no vienen de Commons). `techo`: Axxis10, 2010, CC BY-SA 4.0. `monolito`: Fespinozalemistre, 2012, CC BY-SA 4.0.
  - `orosi-foto-barro.jpg`, `torre`, `retablo`, `pueblo` y `museo`: Jimena Murillo Murillo, 2023 (no vienen de Commons). `campana`, `cielo` y `camino`: Bernard Gagnon, 2023, CC0 1.0.
  - `metalica-foto-escudo.jpg` y `minerva`: Jimena Murillo Murillo, 2025 (no vienen de Commons). `placas`: Adam Jones, 2013, CC BY-SA 2.0. `puertas`: Javier Losa, 2010, CC BY 2.0. `alas`: Alejandro Álvarez Taborda (Aleat88), 2017, CC BY-SA 4.0.
  - `variedades-foto-fachada.jpg`, `lira` y `dragon`: Jimena Murillo Murillo, 2025 (no vienen de Commons). `rotulo`: Guanlong D., 2012, CC BY 2.0. `butacas`: Rodtico21, 2013, CC BY-SA 3.0.
- Plantas de la iglesia de Orosi y del Edificio Metálico: Henryficar, 2018, vía Wikimedia Commons, CC BY-SA 4.0, usadas como referencia. Ubicación de Orosi: fotos georreferenciadas de Wikimedia Commons. Ubicación del Variedades: costaricainfolink.com.
- Museo Nacional: redibujado a partir de las páginas «Arquitectura del Bellavista» del Museo Nacional de Costa Rica (plantas del Cuartel Bellavista, foto aérea y fotos de detalle; https://www.museocostarica.go.cr/museo/arquitectura-bellavista/), su plano interactivo y su mapa de evacuación de 2025. No se copió ninguna de esas fotos. Medidas: © colaboradores de OpenStreetMap (ODbL).
- Teatro Nacional: largo, ancho y ubicación, © colaboradores de OpenStreetMap (ODbL). Alturas y adornos calculados sobre fotos de Wikimedia Commons de Mario Roberto Durán Ortiz (2019), Wayne77 (2016), Raúl Arias (2015) y Kenneth Lu (2009), usadas como referencia. `teatronacional-cielo.jpg`: versión ilustrada de la pintura «Alegoría a las artes», firmada por R. Fontana en 1897. `teatronacional-cafe.jpg`: versión ilustrada de «Alegoría del café y el banano», de Aleardo Villa (1897), hecha sobre las fotos de dominio público `Alegoría al café y al banano.jpg` y `Alegoría al café y al banano. Teatro Nacional de Costa Rica.JPG` (Rodtico21) de Wikimedia Commons. La escalinata, los palcos, la boca del escenario y el sótano toman como referencia visual el tour 360° de Pablo Méndez (Kuula, 2019) y el video «Teatro Nacional de Costa Rica 4K», de Jonathan Soto (YouTube, 2025); no se copió ninguna de sus imágenes.
- Imágenes `casona-doc-`: `proclama`, `alcance` y `heridos`, del _Boletín Oficial_, marzo de 1856. `grabado`, en Molina (2000), p. 32. `antigua`, Archivo Nacional de Costa Rica, Fotografías 1826-1. `corral`, sitio web del Área de Conservación Guanacaste. `patio`, Jimena Murillo Murillo, 2025. Conservan los derechos de sus dueños.
- Casona de Santa Rosa, interiores, ala de la cocina y tramo abierto: escaneos 3D de Iain Sharp, usados como referencia (YouTube, [La Casona](https://www.youtube.com/watch?v=0KSlETomAmQ) y [La Casona Part 2](https://www.youtube.com/watch?v=onp_Jamprw0)). Los muebles, figuras y paneles son una propuesta didáctica.
- Casona de Santa Rosa, pistas y rutas: textos de Jimena Murillo Murillo, con el _Boletín Oficial_ de marzo de 1856, el parte de guerra del Archivo Nacional y estudios de Calvo, Fallas, Molina, y Chavarría y Alvarado. La bibliografía y las páginas están en `casona-pistas.js` y en «Rutas y pistas», «Créditos y bibliografía».
- Teatro Nacional, pistas y rutas: textos de Jimena Murillo Murillo. La bibliografía y las páginas de cada fuente están en `teatronacional-pistas.js` y en el botón «Rutas y pistas», «Créditos y bibliografía». Los archivos `teatronacional-doc-` son fotos y documentos antiguos (1850 a 1915, aproximadamente) y no entran en la licencia del proyecto: vienen de la línea de tiempo del Archivo Institucional del Teatro Nacional de Costa Rica, menos `mora` (autoría desconocida, en Fernández, La Nación, 2019), `cartel` (foto de Ligia María Rosales Chacón, en Gamma Digital, 2026) y `heroes` (revista Arte y Vida, 10 de octubre de 1909, repositorio del CIICLA, UCR). 
- Teatro Nacional, obras de arte: título, artista, fecha, técnica, medidas, ubicación y serie salen del inventario «Obra Artística del Teatro» (https://teatronacional.go.cr/Galeria/fichas/9/obra-artistica-del-teatro), consultado el 30 de diciembre de 2026. Las fotos del inventario se miraron como referencia y no se copió ninguna. Versiones ilustradas hechas sobre fotos libres de Wikimedia Commons, que se comparten con la misma licencia de la foto: `teatronacional-ferrario-pintura.jpg` y `teatronacional-ferrario-historia.jpg`, sobre `Costa Rica - San José 12.jpg` y `13.jpg`, de Wayne77 (CC BY-SA 4.0); `teatronacional-ferrario-arquitectura.jpg`, sobre `Teatro Naciona 2014 12 -techo cafe f01.jpg`, de Rodrigo Fernández, y `Costa Rica - San José 14.jpg`, de Wayne77 (CC BY-SA 4.0); `teatronacional-povedano-arte.jpg` y `teatronacional-povedano-comercio.jpg`, sobre `Interior of Teatro Nacional - Downtown San Jose - Costa Rica - 01 (8480524224).jpg`, de Adam Jones (CC BY-SA 2.0). Las demás pinturas `teatronacional-*.jpg` son dibujos nuevos que siguen la composición de los originales. Las esculturas son figuras simplificadas; las obras recientes (Flautista, bustos del Paseo de los Artistas, retratos de Gonzalo Morales Suárez) solo se señalan, sin reproducirlas.
- Planta de Guayabo: calcada de la planimetría de Óscar Fonseca (1979), reproducida en Gerardo Alarcón, informe de investigación, Universidad de Costa Rica, 2015. Ubicación: Wikipedia en inglés.
- Ubicación y planta o largo de los otros nueve lugares: © colaboradores de OpenStreetMap (ODbL).
- Límites de provincias: Natural Earth (dominio público). Son generalizados: sirven para orientarse, no para medir.
- Bibliotecas: Leaflet y Three.js. Letras: Josefin Sans y Karla. Sus licencias están en los archivos `LICENCIA-`.
