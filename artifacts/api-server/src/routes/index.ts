import { Router, type IRouter } from "express";
import healthRouter from "./health";
import inquiriesRouter from "./inquiries";
import newsletterRouter from "./newsletter";
import vendorsRouter from "./vendors";
import instagramRouter from "./instagram";
import brandRouter from "./brand";
import atelierRouter from "./atelier";
import testEmailRouter from "./test-email";

const router: IRouter = Router();

router.use(healthRouter);
router.use(inquiriesRouter);
router.use(newsletterRouter);
router.use(vendorsRouter);
router.use(instagramRouter);
router.use(brandRouter);
router.use(atelierRouter);
router.use(testEmailRouter);

export default router;
