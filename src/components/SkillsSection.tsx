import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Code2,
  Server,
  MonitorSmartphone,
  Database,
  ClipboardCheck,
  Cloud,
  Layers,
  Bot,
  Shield,
  Brain,
  Lightbulb,
  Search,
  MessageSquare,
  Handshake,
} from 'lucide-react';

const technicalSkills = [
  {
    category: 'Languages',
    icon: Code2,
    skills: ['C#', 'Python', 'SQL', 'Java', 'TypeScript', 'JavaScript', 'Dart'],
  },
  {
    category: 'Back End, APIs & Integrations',
    icon: Server,
    skills: ['ASP.NET Core', 'Entity Framework Core', 'REST APIs', 'OData', 'Flask', 'Django', 'Node.js / Express', 'FastAPI', 'Jakarta EE (JPA, EJB)', 'JWT & OAuth 2.0'],
  },
  {
    category: 'Front End & Mobile',
    icon: MonitorSmartphone,
    skills: ['React', 'Next.js', 'Tailwind CSS', 'HTML & CSS', 'Streamlit', 'Flutter', 'React Native', 'Progressive Web Apps'],
  },
  {
    category: 'Databases',
    icon: Database,
    skills: ['PostgreSQL', 'Azure SQL (SQL Server)', 'MySQL', 'Redis', 'Supabase', 'Firebase', 'Versioned migrations (EF Core, Prisma)'],
  },
  {
    category: 'Testing & Quality',
    icon: ClipboardCheck,
    skills: ['System testing & test reports', 'xUnit', 'Vitest', 'Jest', 'Playwright', 'Production debugging', 'Dependabot, Semgrep, Gitleaks, Trivy'],
  },
  {
    category: 'Cloud & DevOps',
    icon: Cloud,
    skills: ['Microsoft Azure', 'AWS (EC2, VPC, IAM)', 'Google Cloud Platform', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions (CI/CD)', 'Vercel & Render', 'Prometheus & Grafana'],
  },
  {
    category: 'Software Design',
    icon: Layers,
    skills: ['Object-oriented design', 'Layered (clean) architecture', 'Dependency injection', 'Role-based access control', 'Audit logging', 'Design-decision records'],
  },
  {
    category: 'AI & Automation',
    icon: Bot,
    skills: ['AI-assisted development (Claude Code)', 'Python automation', 'pandas', 'OpenCV', 'scikit-learn', 'Computer vision'],
  },
  {
    category: 'Cybersecurity',
    icon: Shield,
    skills: ['Ethical hacking', 'Penetration testing', 'Security analysis', 'Threat assessment'],
  },
];

const softSkills = [
  { skill: 'Problem-solving', icon: Lightbulb, description: 'Tracing production issues to their cause and fixing them for good, not only for today.' },
  { skill: 'System Testing', icon: ClipboardCheck, description: 'Testing every new system before it goes to production and writing a clear report on what I found.' },
  { skill: 'Working with Clients', icon: Handshake, description: 'Meeting users on site to understand their needs, then supporting them once the system is live.' },
  { skill: 'Communication', icon: MessageSquare, description: 'Clear documentation, test reports, client visit reports and technical presentations.' },
  { skill: 'Critical Thinking', icon: Brain, description: 'Weighing design trade-offs and writing down why a decision was made.' },
  { skill: 'Research & Analysis', icon: Search, description: 'Investigating frameworks, libraries and best practices before committing to a design.' },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-accent-gradient bg-clip-text text-transparent">Technical Expertise</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Skills I use in production at work and in my own projects, from C# and Python back ends to testing, cloud
            and DevOps.
          </p>
        </div>

        {/* Technical Skills */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-8 text-center">Technical Skills</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technicalSkills.map((category) => (
              <Card key={category.category} className="p-6 bg-card-gradient border-border/50 shadow-glow-subtle hover:shadow-professional transition-smooth group">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/20 group-hover:bg-primary/30 transition-smooth">
                    <category.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h4 className="font-semibold text-foreground">{category.category}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge
                      key={skill}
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
            {softSkills.map((skill) => (
              <Card key={skill.skill} className="p-6 bg-card-gradient border-border/50 shadow-glow-subtle hover:shadow-professional transition-smooth group">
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
              I focus on high-quality software: well-architected, tested before it ships, careful with money and data,
              and built to solve real user problems. I apply engineering best practices across the full stack to deliver
              reliable products.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
