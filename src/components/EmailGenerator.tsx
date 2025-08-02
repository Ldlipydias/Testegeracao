import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Copy, Mail, Sparkles, Crown, Lock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const EmailGenerator = () => {
  const [baseEmail, setBaseEmail] = useState("");
  const [generatedEmails, setGeneratedEmails] = useState<string[]>([]);
  const [isFreeTier, setIsFreeTier] = useState(true);
  const { toast } = useToast();

  const generateAliases = () => {
    if (!baseEmail) {
      toast({
        title: "Email obrigatório",
        description: "Digite seu email base para gerar aliases",
        variant: "destructive"
      });
      return;
    }

    const [localPart, domain] = baseEmail.split("@");
    if (!domain) {
      toast({
        title: "Email inválido",
        description: "Digite um email válido no formato: exemplo@gmail.com",
        variant: "destructive"
      });
      return;
    }

    const aliases = [];
    for (let i = 1; i <= (isFreeTier ? 1 : 10); i++) {
      const positions = [];
      for (let j = 1; j < localPart.length; j++) {
        positions.push(j);
      }
      
      // Generate dot combinations
      const combinations = Math.min(positions.length, isFreeTier ? 1 : 5);
      for (let k = 0; k < combinations; k++) {
        const newLocal = localPart.slice(0, positions[k]) + "." + localPart.slice(positions[k]);
        aliases.push(`${newLocal}@${domain}`);
      }
    }

    setGeneratedEmails(aliases.slice(0, isFreeTier ? 1 : 10));
    
    toast({
      title: "Aliases gerados!",
      description: `${aliases.length} alias${aliases.length > 1 ? 'es' : ''} ${aliases.length > 1 ? 'foram gerados' : 'foi gerado'} com sucesso`,
    });
  };

  const copyToClipboard = (email: string) => {
    navigator.clipboard.writeText(email);
    toast({
      title: "Copiado!",
      description: "Email copiado para a área de transferência",
    });
  };

  return (
    <div className="space-y-6">
      <Card className="bg-card/40 backdrop-blur-md border-white/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-primary" />
            Gerador de Aliases Gmail
            {isFreeTier && <Badge variant="secondary">Grátis</Badge>}
          </CardTitle>
          <CardDescription>
            Gere aliases usando pontos (.) ao invés de (+) para seu Gmail
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Seu email base:</label>
            <Input
              type="email"
              placeholder="seuemail@gmail.com"
              value={baseEmail}
              onChange={(e) => setBaseEmail(e.target.value)}
              className="bg-background/50 border-white/20"
            />
          </div>
          
          <Button 
            onClick={generateAliases}
            className="w-full"
            variant="premium"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            Gerar Aliases
          </Button>

          {isFreeTier && (
            <div className="bg-gradient-gold/10 border border-accent-gold/20 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Crown className="w-4 h-4 text-accent-gold" />
                <span className="font-semibold text-accent-gold">Upgrade para Premium</span>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                Gere quantos aliases quiser, salve seus favoritos e acesse recursos exclusivos!
              </p>
              <Button variant="gold" size="sm">
                <Crown className="w-4 h-4 mr-2" />
                Assinar Premium
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {generatedEmails.length > 0 && (
        <Card className="bg-card/40 backdrop-blur-md border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-accent-gold" />
              Aliases Gerados
              {isFreeTier && (
                <Badge variant="outline" className="border-accent-gold/30 text-accent-gold">
                  <Lock className="w-3 h-3 mr-1" />
                  Limitado a 1
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {generatedEmails.map((email, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-background/30 rounded-lg border border-white/10"
                >
                  <code className="text-sm font-mono">{email}</code>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="glass"
                      onClick={() => copyToClipboard(email)}
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                    {!isFreeTier && (
                      <Button size="sm" variant="outline">
                        Salvar
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default EmailGenerator;