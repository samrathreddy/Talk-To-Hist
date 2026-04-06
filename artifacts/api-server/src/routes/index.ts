import { Router, type IRouter } from "express";
import healthRouter from "./health";
import signedUrlRouter from "./signed-url";

const router: IRouter = Router();

router.use(healthRouter);
router.use(signedUrlRouter);

export default router;
