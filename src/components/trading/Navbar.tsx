import { TrendingUp, Wallet, Bell, Menu, User, Settings, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export const Navbar = () => {
  return (
    <nav className="border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <TrendingUp className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl tracking-tight hidden md:block">TradeAI</span>
          </div>

          <div className="hidden lg:flex items-center bg-muted/50 rounded-full px-3 py-1 w-64">
            <Search className="w-4 h-4 text-muted-foreground mr-2" />
            <input 
              placeholder="Search markets..." 
              className="bg-transparent border-none outline-none text-sm w-full py-1 placeholder:text-muted-foreground"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <div className="hidden md:flex flex-col items-end mr-2">
            <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Balance</span>
            <span className="font-mono font-semibold">$124,562.80</span>
          </div>
          
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full" />
          </Button>
          
          <div className="h-8 w-px bg-border mx-1 hidden md:block" />
          
          <Button variant="outline" size="sm" className="hidden md:flex gap-2">
            <Wallet className="w-4 h-4" />
            Connect Wallet
          </Button>
          
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="w-5 h-5" />
          </Button>
          
          <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-accent-foreground cursor-pointer overflow-hidden border border-border">
            <User className="w-5 h-5" />
          </div>
        </div>
      </div>
    </nav>
  );
};