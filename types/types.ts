export type User = {
  userId: string;
  availableBalance: number;
  lockedMargin: number;
  totalEquity: number;
  realizedPnl: number;
};
type openOrder = {
  orderId: string;
  userId: string;
  quantity: number;
  price: number;
};
export type OrderBook = {
  bids: Record<string, { availableQty: number; openOrders: openOrder[] }>[];
  asks: Record<string, { availableQty: number; openOrders: openOrder[] }>[];
  lastTradedPrice: number;
  markPrice: number;
};
