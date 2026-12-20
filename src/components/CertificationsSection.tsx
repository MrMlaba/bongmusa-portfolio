import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, Calendar } from 'lucide-react';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';

type Certification = {
  name: string;
  issuer: string;
  type: string;
  date?: string;
  description: string;
  skills: string[];
  latest?: boolean;
};

const certifications: Certification[] = [
  {
    name: 'Cybersecurity Skills Programme',
    issuer: 'Fasset & SAIGA',
    type: 'Certificate of Achievement',
    date: '20–24 April 2026',
    description: 'Completed the Fasset and SAIGA Cybersecurity Skills programme and was awarded a Certificate of Achievement.',
    skills: ['Cybersecurity'],
    latest: true,
  },
  {
    name: 'Ethical Hacker',
    issuer: 'Cisco',
    type: 'Course Certificate',
    description: 'Penetration testing techniques, vulnerability assessment and ethical hacking methodologies.',
    skills: ['Penetration Testing', 'Vulnerability Assessment', 'Security Auditing', 'Ethical Hacking'],
  },
  {
    name: 'Introduction to Cybersecurity',
    issuer: 'Cisco',
    type: 'Course Certificate',
    description: 'Foundational cybersecurity principles, threat landscape analysis and security best practices.',
    skills: ['Network Security', 'Threat Analysis', 'Security Protocols', 'Risk Assessment'],
  },
  {
    name: 'Introduction to IoT',
    issuer: 'Cisco',
    type: 'Course Certificate',
    description: 'Internet of Things fundamentals, device connectivity and the IoT ecosystem.',
    skills: ['IoT Architecture', 'Device Management', 'Connectivity Protocols', 'IoT Security'],
  },
  {
    name: 'Python Essentials 1',
    issuer: 'Cisco',
    type: 'Course Certificate',
    description: 'Python programming fundamentals, syntax and core programming concepts.',
    skills: ['Python Programming', 'Data Structures', 'Control Flow', 'Object-Oriented Programming'],
  },
  {
    name: 'AWS Cloud Practitioner',
    issuer: 'Simplilearn',
    type: 'Training Badge',
    description: 'Cloud concepts, core AWS services, security and pricing.',
    skills: ['Cloud Concepts', 'Core AWS Services', 'Cloud Security', 'Pricing'],
  },
  {
    name: 'Introduction to Containers',
    issuer: 'Amazon Web Services',
    type: 'Course Certificate',
    description: 'An introductory AWS course on containers.',
    skills: ['Containers', 'AWS'],
  },
  {
    name: 'AWS Technical Essentials',
    issuer: 'Amazon Web Services',
    type: 'Course Certificate',
    description: 'AWS cloud computing fundamentals, core services and cloud architecture principles.',
    skills: ['AWS Services', 'Cloud Architecture', 'EC2', 'S3', 'Cloud Security'],
  },
  {
    name: 'Getting Started with DevOps on AWS',
    issuer: 'Amazon Web Services',
    type: 'Course Certificate',
    description: 'DevOps practices and tools on AWS, CI/CD pipelines and automation.',
    skills: ['DevOps', 'CI/CD', 'AWS CodePipeline', 'Infrastructure as Code', 'Automation'],
  },
  {
    name: 'Eskom Expo for Young Scientists Judge',
    issuer: 'Eskom',
    type: 'Professional Recognition',
    description: "Judge evaluating high school learners' science and technology projects.",
    skills: ['Project Evaluation', 'Technical Assessment', 'Mentoring', 'Science Communication'],
  },
];

const CertificationsSection = () => {
  const headerAnim = useScrollAnimation();
  const certAnim = useStaggerAnimation(certifications.length);

  return (
    <section id="certifications" className="py-20 bg-muted/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={headerAnim.ref}
          className="text-center mb-16"
          style={{
            opacity: headerAnim.isVisible ? 1 : 0,
            transform: headerAnim.isVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-accent-gradient bg-clip-text text-transparent">Certifications</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Cybersecurity, cloud and programming courses from Fasset, Cisco and AWS, alongside my degrees.
          </p>
        </div>

        <div ref={certAnim.ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <Card
              key={cert.name}
              className={`p-6 flex flex-col bg-card-gradient border-border/50 shadow-glow-subtle hover:shadow-professional transition-smooth ${
                cert.latest ? 'ring-1 ring-primary/50' : ''
              }`}
              style={{
                opacity: certAnim.visibleItems[index] ? 1 : 0,
                transform: certAnim.visibleItems[index] ? 'translateY(0)' : 'translateY(20px)',
                transition: 'opacity 0.5s ease, transform 0.5s ease',
              }}
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/20 shrink-0">
                  <Award className="h-5 w-5 text-primary" />
                </div>
                {cert.latest && <Badge className="bg-primary text-primary-foreground text-xs">Latest</Badge>}
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-1">{cert.name}</h3>
              <p className="text-muted-foreground mb-3">{cert.issuer}</p>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <Badge variant="outline" className="border-primary text-primary text-xs">{cert.type}</Badge>
                {cert.date && (
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5 text-primary" />
                    {cert.date}
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-4">{cert.description}</p>
              <div className="mt-auto flex flex-wrap gap-2">
                {cert.skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="bg-secondary/60 text-secondary-foreground text-xs">{skill}</Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
