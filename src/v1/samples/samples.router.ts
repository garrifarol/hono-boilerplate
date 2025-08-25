import { createRouter } from "../../utils/create-app.js";
import { getSamples } from "./samples.handler.js";
import { getSamplesRoute } from "./samples.route.js";

const samplesRouter = createRouter().openapi(getSamplesRoute, getSamples);

export default samplesRouter;
