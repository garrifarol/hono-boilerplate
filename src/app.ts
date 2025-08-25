import configureOpenAPI from "./utils/configure-open-api.js";
import createApp from "./utils/create-app.js";
import v1 from "./v1/index.router.js";
import { Scalar } from "@scalar/hono-api-reference";

const app = createApp();
configureOpenAPI(app);

app.get("/scalar", Scalar({ theme: "elysiajs", url: "/doc" }));

app.route("v1", v1);

export default app;
