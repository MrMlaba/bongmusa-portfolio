import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  ExternalLink,
  Github,
  Fingerprint,
  Users,
  Wifi,
  Sprout,
  ShoppingCart,
  Landmark,
  GraduationCap,
  Workflow,
  Building2,
  Wheat,
  PiggyBank,
  Trophy,
  Hammer,
  type LucideIcon,
} from 'lucide-react';

type Project = {
  title: string;
  description: string;
  icon: LucideIcon;
  githubUrl: string | null;
  liveUrl: string | null;
  tech: string[];
  highlights: string[];
  category: string;
  award?: string;
  inDevelopment?: boolean;
};

const projects: Project[] = [
  {
    title: 'Enterprise Commerce API',
    description:
      'A C# and .NET 10 REST API for an online store, built as a modular monolith with four layers (domain, application, infrastructure, API). Controllers only call service interfaces, so the business logic stays out of the web layer and is tested on its own.',
    icon: ShoppingCart,
    githubUrl: 'https://github.com/MrMlaba/Enterprise-Commerce-API',
    liveUrl: null,
    tech: ['C#', '.NET 10', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'Redis', 'xUnit', 'Docker', 'GitHub Actions', 'React'],
    highlights: [
      '179 automated unit and integration tests (xUnit), which caught a transaction bug that left stray stock records after a failed transfer',
      'JWT login with refresh-token rotation, role-based access for customers, managers and admins, rate limiting and RFC 9457 error responses',
      'Idempotent checkout, so a retried request never creates a second order; stock transfers run in transactions with an audit log',
      'GitHub Actions checks for vulnerable packages, runs every test and builds the Docker image on each change',
    ],
    category: 'Back-End Engineering',
  },
  {
    title: 'DSAC Reporting & Oversight Platform',
    description:
      "Our team's winning hackathon entry, which I wrote the code for: a platform where 32 funded public entities and NPOs report budgets, spending and KPIs, and the Department of Sport, Arts and Culture sees them combined live.",
    icon: Landmark,
    githubUrl: 'https://github.com/MrMlaba/DSAC',
    liveUrl: 'https://dsac-iota.vercel.app',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Docker', 'Vitest', 'Playwright'],
    highlights: [
      "Five user roles, with each organisation's data kept separate in the data layer, not only in the UI",
      'All money calculated in whole cents in one unit-tested library, plus a script that recalculates every total and checks it against each screen',
      'A review workflow that locks figures once submitted, an append-only audit log and an explainable risk score',
    ],
    category: 'Government & Civic Tech',
    award: '1st Place · GovTech Hackathon 2026 (SITA)',
  },
  {
    title: 'School Application & Management Platform',
    description:
      'A live platform where students apply to high schools and upload documents, and schools manage admissions, classes, timetables, assignments and marks. It installs as a PWA and works offline in low-connectivity rural areas.',
    icon: GraduationCap,
    githubUrl: 'https://github.com/MrMlaba/School-Management',
    liveUrl: 'https://school-application.vercel.app',
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL', 'JWT', 'Docker', 'GitHub Actions', 'Prometheus', 'Grafana'],
    highlights: [
      "Five user roles, with each school's data kept apart in every query",
      'Versioned database migrations, API rate limits and email notifications through the Gmail API',
      'Runs in production on Render and Vercel. I diagnosed a startup race that caused an outage and added a gate that holds requests until migrations finish',
      'GitHub Actions builds, tests and starts the server against a fresh database on every push',
    ],
    category: 'Education & Social Impact',
  },
  {
    title: 'DevFlow: Self-Directed DevOps Platform',
    description:
      'A multi-tenant platform for student and small software teams that connects tasks, code, CI, security scans, deployments, monitoring and incidents in one place.',
    icon: Workflow,
    githubUrl: 'https://github.com/MrMlaba/DevFlow',
    liveUrl: 'https://devflow-two-beryl.vercel.app',
    tech: ['Next.js', 'PostgreSQL', 'Docker', 'Kubernetes (k3s)', 'Terraform', 'AWS', 'GitHub Actions', 'Prometheus', 'Grafana'],
    highlights: [
      "Next.js on PostgreSQL with row-level security keeping each team's data separate",
      'CI/CD with Jest and Playwright tests, plus Semgrep, Gitleaks, Trivy and Dependabot scans with results shown in the app',
      'AWS (VPC, EC2, IAM) provisioned with Terraform; runs on Kubernetes with autoscaling and Prometheus/Grafana monitoring',
      'Load-tested a planned GitOps rollout, found a real capacity limit and documented the trade-off instead of shipping it',
    ],
    category: 'DevOps & Cloud',
  },
  {
    title: 'eThekwini Vendor System (eV-SMS)',
    description:
      'A multilingual progressive web app for managing vendor stalls, payments, safety and municipal services for eThekwini Municipality, built with my team in a 24-hour hackathon sprint.',
    icon: Sprout,
    githubUrl: 'https://github.com/MrMlaba/eThekwini-vendor',
    liveUrl: null,
    tech: ['React', 'TypeScript', 'Tailwind', 'PWA', 'Leaflet'],
    highlights: [
      'Mobile-friendly PWA supporting 11 languages and offline use',
      'Payment processing, GPS emergency alerts and municipal bin schedules',
      'Interactive stall-management maps and an AI assistant for vendor support',
    ],
    category: 'Government & Civic Tech',
    award: '3rd Place · GovTech Hackathon 2025',
  },
  {
    title: 'Customer & Staff Management System',
    description:
      'A layered Jakarta EE web application for managing customer and staff records: servlet controllers call stateless EJB services, which persist JPA entities.',
    icon: Building2,
    githubUrl: 'https://github.com/MrMlaba/customer-staff-management',
    liveUrl: null,
    tech: ['Java 11', 'Jakarta EE 9.1', 'EJB', 'JPA (EclipseLink)', 'Servlets & JSP', 'Apache Derby', 'Maven', 'GlassFish'],
    highlights: [
      'Clear separation between web controllers, business services and persistence',
      'Server-side validation, with a custom exception hierarchy that carries clear error messages from the service layer to the user',
    ],
    category: 'Enterprise Java',
  },
  {
    title: 'RotaSense',
    description:
      "A decision-support tool that helps farmers and extension officers in KwaZulu-Natal compare crop-rotation plans using NASA Earth observation data, soil data and the farmer's own priorities.",
    icon: Wheat,
    githubUrl: null,
    liveUrl: null,
    tech: ['Python', 'FastAPI', 'Next.js', 'PostgreSQL + PostGIS', 'Redis', 'MapLibre', 'Docker'],
    highlights: [
      'Pick a field on a map; soil properties are filled in from ISRIC SoilGrids and can be replaced with lab results',
      'Ranked multi-year rotation plans with sub-scores, a season calendar and plain-language reasons',
      'Climate profiles from 20+ years of NASA POWER data, fetched with retries, a circuit breaker and a Redis cache',
      'Phases 1 to 4 of 6 complete; future-climate scenarios, isiZulu and Afrikaans come next',
    ],
    category: 'AgriTech & Data',
    inDevelopment: true,
  },
  {
    title: 'SaveWise',
    description:
      'An Android-first Flutter app that helps South Africans save first when income arrives, keep to a monthly savings commitment and see clearly where their money goes.',
    icon: PiggyBank,
    githubUrl: null,
    liveUrl: null,
    tech: ['Flutter', 'Dart', 'Riverpod', 'Supabase', 'PostgreSQL'],
    highlights: [
      'Income, expenses, savings goals and a dashboard for each pay period, from payday to payday',
      'Supabase back end with row-level security; the database stops any goal from going below zero',
      'A rule-based coach with check-ins, spending feedback and recovery plans',
      'Unit-tested money calculations; now in release preparation for Google Play',
    ],
    category: 'Mobile & FinTech',
    inDevelopment: true,
  },
  {
    title: 'Student Attendance Tracking System',
    description:
      "A web application for schools with multi-role dashboards for parents, students, administrators and school staff, and email notifications through Africa's Talking API.",
    icon: Users,
    githubUrl: 'https://github.com/MrMlaba/School-Attendance-System',
    liveUrl: null,
    tech: ['Python', 'Web Development', 'Multi-role Dashboards', 'Email API', 'Database Design'],
    highlights: ['Dashboards for every stakeholder', 'Real-time email alerts', 'Attendance analytics', 'Parent-school communication'],
    category: 'Full Stack Development',
  },
  {
    title: 'Biometric Voting System (Academic Project)',
    description:
      'A voting platform with fingerprint authentication for tamper-proof elections. A Flask back end with OpenCV verifies fingerprints captured with a smartphone camera, in place of a dedicated scanner, to deliver a working prototype on a student budget.',
    icon: Fingerprint,
    githubUrl: null,
    liveUrl: null,
    tech: ['Python', 'Flask', 'OpenCV', 'Biometric Auth', 'Security'],
    highlights: ['Smartphone-based fingerprint capture', 'Real-time verification', 'Secure vote storage', 'Anti-fraud checks'],
    category: 'Government & Civic Tech',
  },
  {
    title: 'Signal / Network Detection',
    description:
      'A web app that maps network signal strength around your location as a heatmap, shows nearby cell towers and recommends spots with better coverage.',
    icon: Wifi,
    githubUrl: null,
    liveUrl: 'https://signal-seekr-main.vercel.app',
    tech: ['React', 'Geolocation', 'Heatmap Visualization', 'Cell Tower Mapping'],
    highlights: ['Signal heatmaps from crowd-sourced measurements', 'Nearby tower details', 'Connectivity history and recommendations'],
    category: 'Networking & Wireless',
  },
];

