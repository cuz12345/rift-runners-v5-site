const UPSTREAM = "https://rift-runners-multiplayer.cuz123-vr.workers.dev";

export async function onRequest({ request }) {
  const incoming = new URL(request.url);
  const target = new URL(incoming.pathname + incoming.search, UPSTREAM);

  // Forward the original request, including its Origin and room-session cookie.
  // The fixed upstream prevents this endpoint from becoming an open proxy.
  const upstreamRequest = new Request(target.toString(), request);
  return fetch(upstreamRequest);
}
