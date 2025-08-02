import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Crown, Infinity, Save, Zap, Star } from "lucide-react";

const PremiumFeatures = () => {
  const features = [
    {
      icon: <Infinity className="w-5 h-5" />,
      title: "Aliases Ilimitados",
      description: "Gere quantos aliases quiser, sem restrições"
    },
    {
      icon: <Save className="w-5 h-5" />,
      title: "Salvar Favoritos",
      description: "Salve e organize seus aliases favoritos"
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: "Geração Rápida",
      description: "Gere múltiplos aliases em segundos"
    },
    {
      icon: <Star className="w-5 h-5" />,
      title: "Suporte Prioritário",
      description: "Atendimento premium exclusivo"
    }
  ];

  const plans = [
    {
      name: "Grátis",
      price: "R$ 0",
      period: "/mês",
      features: ["1 alias por vez", "Geração básica", "Suporte limitado"],
      current: true
    },
    {
      name: "Premium",
      price: "R$ 9,90",
      period: "/mês",
      features: ["Aliases ilimitados", "Salvar favoritos", "Suporte prioritário", "Recursos exclusivos"],
      popular: true
    }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <Crown className="w-8 h-8 text-accent-gold animate-float" />
          <h2 className="text-3xl font-bold bg-gradient-premium bg-clip-text text-transparent">
            Área Premium
          </h2>
        </div>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Desbloqueie todo o potencial do LD Generate com recursos exclusivos e geração ilimitada de aliases
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {plans.map((plan, index) => (
          <Card 
            key={index} 
            className={`relative bg-card/40 backdrop-blur-md border-white/10 ${
              plan.popular ? 'ring-2 ring-accent-gold shadow-gold animate-glow' : ''
            }`}
          >
            {plan.popular && (
              <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-gold">
                Mais Popular
              </Badge>
            )}
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">{plan.name}</CardTitle>
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-accent-gold" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button 
                variant={plan.popular ? "gold" : "glass"} 
                className="w-full"
                disabled={plan.current}
              >
                {plan.current ? 'Plano Atual' : 'Escolher Plano'}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((feature, index) => (
          <Card key={index} className="bg-card/20 backdrop-blur-md border-white/10 text-center p-4">
            <div className="flex flex-col items-center space-y-2">
              <div className="p-2 bg-gradient-premium rounded-lg text-white">
                {feature.icon}
              </div>
              <h3 className="font-semibold">{feature.title}</h3>
              <p className="text-xs text-muted-foreground">{feature.description}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default PremiumFeatures;