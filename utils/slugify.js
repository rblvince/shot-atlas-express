// "Dall’alto" -> "dallalto", "Campo e controcampo" -> "campo-e-controcampo".
// Used to name each shot's frame file.
const slugify = (text) =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/['’]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export default slugify;
