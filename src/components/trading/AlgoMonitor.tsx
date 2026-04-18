import { TradeLog } from '@/hooks/useMarketData';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Cpu, History } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AlgoMonitorProps {
  logs: TradeLog[];
}

export const AlgoMonitor = ({ logs }: AlgoMonitorProps) => {
  return (
    <Card className="flex flex-col h-full bg-card/30 backdrop-blur-sm border-border overflow-hidden">
      <div className="p-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-primary" />
          <h3 className="font-semibold text-sm">Algorithm Monitor</h3>
        </div>
        <Badge variant="outline" className="text-[9px] font-bold">LIVE</Badge>
      </div>
      
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full px-4">
          <div className="py-4 space-y-3">
            <AnimatePresence mode="popLayout">
              {logs.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Cpu className="w-8 h-8 text-muted/30 mb-2" />
                  <p className="text-xs text-muted-foreground">Algorithm is idle.<br />Toggle switch to begin trading.</p>
                </div>
              ) : (
                logs.map((log) => (
                  <motion.div
                    key={log.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex items-center justify-between p-2.5 rounded-lg bg-background/50 border border-border/50"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-1.5 rounded text-[10px] font-bold ${log.type === 'BUY' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                        {log.type}
                      </div>
                      <div>
                        <div className="text-xs font-bold">{log.asset}</div>
                        <div className="text-[10px] text-muted-foreground">{log.timestamp}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-mono font-semibold">${log.price.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
                      <div className="text-[9px] text-muted-foreground">{log.strategy}</div>
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </ScrollArea>
      </div>
    </Card>
  );
};