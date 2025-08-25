import { createRoute, z } from "@hono/zod-openapi";
import { OK } from "stoker/http-status-codes";
import { jsonContent } from "stoker/openapi/helpers";

const tags = ["Samples"];

export const getSamplesRoute = createRoute({
	method: "get",
	path: "/", // relative path
	summary: "Get Samples",
	tags,
	responses: {
		[OK]: jsonContent(
			z.object({
				message: z.string()
			}),
			"Samples response"
		)
	}
});
