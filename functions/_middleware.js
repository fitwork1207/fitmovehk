// Canonical host: www.fitmovehk.com -> fitmovehk.com (301).
// (_redirects domain rules do not fire when www is a custom domain of the
// same Pages project, so this runs as middleware instead.)
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === 'www.fitmovehk.com') {
    url.hostname = 'fitmovehk.com';
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
