import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Brain, Sparkles, BarChart3, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { MagicBento, MagicBentoGrid } from "@/components/ui/magic-bento";

const Home = () => {
  const emotions = [
    { name: "Happy", color: "emotion-happy", emoji: "😊" },
    { name: "Sad", color: "emotion-sad", emoji: "😢" },
    { name: "Angry", color: "emotion-angry", emoji: "😠" },
    { name: "Fear", color: "emotion-fear", emoji: "😱" },
    { name: "Surprise", color: "emotion-surprise", emoji: "😮" },
    { name: "Love", color: "emotion-love", emoji: "❤️" },
    { name: "Neutral", color: "emotion-neutral", emoji: "😐" },
  ];

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Detection",
      description: "Advanced ML & DL models for accurate emotion recognition",
    },
    {
      icon: Sparkles,
      title: "Real-Time Analysis",
      description: "Instant emotion detection as you type",
    },
    {
      icon: BarChart3,
      title: "Visual Insights",
      description: "Beautiful charts and emotion distribution graphs",
    },
    {
      icon: Zap,
      title: "Multi-Model Support",
      description: "Switch between ML and DL models seamlessly",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />

        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm text-muted-foreground">
                AI-Powered Emotion Intelligence
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Understand Emotions in
              <span className="block gradient-text mt-2">Every Word</span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              DeepEmote uses cutting-edge Machine Learning and Deep Learning to detect and
              analyze emotions in text with remarkable accuracy.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Link to="/analyzer">
                <Button size="lg" className="glow group">
                  <span>Try Analyzer</span>
                  <Brain className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="glass">
                  Learn More
                </Button>
              </Link>
            </div>

            {/* Emotion Pills */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-8">
              {emotions.map((emotion) => (
                <div
                  key={emotion.name}
                  className={`px-4 py-2 rounded-full glass border border-${emotion.color}/30 hover:border-${emotion.color} transition-all hover-lift cursor-pointer`}
                >
                  <span className="mr-2">{emotion.emoji}</span>
                  <span className="text-sm font-medium">{emotion.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Powerful Features for Deep Analysis
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need to understand emotional context in text
            </p>
          </div>

          <MagicBentoGrid className="grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <MagicBento
                key={index}
                className="glass border-border/50 cursor-pointer group"
              >
                <div className="mb-4 p-3 rounded-lg bg-primary/10 w-fit group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </MagicBento>
            ))}
          </MagicBentoGrid>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <Card className="p-12 glass border-primary/20 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">
                Ready to Analyze Emotions?
              </h2>
              <p className="text-lg text-muted-foreground">
                Start detecting emotions in text with our powerful AI models
              </p>
              <Link to="/analyzer">
                <Button size="lg" className="glow">
                  Get Started Now
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Home;
