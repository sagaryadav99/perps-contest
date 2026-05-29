import { orderbooks, users } from "..";

let orderId = 0;
export function createOrder(
  userId: string,
  symbol: string,
  side: string,
  type: string,
  price: number,
  quantity: number,
  leverage: number,
  postOnly: boolean,
  clientOrderId: string,
) {
  const user = users.find((x) => x.userId === userId);
  if (!user) {
    return;
  }
  let initialLock;
  if (price) {
    initialLock = (price * quantity) / leverage;
  } else {
    initialLock = (orderbooks[symbol]!.lastTradedPrice * quantity) / leverage;
  }
  if (user.availableBalance >= initialLock) {
    user.availableBalance -= initialLock;
    user.lockedMargin += initialLock;
    return {
      orderId: `order-${++orderId}`,
      userId,
      status: "open",
      fills: [],
      symbol,
      type,
      side,
      quantity,
      leverage,
      postOnly,
      clientOrderId,
      remainingQuantity: 0,
      cancelledQuantity: 0,
    };
  } else {
    return {
      orderId: `order-${++orderId}`,
      status: "rejected",
      fills: [],
      remainingQuantity: quantity,
      cancelledQuantity: quantity,
      margin: initialLock,
      reason: "insufficient margin",
    };
  }
}
