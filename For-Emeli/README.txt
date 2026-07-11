For Emeli
=========

Esta landing page está pensada para abrirse directamente con doble clic en index.html.

Dónde cambiar las fotos
-----------------------
- Reemplaza los archivos de la carpeta img/ por tus propias imágenes.
- Los nombres esperados son:
  - img/foto1.jpg
  - img/foto2.jpg
  - img/foto3.jpg
  - img/foto4.jpg
  - img/foto5.jpg
  - img/foto6.jpg
  - img/portada.jpg

Dónde cambiar la carta
-----------------------
- Abre el archivo script.js.
- Busca la variable llamada letterText.
- Edita el texto dentro de esa variable para personalizar la carta.

Dónde cambiar las frases
------------------------
- En el mismo archivo script.js encontrarás:
  - affirmations para las frases de la pantalla negra.
  - favoriteItems para las tarjetas de "18 cosas que amo de ti".
  - timelineItems para la línea del tiempo.

Dónde cambiar la música
------------------------
- Coloca tu archivo de audio en la carpeta music/ con el nombre:
  - music/music.mp3
- Si el archivo se llama distinto, cambia la ruta en index.html en la etiqueta <audio>.

Cómo subirlo a GitHub Pages
---------------------------
1. Crea un repositorio en GitHub.
2. Sube todos los archivos de esta carpeta.
3. Entra a la configuración del repositorio.
4. Ve a Pages.
5. Selecciona la rama principal como fuente.
6. Guarda los cambios.
7. GitHub Pages generará una URL pública para tu proyecto.

Cómo enviarlo como enlace
-------------------------
- Copia la URL que te genere GitHub Pages.
- Pásala por WhatsApp, Instagram, correo o donde quieras.
- Si prefieres, también puedes abrir directamente index.html en el navegador.

Importante para que las fotos se vean
-----------------------------------
- Si las imágenes siguen sin verse, abre la carpeta desde un servidor local en lugar de hacer doble clic en index.html.
- En una terminal dentro de esta carpeta ejecuta:
  python -m http.server 8000
- Luego entra a:
  http://127.0.0.1:8000/
