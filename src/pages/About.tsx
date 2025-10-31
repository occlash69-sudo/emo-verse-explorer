import { Card } from "@/components/ui/card";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { MagicBento, MagicBentoGrid } from "@/components/ui/magic-bento";
import { Brain, Database, Sparkles, Zap, Target, Award } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Brain,
      title: "Advanced AI Models",
      description:
        "Utilizes state-of-the-art Machine Learning and Deep Learning models including LSTM, BERT, and RoBERTa for accurate emotion detection.",
    },
    {
      icon: Database,
      title: "Rich Datasets",
      description:
        "Trained on comprehensive datasets including GoEmotions (27 emotions), ISEAR, and custom curated emotion corpora.",
    },
    {
      icon: Zap,
      title: "Real-Time Processing",
      description:
        "Lightning-fast emotion analysis with live detection as you type, powered by optimized neural networks.",
    },
    {
      icon: Sparkles,
      title: "Multi-Modal Analysis",
      description:
        "Supports text, voice-to-text, and file uploads with comprehensive emotion timeline visualization.",
    },
  ];

  const emotions = [
    { name: "Happy", emoji: "😊", color: "text-emotion-happy" },
    { name: "Sad", emoji: "😢", color: "text-emotion-sad" },
    { name: "Angry", emoji: "😠", color: "text-emotion-angry" },
    { name: "Fear", emoji: "😱", color: "text-emotion-fear" },
    { name: "Surprise", emoji: "😮", color: "text-emotion-surprise" },
    { name: "Love", emoji: "❤️", color: "text-emotion-love" },
    { name: "Neutral", emoji: "😐", color: "text-emotion-neutral" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-6">
            <Brain className="h-4 w-4 text-primary" />
            <span className="text-sm text-muted-foreground">About the Project</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            DeepEmote: <span className="gradient-text">Emotion Intelligence</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            A cutting-edge text-based emotion detection system leveraging Machine Learning and
            Deep Learning to understand human emotions in written communication.
          </p>
        </div>

        {/* Overview */}
        <SpotlightCard className="p-8 md:p-12 glass border-border/50 mb-12">
          <div className="flex items-start gap-4 mb-6">
            <div className="p-3 rounded-lg bg-primary/10">
              <Target className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4">Project Overview</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                DeepEmote is an advanced emotion detection system designed to analyze and classify
                emotional content in text. Using a combination of traditional Machine Learning
                algorithms (Logistic Regression, SVM) and modern Deep Learning architectures
                (LSTM, BERT, RoBERTa), the system achieves high accuracy in detecting seven primary
                emotions: Happy, Sad, Angry, Fear, Surprise, Love, and Neutral.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The project was developed as part of an academic initiative to explore the
                practical applications of Natural Language Processing (NLP) and sentiment analysis
                in understanding human emotional expression through text.
              </p>
            </div>
          </div>
        </SpotlightCard>

        {/* Features */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">Key Features</h2>
          <MagicBentoGrid className="md:grid-cols-2">
            {features.map((feature, index) => (
              <MagicBento
                key={index}
                className="glass border-border/50"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 shrink-0">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              </MagicBento>
            ))}
          </MagicBentoGrid>
        </div>

        {/* Emotions */}
        <SpotlightCard className="p-8 glass border-border/50 mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-lg bg-primary/10">
              <Award className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">Detected Emotions</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {emotions.map((emotion) => (
              <div
                key={emotion.name}
                className="text-center p-4 rounded-lg glass hover:bg-primary/5 transition-all cursor-pointer"
              >
                <div className="text-4xl mb-2">{emotion.emoji}</div>
                <div className={`font-semibold ${emotion.color}`}>{emotion.name}</div>
              </div>
            ))}
          </div>
        </SpotlightCard>

        {/* Tech Stack */}
        <SpotlightCard className="p-8 glass border-border/50">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-lg bg-primary/10">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">Technology Stack</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-lg mb-3">Frontend</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• React.js with TypeScript</li>
                <li>• TailwindCSS for styling</li>
                <li>• Recharts for visualizations</li>
                <li>• Vite for build tooling</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-3">Backend & ML/DL</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Flask/FastAPI backend</li>
                <li>• scikit-learn for ML models</li>
                <li>• TensorFlow/PyTorch for DL</li>
                <li>• Hugging Face Transformers</li>
              </ul>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
};

export default About;
