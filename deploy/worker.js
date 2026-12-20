// Worker mínimo para publicar el juego como sitio estático (solo sirve los archivos).
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  }
};
