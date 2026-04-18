import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { MarketAsset } from '@/hooks/useMarketData';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface PriceChartProps {
  asset: MarketAsset;
}

export const PriceChart = ({ asset }: PriceChartProps) => {
  return (
    <Card className="p-6 bg-card/30 backdrop-blur-sm border-border">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
            {asset.symbol[0]}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold">{asset.name}</h2>
              <Badge variant="outline" className="text-[10px] uppercase font-bold">{asset.symbol}/USD</Badge>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-3xl font-mono font-bold">
                ${asset.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span className={asset.change >= 0 ? "text-emerald-500" : "text-rose-500"}>
                {asset.change >= 0 ? '+' : ''}{asset.changePercent.toFixed(2)}%
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          <div>
            <span className="text-[10px] text-muted-foreground uppercase font-bold block">24h High</span>
            <span className="font-mono font-semibold">${asset.high.toLocaleString()}</span>
          </div>
          <div>
            <span className="text-[10px] text-muted-foreground uppercase font-bold block">24h Low</span>
            <span className="font-mono font-semibold">${asset.low.toLocaleString()}</span>
          </div>
          <div className="hidden md:block">
            <span className="text-[10px] text-muted-foreground uppercase font-bold block">Volume</span>
            <span className="font-mono font-semibold">{asset.volume}</span>
          </div>
        </div>
      </div>

      <div className="h-[350px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={asset.history.length > 0 ? asset.history : [{ time: '00:00', price: asset.price }]}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="oklch(var(--border) / 0.3)" />
            <XAxis 
              dataKey="time" 
              hide={true}
            />
            <YAxis 
              domain={['auto', 'auto']} 
              orientation="right" 
              tick={{ fontSize: 10, fill: 'oklch(var(--muted-foreground))' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(val) => `$${val.toLocaleString()}`}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'oklch(var(--card))', 
                border: '1px solid oklch(var(--border))',
                borderRadius: '8px',
                fontSize: '12px'
              }}
              labelStyle={{ color: 'oklch(var(--muted-foreground))' }}
            />
            <Area 
              type="monotone" 
              dataKey="price" 
              stroke="var(--primary)" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorPrice)" 
              animationDuration={500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};