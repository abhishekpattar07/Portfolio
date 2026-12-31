import { z } from "zod";

const contact = z
  .object({
    name: z.string().trim().min(1).max(100),
    email: z.string().trim().email().max(200),
    mobile: z
      .string()
      .trim()
      .regex(/^([+() 0-9-]{7,22})?$/)
      .default(""),
    topic: z.enum(["Project", "Internship", "Collaboration", "Other"]),
    message: z.string().trim().min(1).max(3000),
    website: z.literal(""),
  })
  .strict();

const createTable = `CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  mobile TEXT,
  topic TEXT NOT NULL,
  message TEXT NOT NULL,
  received TEXT NOT NULL
)`;
const save = `INSERT INTO messages (name, email, mobile, topic, message, received)
  VALUES (?, ?, ?, ?, ?, ?)`;

function reply(status) {
  return Response.json(
    { ok: status === 201 },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    },
  );
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/contact") return reply(404);
    if (request.method !== "POST") return reply(405);
    const origin = request.headers.get("Origin");
    if (origin && origin !== url.origin) return reply(403);
    if (
      request.headers
        .get("Content-Type")
        ?.split(";")[0]
        .trim()
        .toLowerCase() !== "application/json"
    )
      return reply(415);
    const limit = 16000;
    if (Number(request.headers.get("Content-Length")) > limit)
      return reply(413);
    const reader = request.body?.getReader();
    if (!reader) return reply(400);
    const data = new Uint8Array(limit);
    let size = 0;
    let payload;
    try {
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        if (size + value.length > limit) {
          await reader.cancel();
          return reply(413);
        }
        data.set(value, size);
        size += value.length;
      }
      payload = JSON.parse(new TextDecoder().decode(data.subarray(0, size)));
    } catch {
      return reply(400);
    }
    const result = contact.safeParse(payload);
    if (!result.success) return reply(422);
    const { name, email, mobile, topic, message } = result.data;
    const db = env.PORTFOLIO_DB;
    if (!db) return reply(503);
    try {
      // The database is provisioned on deploy. Initialize its table on the first valid submission.
      await db.batch([
        db.prepare(createTable),
        db
          .prepare(save)
          .bind(
            name,
            email,
            mobile || null,
            topic,
            message,
            new Date().toISOString(),
          ),
      ]);
      return reply(201);
    } catch {
      return reply(503);
    }
  },
};
