export default {
  async fetch(request, env) {
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }
    return new Response('App Vidraceiro Pro is running.', { status: 200 });
  }
};
