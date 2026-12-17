export default {
  async fetch(req) {
    const u = new URL(req.url);
    if (u.pathname === '/terms') return new Response(await ASSETS.get('terms.html'), {headers:{'content-type':'text/html;charset=utf-8'}});
    if (u.pathname === '/privacy') return new Response(await ASSETS.get('privacy.html'), {headers:{'content-type':'text/html;charset=utf-8'}});
    return new Response('Perlu Diketahui legal docs. /terms /privacy', {status:200});
  }
};
