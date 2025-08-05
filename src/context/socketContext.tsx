import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
  useRef,
} from 'react';

export interface BinanceAggTrade {
  e: 'aggTrade'; // Event type
  E: number; // Event time (timestamp)
  s: string; // Symbol (e.g., "BNBBTC")
  a: number; // Aggregate trade ID
  p: number; // Price (as string)
  q: string; // Quantity (as string)
  f: number; // First trade ID
  l: number; // Last trade ID
  T: number; // Trade time (timestamp)
  m: boolean; // Is the buyer the market maker?
  M: boolean; // Ignore
}

type BinancePriceContextType = {
  price: BinanceAggTrade[] | [];
};

const BinancePriceContext = createContext<BinancePriceContextType | undefined>(
  undefined,
);

const BINANCE_WS_URL = 'wss://stream.binance.com:9443/ws/btcusdt@trade';

type BinancePriceProviderProps = {
  children: ReactNode;
};

export const BinancePriceProvider: React.FC<BinancePriceProviderProps> = ({
  children,
}) => {
  const [price, setPrice] = useState<BinanceAggTrade[]>([]);
  const latestPrice = useRef(null);

  useEffect(() => {
    const ws = new WebSocket(BINANCE_WS_URL);

    ws.onmessage = (event: MessageEvent) => {
      const data = JSON.parse(event.data);
      latestPrice.current = data;
    };

    // Update the displayed price every 3 seconds
    const interval = setInterval(() => {
      if (latestPrice.current) {
        setPrice(prev => [...prev, latestPrice.current]);
      }
    }, 1000);
    ws.onerror = (error: Event) => {
      console.error('WebSocket error:', error);
    };

    return () => {
      ws.close();
      clearInterval(interval);
    };
  }, []);

  return (
    <BinancePriceContext.Provider value={{ price }}>
      {children}
    </BinancePriceContext.Provider>
  );
};

export const useBinancePrice = (): BinancePriceContextType => {
  const context = useContext(BinancePriceContext);
  if (!context) {
    throw new Error(
      'useBinancePrice must be used within a BinancePriceProvider',
    );
  }
  return context;
};
