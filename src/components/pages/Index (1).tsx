import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Film, LogOut, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SceneAnalyzer } from "@/components/SceneAnalyzer";
import { useAuth } from "@/contexts/AuthContext";

const Index = () => {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate("/auth");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        >
          <Sparkles className="w-8 h-8 text-cinema-gold" />
        </motion.div>
      </div>
    );
  }

  if (!user) {
    navigate("/auth");
    return null;
  }

  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/30">
        <div className="container max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-cinema-gold/10 border border-cinema-gold/30 
                          flex items-center justify-center">
              <Film className="w-5 h-5 text-cinema-gold" />
            </div>
            <div>
              <h1 className="font-display text-xl text-gradient-gold">SCENE INTENT ENGINE</h1>
              <p className="text-xs text-muted-foreground">AI Visual Planning</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground hidden sm:block">
              {user.email}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={handleSignOut}
              className="border-border/50 hover:border-cinema-gold/50 hover:bg-cinema-gold/10"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="py-16 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="container max-w-3xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cinema-gold/30 
                       bg-cinema-surface/50 backdrop-blur-sm mb-6"
          >
            <Sparkles className="w-4 h-4 text-cinema-gold animate-glow-pulse" />
            <span className="text-sm text-foreground/80">AI-Powered Cinematic Intelligence</span>
          </motion.div>

          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-gradient-gold mb-4">
            MULTIMODAL SCENE INTENT
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Transform your scripts into structured visual plans. Extract emotions, 
            camera angles, lighting, and pacing with AI that thinks like a director.
          </p>
        </motion.div>
      </section>

      {/* Analyzer */}
      <SceneAnalyzer />

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border/30">
        <div className="container max-w-6xl mx-auto text-center">
          <p className="text-sm text-muted-foreground">
            Multimodal Scene Intent & Visual Planning Engine • Presented by Aishwarya Lakshmi
          </p>
        </div>
      </footer>
    </main>
  );
};

export default Index;