const categoryColors: Record<string, string> = {
  'Back-End Engineering': 'bg-indigo-500/20 text-indigo-400',
  'Government & Civic Tech': 'bg-red-500/20 text-red-400',
  'Education & Social Impact': 'bg-amber-500/20 text-amber-400',
  'DevOps & Cloud': 'bg-cyan-500/20 text-cyan-400',
  'Enterprise Java': 'bg-orange-500/20 text-orange-400',
  'AgriTech & Data': 'bg-green-500/20 text-green-400',
  'Mobile & FinTech': 'bg-pink-500/20 text-pink-400',
  'Full Stack Development': 'bg-blue-500/20 text-blue-400',
  'Networking & Wireless': 'bg-sky-500/20 text-sky-400',
};

const getCategoryColor = (category: string) => categoryColors[category] ?? 'bg-primary/20 text-primary';

const linkButtonClass =
  'border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth';

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 bg-muted/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-accent-gradient bg-clip-text text-transparent">Featured Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Software I have designed, built and tested: back-end APIs, full-stack platforms running in production,
            hackathon winners, DevOps tooling and mobile apps.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project) => (
            <Card
              key={project.title}
              className="p-8 flex flex-col bg-card-gradient border-border/50 shadow-glow-subtle hover:shadow-professional transition-smooth group"
            >
              <div className="flex items-start space-x-4 mb-6">
                <div className="p-3 rounded-full bg-primary/20 group-hover:bg-primary/30 transition-smooth shrink-0">
                  <project.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{project.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    <Badge className={`text-xs ${getCategoryColor(project.category)}`}>{project.category}</Badge>
                    {project.inDevelopment && (
                      <Badge variant="outline" className="text-xs border-amber-400/60 text-amber-500">
                        <Hammer className="h-3 w-3 mr-1" />
                        In development
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              {project.award && (
                <div className="mb-4 inline-flex items-center gap-2 self-start rounded-lg border border-amber-400/40 bg-amber-400/10 px-3 py-1.5 text-sm font-medium text-amber-500">
                  <Trophy className="h-4 w-4" />
                  {project.award}
                </div>
              )}

              <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>

              <div className="mb-6">
                <h4 className="font-medium text-foreground mb-3">Key Highlights</h4>
                <ul className="space-y-2">
                  {project.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start space-x-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <Badge key={tech} variant="secondary" className="bg-secondary/60 text-secondary-foreground text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" size="sm" className={linkButtonClass}>
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Live Demo
                    </Button>
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" size="sm" className={linkButtonClass}>
                      <Github className="h-4 w-4 mr-2" />
                      View Code
                    </Button>
                  </a>
                )}
                {project.inDevelopment && !project.liveUrl && !project.githubUrl && (
                  <span className="text-sm text-muted-foreground italic">Code and demo coming soon</span>
                )}
              </div>
            </Card>
          ))}
        </div>

        {/* Project Philosophy */}
        <div className="mt-16">
          <Card className="p-8 bg-card-gradient border-border/50 shadow-professional text-center">
            <h3 className="text-xl font-semibold mb-4">Project Philosophy</h3>
            <p className="text-muted-foreground max-w-4xl mx-auto">
              I build software the way it is built at work: layered and tested, with CI on every change, money and data
              handled carefully, and decisions written down. Each project solves a real problem for the people who use it.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
