import { Card } from "@/components/ui/card";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { MagicBento, MagicBentoGrid } from "@/components/ui/magic-bento";
import { BarChart3, PieChart, TrendingUp } from "lucide-react";
import { BarChart, Bar, PieChart as RechartsPie, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts";

const Visualization = () => {
  const emotionData = [
    { name: "Happy", value: 45, color: "hsl(45, 93%, 58%)" },
    { name: "Love", value: 25, color: "hsl(340, 82%, 52%)" },
    { name: "Surprise", value: 15, color: "hsl(25, 95%, 53%)" },
    { name: "Neutral", value: 10, color: "hsl(240, 5%, 64%)" },
    { name: "Sad", value: 3, color: "hsl(217, 91%, 60%)" },
    { name: "Angry", value: 1, color: "hsl(0, 84%, 60%)" },
    { name: "Fear", value: 1, color: "hsl(270, 70%, 60%)" },
  ];

  const timelineData = [
    { sentence: "Sentence 1", happy: 80, neutral: 20 },
    { sentence: "Sentence 2", love: 70, happy: 30 },
    { sentence: "Sentence 3", surprise: 60, happy: 40 },
    { sentence: "Sentence 4", sad: 50, neutral: 50 },
    { sentence: "Sentence 5", happy: 90, love: 10 },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-6">
            <BarChart3 className="h-4 w-4 text-primary" />
            <span className="text-sm text-muted-foreground">Visual Analytics</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Emotion <span className="gradient-text">Visualization</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore emotional insights through interactive charts and graphs
          </p>
        </div>

        <div className="space-y-8">
          {/* Distribution Charts */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Bar Chart */}
            <SpotlightCard className="p-6 glass border-border/50 space-y-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-primary/10">
                  <BarChart3 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold">Emotion Distribution</h2>
                  <p className="text-sm text-muted-foreground">Confidence scores by emotion</p>
                </div>
              </div>

              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={emotionData}>
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                    {emotionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </SpotlightCard>

            {/* Pie Chart */}
            <SpotlightCard className="p-6 glass border-border/50 space-y-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-primary/10">
                  <PieChart className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold">Emotion Breakdown</h2>
                  <p className="text-sm text-muted-foreground">Proportional view</p>
                </div>
              </div>

              <ResponsiveContainer width="100%" height={300}>
                <RechartsPie>
                  <Pie
                    data={emotionData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {emotionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                </RechartsPie>
              </ResponsiveContainer>
            </SpotlightCard>
          </div>

          {/* Timeline Chart */}
          <SpotlightCard className="p-6 glass border-border/50 space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-primary/10">
                <TrendingUp className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">Emotion Timeline</h2>
                <p className="text-sm text-muted-foreground">
                  Sentence-by-sentence emotion flow
                </p>
              </div>
            </div>

            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={timelineData}>
                <XAxis dataKey="sentence" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="happy" stackId="a" fill="hsl(45, 93%, 58%)" radius={[8, 8, 0, 0]} />
                <Bar dataKey="love" stackId="a" fill="hsl(340, 82%, 52%)" />
                <Bar dataKey="surprise" stackId="a" fill="hsl(25, 95%, 53%)" />
                <Bar dataKey="sad" stackId="a" fill="hsl(217, 91%, 60%)" />
                <Bar dataKey="neutral" stackId="a" fill="hsl(240, 5%, 64%)" />
              </BarChart>
            </ResponsiveContainer>
          </SpotlightCard>

          {/* Stats Cards */}
          <MagicBentoGrid className="md:grid-cols-3">
            <MagicBento className="glass border-border/50 text-center space-y-2">
              <div className="text-4xl">😊</div>
              <div className="text-3xl font-bold text-primary">45%</div>
              <p className="text-sm text-muted-foreground">Most Detected</p>
            </MagicBento>
            <MagicBento className="glass border-border/50 text-center space-y-2">
              <div className="text-4xl">📊</div>
              <div className="text-3xl font-bold text-primary">7</div>
              <p className="text-sm text-muted-foreground">Emotions Tracked</p>
            </MagicBento>
            <MagicBento className="glass border-border/50 text-center space-y-2">
              <div className="text-4xl">✨</div>
              <div className="text-3xl font-bold text-primary">98%</div>
              <p className="text-sm text-muted-foreground">Accuracy</p>
            </MagicBento>
          </MagicBentoGrid>
        </div>
      </div>
    </div>
  );
};

export default Visualization;
