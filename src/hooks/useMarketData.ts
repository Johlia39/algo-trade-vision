import { useState, useEffect, useCallback } from 'react';

export interface MarketAsset {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  volume: string;
  high: number;
  low: number;
  history: { time: string; price: number }[];
}

export interface TradeLog {
  id: string;
  timestamp: string;
  type: 'BUY' | 'SELL';
  asset: string;
  price: number;
  amount: number;
  strategy: string;
}

const INITIAL_ASSETS: MarketAsset[] = [
  { id: '1', name: 'Bitcoin', symbol: 'BTC', price: 64230.50, change: 1250.20, changePercent: 1.98, volume: '34.2B', high: 65100, low: 62800, history: [] },
  { id: '2', name: 'Ethereum', symbol: 'ETH', price: 3450.75, change: -45.30, changePercent: -1.31, volume: '12.8B', high: 3520, low: 3410, history: [] },
  { id: '3', name: 'Solana', symbol: 'SOL', price: 145.20, change: 12.45, changePercent: 9.38, volume: '4.1B', high: 148, low: 132, history: [] },
  { id: '4', name: 'Nvidia', symbol: 'NVDA', price: 890.15, change: 15.60, changePercent: 1.78, volume: '56.4B', high: 905, low: 875, history: [] },
  { id: '5', name: 'Apple', symbol: 'AAPL', price: 185.30, change: 2.10, changePercent: 1.14, volume: '22.1B', high: 187, low: 183, history: [] },
];

export const useMarketData = () => {
  const [assets, setAssets] = useState<MarketAsset[]>(INITIAL_ASSETS);
  const [logs, setLogs] = useState<TradeLog[]>([]);
  const [isAlgoRunning, setIsAlgoRunning] = useState(false);

  // Simulate real-time price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setAssets(prev => prev.map(asset => {
        const volatility = asset.symbol === 'BTC' || asset.symbol === 'SOL' ? 0.002 : 0.001;
        const change = asset.price * (Math.random() - 0.5) * volatility;
        const newPrice = asset.price + change;
        
        const newHistory = [...asset.history, { 
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }), 
          price: newPrice 
        }].slice(-20);

        return {
          ...asset,
          price: newPrice,
          change: asset.change + change,
          changePercent: ((newPrice - (asset.price - asset.change)) / (asset.price - asset.change)) * 100,
          history: newHistory
        };
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Algorithm logic
  useEffect(() => {
    if (!isAlgoRunning) return;

    const algoInterval = setInterval(() => {
      const randomAsset = assets[Math.floor(Math.random() * assets.length)];
      const type: 'BUY' | 'SELL' = Math.random() > 0.5 ? 'BUY' : 'SELL';
      
      const newLog: TradeLog = {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: new Date().toLocaleTimeString(),
        type,
        asset: randomAsset.symbol,
        price: randomAsset.price,
        amount: parseFloat((Math.random() * 0.5 + 0.1).toFixed(4)),
        strategy: 'RSI-Cross-Momentum'
      };

      setLogs(prev => [newLog, ...prev].slice(0, 50));
    }, 5000);

    return () => clearInterval(algoInterval);
  }, [isAlgoRunning, assets]);

  const toggleAlgo = () => setIsAlgoRunning(!isAlgoRunning);

  return { assets, logs, isAlgoRunning, toggleAlgo };
};