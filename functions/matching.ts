import { orderbooks, orders, users } from "..";

export function matching(order: any) {
  const user = users.find((x) => x.userId === order.userId);
  if (!user) {
    return;
  }
  const currentOrder = orders.find((x) => x.orderId === order.orderId);
  if (!currentOrder) {
    return;
  }
  const currentOrderBook = orderbooks[order.symbol];
  if (!currentOrderBook) {
    return;
  }
  const searchside =
    currentOrder.side === "long"
      ? currentOrderBook.asks
      : currentOrderBook.bids;
  const putside =
    currentOrder.side === "long"
      ? currentOrderBook.bids
      : currentOrderBook.asks;
}
