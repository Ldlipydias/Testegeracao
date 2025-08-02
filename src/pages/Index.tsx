import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/Header";
import EmailGenerator from "@/components/EmailGenerator";
import PremiumFeatures from "@/components/PremiumFeatures";

const Index = () => {
  const [activeTab, setActiveTab] = useState("generator");

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
            <TabsList className="grid w-full grid-cols-2 bg-card/20 backdrop-blur-md border-white/10">
              <TabsTrigger value="generator" className="data-[state=active]:bg-primary">
                Gerador
              </TabsTrigger>
              <TabsTrigger value="premium" className="data-[state=active]:bg-gradient-gold">
                Premium
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="generator" className="space-y-6">
              <EmailGenerator />
            </TabsContent>
            
            <TabsContent value="premium" className="space-y-6">
              <PremiumFeatures />
            </TabsContent>
          </Tabs>
        </div>
      </main>
      
      <footer className="border-t border-white/10 bg-card/20 backdrop-blur-md mt-16">
        <div className="container mx-auto px-4 py-6 text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 LD Generate - Gerador Premium de Aliases Gmail
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
