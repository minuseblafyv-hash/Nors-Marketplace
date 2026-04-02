import { Router, type IRouter } from "express";
import healthRouter from "./health";
import productsRouter from "./products";
import cartRouter from "./cart";
import ordersRouter from "./orders";
import supportRouter from "./support";
import paymentMethodsRouter from "./payment-methods";
import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/products", productsRouter);
router.use("/cart", cartRouter);
router.use("/orders", ordersRouter);
router.use("/support", supportRouter);
router.use("/payment-methods", paymentMethodsRouter);
router.use("/admin", adminRouter);

export default router;
