import { MarketAsset } from '@/hooks/useMarketData';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { ArrowUpRight, ArrowDownRight, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface MarketOverviewProps {
  assets: MarketAsset[];
  selectedAsset: MarketAsset;
  onSelectAsset: (asset: MarketAsset) => void;
}

export const MarketOverview = ({ assets, selectedAsset, onSelectAsset }: MarketOverviewProps) => {
  return (
    <Card className="h-full border-none rounded-none md:rounded-xl md:border bg-card/30 backdrop-blur-sm flex flex-col overflow-hidden">
      <div className="p-4 border-b border-border">
        <h3 className="font-semibold mb-3">Markets</h3>
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search..." 
            className="pl-9 bg-background/50 h-9 border-muted"
          />
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {assets.map((asset) => (
          <div
            key={asset.id}
            onClick={() => onSelectAsset(asset)}
            className={cn(
              "p-4 border-b border-border/50 cursor-pointer transition-colors hover:bg-accent/50",
              selectedAsset.id === asset.id && "bg-accent border-l-2 border-l-primary"
            )}
          >
            <div className="flex justify-between items-start mb-1">
              <div>
                <span className="font-bold text-sm">{asset.symbol}</span>
                <span className="text-[10px] text-muted-foreground block">{asset.name}</span>
              </div>
              <div className="text-right">
                <div className="font-mono text-sm font-semibold">
                  ${asset.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div className={cn(
                  "text-[10px] flex items-center justify-end gap-0.5",
                  asset.change >= 0 ? "text-emerald-500" : "text-rose-500"
                )}>
                  {asset.change >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {Math.abs(asset.changePercent).toFixed(2)}%
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};