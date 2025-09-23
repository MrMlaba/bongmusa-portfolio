import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  ExternalLink, 
  Github, 
  Fingerprint, 
  Users, 
  FileSearch, 
  Wifi,
  Sprout 
} from 'lucide-react';

const ProjectsSection = () => {
  const projects = [
    {
      title: 'Biometric Voting System',
      description: 'Secure voting platform with advanced biometric authentication using fingerprint and facial recognition technology. Built with Flask backend and integrated OpenCV for real-time biometric verification.',
      icon: Fingerprint,
      tech: ['Flask', 'Python', 'OpenCV', 'Biometric Auth', 'Security'],
      highlights: ['Multi-factor biometric authentication', 'Real-time face recognition', 'Secure vote storage', 'Anti-fraud mechanisms'],
      category: 'Cybersecurity & AI'
    },
    {
      title: 'Student Attendance Tracking System',
      description: 'Comprehensive web application for educational institutions featuring multi-role dashboards for parents, students, administrators, and school authorities. Integrated SMS notifications via Africa\'s Talking API.',
      icon: Users,
      tech: ['Web Development', 'Multi-role Dashboard', 'SMS API', 'Database Design'],
      highlights: ['Multi-stakeholder dashboards', 'Real-time SMS alerts', 'Attendance analytics', 'Parent-school communication'],
      category: 'Full Stack Development'
    },
    {
      title: 'Rural High School Application System',
      description: 'An easy-to-use application platform for rural students to apply remotely to their local high schools. Reduces long in-person queues, saves time for families, and streamlines admissions for administrators.',
      icon: Users,
      tech: ['React', 'TypeScript', 'Progressive Web App', 'SMS Verification', 'Offline Support'],
      highlights: ['Remote applications to avoid long queues at schools', 'Simple, mobile-first UX for low-connectivity areas', 'SMS confirmation and document upload support', 'Admin dashboard for streamlined processing'],
      category: 'Education & Social Impact'
    },
    {
      title: 'Signal/Network Detection',
      description: 'A mobile/web app that generates a heatmap of network signal strength around your location, shows nearby cell towers, and helps you stay connected by visualizing coverage and recommending optimal spots.',
      icon: Wifi,
      liveUrl: 'https://signal-seekr-main.vercel.app',
      tech: ['React', 'Geolocation', 'Heatmap Visualization', 'Cell Tower Mapping', 'Signal Analysis'],
      highlights: ['Real-time signal heatmaps based on crowd-sourced measurements', 'Nearby tower detection and details', 'History of connectivity and recommendations to improve reception', 'Exportable coverage reports'],
      category: 'Networking & Wireless'
    },
    {
      title: 'eThekwini Vendor System (eV-SMS)',
      description: 'A multilingual PWA for managing vendor stalls, payments, safety, and municipal services for the eThekwini Municipality.',
      icon: Sprout,
      tech: ['React', 'TypeScript', 'Tailwind', 'PWA', 'Leaflet'],
      highlights: ['Built a mobile-friendly PWA supporting 11 languages and offline use.',
    'Integrated payment processing, emergency alerts with GPS, and municipal bin schedules.',
    'Developed interactive maps for stall management and an AI assistant for vendor support.'],
      category: 'Full-Stack Project'
    }
  ];

  const getCategoryColor = (category: string) => {
    const colors = {
      'Cybersecurity & AI': 'bg-red-500/20 text-red-400',
      'Full Stack Development': 'bg-blue-500/20 text-blue-400',
      'AI & Machine Learning': 'bg-green-500/20 text-green-400',
      'Cloud Computing': 'bg-purple-500/20 text-purple-400',
      'Networking & Wireless': 'bg-sky-500/20 text-sky-400',
      'Education & Social Impact': 'bg-amber-500/20 text-amber-400',
      'Full-Stack Project': 'bg-orange-500/20 text-orange-400'
    };
    return colors[category as keyof typeof colors] || 'bg-primary/20 text-primary';
  };

  return (
    <section id="projects" className="py-20 bg-muted/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-accent-gradient bg-clip-text text-transparent">Featured Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A showcase of software development and engineering work focused on building practical, user-focused applications — from web apps to PWAs and tools that improve real workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="p-8 bg-card-gradient border-border/50 shadow-glow-subtle hover:shadow-professional transition-smooth group">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-full bg-primary/20 group-hover:bg-primary/30 transition-smooth">
                    <project.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">{project.title}</h3>
                    <Badge className={`text-xs ${getCategoryColor(project.category)}`}>
                      {project.category}
                    </Badge>
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                {project.description}
              </p>

              <div className="mb-6">
                <h4 className="font-medium text-foreground mb-3">Key Highlights</h4>
                <ul className="space-y-2">
                  {project.highlights.map((highlight, highlightIndex) => (
                    <li key={highlightIndex} className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <Badge 
                      key={techIndex} 
                      variant="secondary" 
                      className="bg-secondary/60 text-secondary-foreground text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex space-x-3">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
                >
                  <Github className="h-4 w-4 mr-2" />
                  Code
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Details
                </Button>

                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-block">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Live
                    </Button>
                  </a>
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
              Each project reflects my commitment to software development and engineering. I focus on building reliable, maintainable, and user-centered applications by applying solid engineering practices and modern tooling to deliver value and improve workflows.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;