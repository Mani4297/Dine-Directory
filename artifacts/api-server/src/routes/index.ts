import { Router, type IRouter } from "express";
import healthRouter from "./health";
import leadsRouter from "./leads";
import loyaltyRouter from "./loyalty";
import contactsRouter from "./contacts";
import greetingsRouter from "./greetings";
import adminRouter from "./admin";
import sntLeadsRouter from "./snt-leads";
import sntLoyaltyRouter from "./snt-loyalty";
import sntSpecialRouter from "./snt-special";
import sntPreorderRouter from "./snt-preorder";
import sntFeedbackRouter from "./snt-feedback";
import sntGreetingsRouter from "./snt-greetings";
import sntAdminRouter from "./snt-admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use(leadsRouter);
router.use(loyaltyRouter);
router.use(contactsRouter);
router.use(greetingsRouter);
router.use(adminRouter);
router.use(sntLeadsRouter);
router.use(sntLoyaltyRouter);
router.use(sntSpecialRouter);
router.use(sntPreorderRouter);
router.use(sntFeedbackRouter);
router.use(sntGreetingsRouter);
router.use(sntAdminRouter);

export default router;
