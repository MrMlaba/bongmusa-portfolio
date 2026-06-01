import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Code2, 
  Database, 
  Cloud, 
  Brain, 
  Shield, 
  Lightbulb, 
  Users, 
  Search, 
  MessageSquare 
} from 'lucide-react';

const SkillsSection = () => {
  const technicalSkills = [
    { category: 'Programming Languages', icon: Code2, skills: ['Python', 'JavaScript', 'Java', 'TypeScript', 'SQL'] },
    { category: 'Web Frameworks', icon: Code2, skills: ['Flask framework', 'Django framework', 'React', 'Next.js'] },
    { category: 'Mobile & Cross-Platform', icon: Code2, skills: ['Flutter', 'React Native'] },
    { category: 'Databases & Backend', icon: Database, skills: ['SQL', 'Firebase', 'PostgreSQL','Supabase', 'REST APIs'] },
    { category: 'Fundamental Concepts', icon: Cloud, skills: ['Google Cloud Platform', 'GCP Migration', 'SLA Design'] },
    { category: 'AI & Machine Learning', icon: Brain, skills: ['OpenCV', 'scikit-learn', 'ML Algorithms', 'Computer Vision'] },
    { category: 'Cybersecurity fundamentals', icon: Shield, skills: ['Ethical Hacking', 'Penetration Testing', 'Security Analysis', 'Threat Assessment'] },
  ];

  const softSkills = [
    { skill: 'Problem-solving', icon: Lightbulb, description: 'Analytical approach to complex technical challenges' },
  { skill: 'Critical Thinking', icon: Brain, description: 'Strategic evaluation of system design trade-offs and architecture' },
    { skill: 'Communication', icon: MessageSquare, description: 'Clear documentation and technical presentations' },
  { skill: 'Research & Analysis', icon: Search, description: 'Deep investigation of frameworks, libraries, and best practices to inform design decisions' },
  ];

  return (
    <section id="skills" className="py-20 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-accent-gradient bg-clip-text text-transparent">Technical Expertise</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive skill set focused on software development and engineering, backed by hands-on project work and continuous learning in modern web and application technologies.
          </p>
        </div>

        {/* Technical Skills */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-8 text-center">Technical Skills</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technicalSkills.map((category, index) => (
              <Card key={index} className="p-6 bg-card-gradient border-border/50 shadow-glow-subtle hover:shadow-professional transition-smooth group">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/20 group-hover:bg-primary/30 transition-smooth">
                    <category.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h4 className="font-semibold text-foreground">{category.category}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge 
                      key={skillIndex} 
                      variant="secondary" 
                      className="bg-secondary/80 text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-smooth cursor-default"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Soft Skills */}
        <div>
          <h3 className="text-2xl font-semibold mb-8 text-center">Core Competencies</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {softSkills.map((skill, index) => (
              <Card key={index} className="p-6 bg-card-gradient border-border/50 shadow-glow-subtle hover:shadow-professional transition-smooth group">
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-full bg-skill-gradient group-hover:shadow-glow-blue transition-smooth">
                    <skill.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground mb-2">{skill.skill}</h4>
                    <p className="text-muted-foreground">{skill.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Skills Highlight */}
        <div className="mt-16">
          <Card className="p-8 bg-card-gradient border-border/50 shadow-professional text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Shield className="h-8 w-8 text-primary" />
              <Brain className="h-8 w-8 text-primary" />
              <Code2 className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Specialized Focus Areas</h3>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              My focus is on building high-quality softwares: well-architected, maintainable, and designed to solve real user problems. I apply engineering best-practices across the full stack to deliver reliable products.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;