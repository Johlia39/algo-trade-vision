import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { MarketAsset } from '@/hooks/useMarketData';
import { Zap, Cpu, ArrowUp, ArrowDown } from 'lucide-react';
import { toast } from 'sonner';

interface TradingPanelProps {
  asset: MarketAsset;
  isAlgoRunning: boolean;
  onToggleAlgo: () => void;
}

export const TradingPanel = ({ asset, isAlgoRunning, onToggleAlgo }: TradingPanelProps) => {
  const handleTrade = (type: 'Buy' | 'Sell') => {
    toast.success(`${type} Order Placed`, {
      description: `${type} 0.5 ${asset.symbol} at $${asset.price.toFixed(2)}`,
    });
  };

  return (
    <div className="space-y-4">
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${isAlgoRunning ? 'bg-primary text-primary-foreground animate-pulse' : 'bg-muted text-muted-foreground'}`}>
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-bold flex items-center gap-2">
              Algo Trading
              {isAlgoRunning && <span className="flex h-2 w-2 rounded-full bg-emerald-500" />}
            </div>
            <p className="text-[10px] text-muted-foreground">Automated RSI-Momentum Strategy</p>
          </div>
        </div>
        <Switch checked={isAlgoRunning} onCheckedChange={onToggleAlgo} />
      </div>

      <div className="bg-card/30 backdrop-blur-sm border border-border rounded-xl overflow-hidden">
        <Tabs defaultValue="buy" className="w-full">
          <TabsList className="w-full grid grid-cols-2 h-12 rounded-none bg-background/50">
            <TabsTrigger value="buy" className="data-[state=active]:text-emerald-500 data-[state=active]:bg-background/50">Buy</TabsTrigger>
            <TabsTrigger value="sell" className="data-[state=active]:text-rose-500 data-[state=active]:bg-background/50">Sell</TabsTrigger>
          </TabsList>
          
          <div className="p-4 space-y-4">
            <div className="space-y-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground">Order Type</Label>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm" className="bg-background/50 border-primary text-xs">Market</Button>
                <Button variant="outline" size="sm" className="bg-background/50 text-xs">Limit</Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground">Amount ({asset.symbol})</Label>
              <div className="relative">
                <Input type="number" defaultValue="0.00" className="bg-background/50 pr-12 font-mono" />
                <span className="absolute right-3 top-2.5 text-xs text-muted-foreground font-bold">{asset.symbol}</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] uppercase font-bold text-muted-foreground">Price (USD)</Label>
              <Input type="text" value={`$${asset.price.toLocaleString()}`} disabled className="bg-muted/30 font-mono" />
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">Estimated Total</span>
                <span className="font-mono">$0.00</span>
              </div>
              <div className="flex justify-between text-xs mb-3">
                <span className="text-muted-foreground">Fee (0.1%)</span>
                <span className="font-mono">$0.00</span>
              </div>
              
              <TabsContent value="buy" className="m-0">
                <Button onClick={() => handleTrade('Buy')} className="w-full bg-emerald-600 hover:bg-emerald-700 h-11 font-bold gap-2">
                  <ArrowUp className="w-4 h-4" /> Buy {asset.symbol}
                </Button>
              </TabsContent>
              <TabsContent value="sell" className="m-0">
                <Button onClick={() => handleTrade('Sell')} className="w-full bg-rose-600 hover:bg-rose-700 h-11 font-bold gap-2">
                  <ArrowDown className="w-4 h-4" /> Sell {asset.symbol}
                </Button>
              </TabsContent>
            </div>
          </div>
        </Tabs>
      </div>
    </div>
  );
};