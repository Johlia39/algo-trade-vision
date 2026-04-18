import { Card } from '@/components/ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Wallet, TrendingUp, ArrowUpRight } from 'lucide-react';

const DATA = [
  { name: 'BTC', value: 45, color: 'oklch(var(--chart-1))' },
  { name: 'ETH', value: 25, color: 'oklch(var(--chart-2))' },
  { name: 'SOL', value: 15, color: 'oklch(var(--chart-3))' },
  { name: 'Stable', value: 15, color: 'oklch(var(--chart-4))' },
];

export const PortfolioSummary = () => {
  return (
    <Card className="p-4 bg-card/30 backdrop-blur-sm border-border flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Wallet className="w-4 h-4 text-primary" />
          <h3 className="font-semibold text-sm">Portfolio</h3>
        </div>
        <TrendingUp className="w-4 h-4 text-emerald-500" />
      </div>

      <div className="flex-1 flex items-center justify-center min-h-[160px]">
        <ResponsiveContainer width="100%" height={160}>
          <PieChart>
            <Pie
              data={DATA}
              innerRadius={50}
              outerRadius={70}
              paddingAngle={5}
              dataKey="value"
            >
              {DATA.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute flex flex-col items-center">
          <span className="text-[10px] text-muted-foreground uppercase font-bold">Total</span>
          <span className="text-sm font-bold">$124K</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-4">
        {DATA.map((item) => (
          <div key={item.name} className="p-2 rounded-lg bg-background/50 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold leading-none">{item.name}</span>
              <span className="text-[10px] text-muted-foreground">{item.value}%</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};