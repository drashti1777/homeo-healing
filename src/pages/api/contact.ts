import type { APIRoute } from "astro";
import { clientIp, handle, ok, rateLimit, readJson } from "@/lib/api";
import { contactSchema } from "@/lib/validators";

export const POST: APIRoute = ({ request }) => {
  return handle(async () => {
    rateLimit(`contact:${clientIp(request)}`, 10, 15 * 60_000);
    contactSchema.parse(await readJson(request));
    return ok({ ok: true }, 201);
  });
};
