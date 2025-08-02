import { Button } from "@/components/ui/button";
import { Crown, LogIn, UserPlus } from "lucide-react";
import ldLogo from "@/assets/ld-logo.png";

const Header = () => {
  return (
    <header className="border-b border-white/10 bg-card/20 backdrop-blur-md">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={ldLogo} alt="LD Generate" className="w-8 h-8" />
          <div>
            <h1 className="text-xl font-bold bg-gradient-premium bg-clip-text text-transparent">
              LD Generate
            </h1>
            <p className="text-xs text-muted-foreground">Premium Gmail Alias Generator</p>
          </div>
        </div>
        
        <nav className="flex items-center gap-3">
          <Button variant="glass" size="sm">
            <LogIn className="w-4 h-4" />
            Entrar
          </Button>
          <Button variant="premium" size="sm">
            <UserPlus className="w-4 h-4" />
            Registrar
          </Button>
          <Button variant="gold" size="sm">
            <Crown className="w-4 h-4" />
            Premium
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;