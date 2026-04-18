import { useState } from 'react';
import { useMarketData } from './hooks/useMarketData';
import { Navbar } from './components/trading/Navbar';
import { MarketOverview } from './components/trading/MarketOverview';
import { PriceChart } from './components/trading/PriceChart';
import { TradingPanel } from './components/trading/TradingPanel';
import { AlgoMonitor } from './components/trading/AlgoMonitor';
import { PortfolioSummary } from './components/trading/PortfolioSummary';
import { Toaster } from './components/ui/sonner';
import { ThemeProvider } from 'next-themes';
import './custom.css';

function App() {
  const { assets, logs, isAlgoRunning, toggleAlgo } = useMarketData();
  const [selectedAsset, setSelectedAsset] = useState(assets[0]);

  // Sync selected asset with live updates
  const currentAsset = assets.find(a => a.id === selectedAsset.id) || assets[0];

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <div className="min-h-screen bg-background text-foreground flex flex-col font-sans overflow-hidden">
        <Navbar />
        
        <main className="flex-1 h-[calc(100vh-64px)] overflow-hidden">
          <div className="container mx-auto px-4 h-full flex flex-col md:flex-row gap-6 py-4">
            
            {/* Left Column: Market List */}
            <div className="hidden md:block w-72 flex-shrink-0">
              <MarketOverview 
                assets={assets} 
                selectedAsset={currentAsset} 
                onSelectAsset={setSelectedAsset} 
              />
            </div>

            {/* Middle Column: Chart & Mobile Market */}
            <div className="flex-1 flex flex-col gap-6 overflow-y-auto custom-scrollbar px-1">
              <PriceChart asset={currentAsset} />
              
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 pb-6">
                <AlgoMonitor logs={logs} />
                <div className="block md:hidden">
                   <MarketOverview 
                      assets={assets} 
                      selectedAsset={currentAsset} 
                      onSelectAsset={setSelectedAsset} 
                    />
                </div>
                <div className="md:hidden">
                  <PortfolioSummary />
                </div>
              </div>
            </div>

            {/* Right Column: Trading & Stats */}
            <div className="w-full md:w-80 flex-shrink-0 flex flex-col gap-6 overflow-y-auto custom-scrollbar pb-6 px-1">
              <TradingPanel 
                asset={currentAsset} 
                isAlgoRunning={isAlgoRunning} 
                onToggleAlgo={toggleAlgo} 
              />
              <div className="hidden md:block">
                <PortfolioSummary />
              </div>
              
              <div className="bg-primary/5 border border-primary/20 p-4 rounded-xl flex items-center gap-4 mt-auto">
                <div className="h-10 w-10 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase text-primary leading-none mb-1">Security Verified</p>
                  <p className="text-[11px] text-muted-foreground leading-tight">All trades are secured via SSL-256 and AES encryption.</p>
                </div>
              </div>
            </div>
          </div>
        </main>

        <Toaster position="bottom-right" theme="dark" closeButton />
      </div>
    </ThemeProvider>
  );
}

export default App;