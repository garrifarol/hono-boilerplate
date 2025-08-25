import type { Context } from "hono";

export function getSamples(c: Context) {
	return c.json({ message: "This is a sample route" }, 200);
}
