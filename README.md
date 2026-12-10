# #HuetAño · Las casas solas

Final project (Part 3, public intervention) for *Turismo e identidad nacional* (Prof. Alberto Medina, Columbia), by Kim Villalta and Luna.

Huetamo, Michoacán fills up once a year, when families come back from the US in December. The site has four parts:

1. **Las casas solas**: an illustrated town you slide through month by month. Clicking a marked house opens its story. Some houses never light up, because their owners can't go back.
2. **¿Ser o visitar?**: first vs. second generation, a before/after street, and the quiz (resident → visitor → tourist).
3. **#HuetAño**: a year-round campaign to spend in Huetamo, with a business directory.
4. **Fuentes**

## How to edit (no coding needed)

- **All the text** lives in `js/content.js`. Change the words between the quotes.
- **Adding a photo or audio clip:** upload the file to the `assets` folder, then type its name into `js/content.js`, for example `foto: 'assets/tia.jpg'` or `audio: 'assets/tia.mp3'`. Photos turn black-and-white with a pink tint automatically, so they all match.
- **The "same house" before/after:** fill in `mismaCasa: { antes: 'assets/casa-nov.jpg', despues: 'assets/casa-dic.jpg' }`.
- **Interview with someone who can't go back:** no name, no photo, no identifying details. That card is built to show a dark house instead of a photo.

The site is plain HTML/CSS/JS with no build step. It's served by GitHub Pages from the `main` branch.

## Pantalla de entrada (globo)

`intro.html` es el globo que sale primero. Se abre encima del sitio y se quita al tocar Huetamo o "Saltar". Si alguien entra con un enlace a una sección (por ejemplo `#voces`), el globo no sale. El mapa está en `assets/countries-110m.json`.
