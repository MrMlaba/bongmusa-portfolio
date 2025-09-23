import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Mail, 
  Phone, 
  Github, 
  Linkedin, 
  MapPin, 
  Send,
  ExternalLink 
} from 'lucide-react';

const ContactSection = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'bongumusamlaba4@gmail.com',
      link: 'mailto:bongumusamlaba4@gmail.com',
      description: 'Get in touch for opportunities and collaborations'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+27 68 017 7182',
      link: 'tel:+27680177182',
      description: 'Available for calls during business hours'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/MrMlaba',
      link: 'https://github.com/MrMlaba',
      description: 'View my code repositories and contributions'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/bongumusamlaba',
      link: 'https://linkedin.com/in/bongumusa-mlondi-9b54462ab',
      description: 'Connect for professional networking'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Durban, South Africa',
      link: null,
      description: 'Based in Durban, open to remote opportunities'
    }
  ];

  const interests = [
    'Software Development',
    'Software Engineering',
    'Open Source Contributions',
    'Tech Community Events',
    'Developer Tooling & Automation',
    'Quality & Testing Practices'
  ];

  return (
    <section id="contact" className="py-20 bg-muted/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-accent-gradient bg-clip-text text-transparent">Let's Connect</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            I'm always interested in discussing software development and engineering opportunities building maintainable applications, developer tooling, and products that solve real user problems.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {contactInfo.map((contact, index) => (
                <Card key={index} className="p-6 bg-card-gradient border-border/50 shadow-glow-subtle hover:shadow-professional transition-smooth group">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 rounded-full bg-primary/20 group-hover:bg-primary/30 transition-smooth">
                      <contact.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-1">{contact.label}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{contact.description}</p>
                      {contact.link ? (
                        <a 
                          href={contact.link}
                          target={contact.link.startsWith('http') ? '_blank' : undefined}
                          rel={contact.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="text-primary hover:text-primary/80 transition-smooth inline-flex items-center space-x-1 text-sm"
                        >
                          <span>{contact.value}</span>
                          {contact.link.startsWith('http') && <ExternalLink className="h-3 w-3" />}
                        </a>
                      ) : (
                        <span className="text-primary text-sm">{contact.value}</span>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Call to Action */}
            <Card className="mt-8 p-8 bg-card-gradient border-border/50 shadow-professional text-center">
              <h3 className="text-xl font-semibold mb-4">Ready to Collaborate?</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Whether you're looking for a project Mentoring, developer, or full-stack engineer, 
                I'm excited to discuss how my skills can contribute to your next project or organization.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="bg-accent-gradient hover:shadow-glow-blue transition-smooth"
                  onClick={() => window.location.href = 'mailto:bongumusamlaba4@gmail.com'}
                >
                  <Send className="h-5 w-5 mr-2" />
                  Send Email
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
                  onClick={() => window.open('https://linkedin.com/in/bongumusa-mlaba', '_blank')}
                >
                  <Linkedin className="h-5 w-5 mr-2" />
                  Connect on LinkedIn
                </Button>
              </div>
            </Card>
          </div>

          {/* Interests & Availability */}
          <div className="space-y-6">
            <Card className="p-6 bg-card-gradient border-border/50 shadow-glow-subtle">
              <h3 className="font-semibold text-foreground mb-4">Current Interests</h3>
              <div className="space-y-3">
                {interests.map((interest, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <span className="text-sm text-muted-foreground">{interest}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 bg-card-gradient border-border/50 shadow-glow-subtle">
              <h3 className="font-semibold text-foreground mb-4">Availability</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-foreground mb-2">Internships & Part-time</h4>
                  <p className="text-sm text-muted-foreground">Currently seeking software developer and software engineering internships or part-time roles</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-foreground mb-2">Freelance Projects</h4>
                  <p className="text-sm text-muted-foreground">Available for web and application development, developer tooling, and automation projects</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-foreground mb-2">Full-time (2025)</h4>
                  <p className="text-sm text-muted-foreground">Open to graduate positions in software development and software engineering</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card-gradient border-border/50 shadow-glow-subtle">
              <h3 className="font-semibold text-foreground mb-4">Response Time</h3>
              <p className="text-sm text-muted-foreground mb-3">
                I typically respond to emails within 24 hours and am available for calls during South African business hours.
              </p>
              <p className="text-xs text-muted-foreground">
                Timezone: SAST (UTC+2)
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;