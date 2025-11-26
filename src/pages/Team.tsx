import { Card } from "@/components/ui/card";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { MagicBento, MagicBentoGrid } from "@/components/ui/magic-bento";
import { Users, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import teamMember1Image from "@/assets/team-member-1.jpg";
import teamMember2Image from "@/assets/team-member-2.jpg";
import teamMember3Image from "@/assets/team-member-3.jpg";
import teamMember4Image from "@/assets/team-member-4.jpg";

const Team = () => {
  const teamMembers = [
    {
      name: "Team Member 1",
      role: "ML Engineer & Project Lead",
      bio: "Specialized in Deep Learning and NLP with focus on emotion detection systems.",
      avatar: "👨‍💻",
      image: teamMember1Image,
    },
    {
      name: "Team Member 2",
      role: "Data Scientist",
      bio: "Expert in data preprocessing, feature engineering, and model optimization.",
      avatar: "👩‍💻",
      image: teamMember2Image,
    },
    {
      name: "Team Member 3",
      role: "Full Stack Developer",
      bio: "Frontend and backend development, UI/UX design, and system integration.",
      avatar: "👨‍💼",
      image: teamMember3Image,
    },
    {
      name: "Team Member 4",
      role: "Research Analyst",
      bio: "Research on emotion datasets, model evaluation, and performance metrics.",
      avatar: "👩‍🔬",
      image: teamMember4Image,
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-6">
            <Users className="h-4 w-4 text-primary" />
            <span className="text-sm text-muted-foreground">Our Team</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Meet the <span className="gradient-text">DeepEmote Team</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A passionate team of developers, data scientists, and researchers dedicated to
            advancing emotion detection technology.
          </p>
        </div>

        {/* Team Members */}
        <MagicBentoGrid className="md:grid-cols-2 mb-16">
          {teamMembers.map((member, index) => (
            <MagicBento
              key={index}
              className="p-8 glass border-border/50"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-5xl overflow-hidden">
                  {member.image ? (
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                  ) : (
                    member.avatar
                  )}
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-muted-foreground">{member.bio}</p>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button size="icon" variant="outline" className="glass">
                    <Github className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="outline" className="glass">
                    <Linkedin className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="outline" className="glass">
                    <Mail className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </MagicBento>
          ))}
        </MagicBentoGrid>

        {/* Project Info */}
        <SpotlightCard className="p-8 md:p-12 glass border-border/50">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-2xl font-bold text-center mb-6">Project Information</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-2">Institution</h3>
                <p className="text-muted-foreground">
                  [Your College/University Name]
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Department</h3>
                <p className="text-muted-foreground">
                  Computer Science & Engineering / Artificial Intelligence
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Project Duration</h3>
                <p className="text-muted-foreground">
                  [Start Date] - [End Date]
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Supervised By</h3>
                <p className="text-muted-foreground">
                  [Professor/Guide Name]<br />
                  [Department], [Institution]
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Datasets Used</h3>
                <ul className="text-muted-foreground space-y-1">
                  <li>• GoEmotions Dataset (Google - 27 emotions)</li>
                  <li>• ISEAR Dataset (International Survey)</li>
                  <li>• Emotion Dataset from Hugging Face</li>
                  <li>• Custom curated emotion corpus</li>
                </ul>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
};

export default Team;
