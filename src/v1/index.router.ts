import { createRouter } from "../utils/create-app.js";
import samplesRouter from "./samples/samples.router.js";

const v1 = createRouter();

v1.route("/samples", samplesRouter);

export default v1;
