export async function onRequestPost({ request }) {
  // Preserve same-origin checks before forwarding to the production Worker.
  const origin = new URL(request.url).origin;
  if (origin !== "https://abhishek07.pages.dev" || request.headers.get("Origin") !== origin)
    return Response.json({ ok: false }, { status: 403 });
  const target = new URL("https://portfolio.pattarabhishek11.workers.dev/api/contact");
  return fetch(target, {
    method: "POST",
    headers: {
      "Content-Type": request.headers.get("Content-Type") || "",
      Origin: target.origin,
    },
    body: request.body,
    redirect: "error",
  });
}
