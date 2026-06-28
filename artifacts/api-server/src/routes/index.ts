import { Router, type IRouter } from "express";
import healthRouter from "./health";
import leadsRouter from "./leads";
import loyaltyRouter from "./loyalty";
import contactsRouter from "./contacts";
import greetingsRouter from "./greetings";
import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use(leadsRouter);
router.use(loyaltyRouter);
router.use(contactsRouter);
router.use(greetingsRouter);
router.use(adminRouter);

export default router;
