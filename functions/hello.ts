export async function onRequestGet() {
  return new Response("Hello from Cloudflare Functions!", {
    headers: { "Content-Type": "text/plain" }
  });
}
