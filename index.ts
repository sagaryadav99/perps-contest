import express from "express";
import type { OrderBook, User } from "./types/types";
import { createOrder } from "./functions/createOrder";
import { matching } from "./functions/matching";
export let users: User[] = [];
export let orderbooks: Record<string, OrderBook> = {
  "PERP-BTC": { bids: [], asks: [], lastTradedPrice: 0, markPrice: 0 },
};
export let orders: any[] = [];
const app = express();
app.use(express.json());
app.post("/api/reset", (req, res) => {
  users = [];
  orderbooks = {};
  orders = [];
  res.json({ ok: true });
});
app.post("/api/users", (req, res) => {
  const { userId, initialBalance } = req.body;
  users.push({
    userId: userId,
    availableBalance: initialBalance,
    lockedMargin: 0,
    totalEquity: initialBalance,
    realizedPnl: 0,
  });
  console.log(users);
  res.json({ userId: userId });
});
app.post("/api/orders", (req, res) => {
  const {
    userId,
    symbol,
    side,
    type,
    price,
    quantity,
    leverage,
    postOnly,
    clientOrderId,
  } = req.body;
  const order = createOrder(
    userId,
    symbol,
    side,
    type,
    price,
    quantity,
    leverage,
    postOnly,
    clientOrderId,
  );
  if (order!.status === "rejected" || order!.status === "cancelled") {
    res.json(order);
    return;
  }
  orders.push(order);
  matching(order);
});
app.get("/api/users/:userId/balance", (req, res) => {
  const userId = req.params.userId;
  const user = users.find((x) => x.userId === userId);
  res.json(user);
});
app.listen(3000, () => {
  console.log("listning on port 3000");
});
