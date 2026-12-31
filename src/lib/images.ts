/** Copia ligera de una foto de galería, en AVIF: public/img/<ancho>/…. La original mide unos 1650 px de ancho. */
export const lightCopy = (src: string, width: 720 | 1080) =>
  src.replace("/img/", `/img/${width}/`).replace(".webp", ".avif");
