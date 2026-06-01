import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Award, Briefcase, Calendar, Lock } from 'lucide-react';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';

const ExperienceSection = () => {
  const headerAnim = useScrollAnimation();
  const educationAnim = useStaggerAnimation(2);
  const certAnim = useStaggerAnimation(7);
  const expAnim = useStaggerAnimation(3);
  const workAnim = useScrollAnimation();
  const projectAnim = useStaggerAnimation(2);

  const education = [
    {
      degree: 'Bachelor of Information and Communication Technology Honours',
      institution: 'Durban University of Technology',
      period: '2025 - Present',
      status: 'In Progress',
      description: 'Advanced ICT program focusing on software engineering principles, research methodologies, and emerging application development techniques.',
      highlights: ['Software Engineering', 'Research Methods', 'Application Development', 'Network Fundamentals', 'Digital Forensics']
    },
    {
      degree: 'Bachelor of Information and Communication Technology',
      institution: 'Durban University of Technology',
      period: '2022 - 2025',
      status: 'Completed',
      description: 'Comprehensive ICT program covering software development, system design, and emerging application technologies.',
      highlights: ['Software Development', 'System Design', 'Database Management', 'Web Technologies', 'Programming Fundamentals']
    }
  ];

  const certifications = [
    {
      name: 'Introduction to Cybersecurity',
      issuer: 'Cisco',
      type: 'Professional Certification',
      description: 'Foundational cybersecurity principles, threat landscape analysis, and security best practices.',
      skills: ['Network Security', 'Threat Analysis', 'Security Protocols', 'Risk Assessment']
    },
    {
      name: 'Introduction to IoT',
      issuer: 'Cisco',
      type: 'Professional Certification',
      description: 'Internet of Things fundamentals, device connectivity, and IoT ecosystem understanding.',
      skills: ['IoT Architecture', 'Device Management', 'Connectivity Protocols', 'IoT Security']
    },
    {
      name: 'Ethical Hacker',
      issuer: 'Professional Development',
      type: 'Specialized Training',
      description: 'Advanced penetration testing techniques, vulnerability assessment, and ethical hacking methodologies.',
      skills: ['Penetration Testing', 'Vulnerability Assessment', 'Security Auditing', 'Ethical Hacking']
    },
    {
      name: 'Python Essentials 1',
      issuer: 'Cisco',
      type: 'Programming Certification',
      description: 'Python programming fundamentals, syntax, and core programming concepts.',
      skills: ['Python Programming', 'Data Structures', 'Control Flow', 'Object-Oriented Programming']
    },
    {
      name: 'AWS Technical Essentials',
      issuer: 'Amazon Web Services',
      type: 'Cloud Certification',
      description: 'AWS cloud computing fundamentals, core services, and cloud architecture principles.',
      skills: ['AWS Services', 'Cloud Architecture', 'EC2', 'S3', 'Cloud Security']
    },
    {
      name: 'Getting Started with DevOps on AWS',
      issuer: 'Amazon Web Services',
      type: 'DevOps Certification',
      description: 'DevOps practices and tools on AWS platform, CI/CD pipelines, and automation.',
      skills: ['DevOps', 'CI/CD', 'AWS CodePipeline', 'Infrastructure as Code', 'Automation']
    },
    {
      name: 'Eskom Expo For Young Scientists Judge',
      issuer: 'Eskom',
      type: 'Professional Recognition',
      description: 'Certified judge for evaluating high school learners\' science and technology projects.',
      skills: ['Project Evaluation', 'Technical Assessment', 'Mentoring', 'Science Communication']
    }
  ];

  const experience = [
    {
      role: 'Participant & 3rd Place Winner',
      company: 'GovTech Hackathon 2025',
      period: '2025',
      type: 'Competition Achievement',
      description: 'Participated in intensive 48-hour hackathon focused on developing technological solutions for government challenges.',
      achievements: [
        'Secured 3rd place after competitive judging and presentation',
        'Developed and built complete application within 48-hour timeframe',
        'Collaborated effectively under high-pressure environment',
        'Presented technical solution to panel of industry judges',
        'Demonstrated rapid prototyping and problem-solving skills'
      ]
    },
    {
      role: 'Participant',
      company: 'Telkom Hackathon 2025',
      period: '2025',
      type: 'Technology Competition',
      description: 'Engaged in telecommunications-focused hackathon developing innovative solutions for connectivity and digital transformation.',
      achievements: [
        'Collaborated with diverse team of developers and designers',
        'Applied technical skills in time-constrained environment',
        'Gained experience in telecom industry challenges and solutions',
        'Enhanced rapid application development capabilities'
      ]
    },
    {
      role: 'Science Project Judge',
      company: 'Eskom Expo For Young Scientists',
      period: '2025 - Present',
      type: 'Volunteer Position',
      description: 'Certified judge evaluating high school learners\' science and technology projects at regional and national levels.',
      achievements: [
        'Assessed innovative projects across multiple STEM disciplines',
        'Provided constructive feedback to young scientists and inventors',
        'Contributed to development of next generation of STEM professionals',
        'Enhanced technical evaluation and communication skills',
        'Supported educational initiatives in South African STEM community'
      ]
    }
  ];

  const projects = [
    {
      area: 'Cybersecurity Research',
      focus: 'Independent Projects',
      period: '2025 - Present',
      description: 'Self-directed research and development in cybersecurity applications, focusing on AI-driven security solutions and real-time threat detection systems.',
      achievements: [
        'Researching AI framework for real-time threat detection using adaptive AI and PPML',
        'Developed biometric authentication systems',
        'Researched ML applications in threat detection',
        'Created security-focused web applications',
        'Studied emerging cybersecurity trends and technologies'
      ]
    },
    {
      area: 'AI & Machine Learning',
      focus: 'Personal Development',
      period: '2024 - Present',
      description: 'Continuous learning and practical application of AI/ML technologies in various domains.',
      achievements: [
        'Built computer vision applications using OpenCV',
        'Implemented machine learning models with scikit-learn',
        'Developed AI-powered resume analysis tools',
        'Explored natural language processing applications'
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div
          ref={headerAnim.ref}
          className="text-center mb-16"
          style={{
            opacity: headerAnim.isVisible ? 1 : 0,
            transform: headerAnim.isVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease'
          }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-accent-gradient bg-clip-text text-transparent">Education & Experience</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A foundation built on academic study, practical certifications, and hands-on software development experience focused on building maintainable and scalable applications.
          </p>
        </div>

        {/* ── Education ── */}
        <div className="mb-16">
          <div className="flex items-center space-x-3 mb-8">
            <GraduationCap className="h-8 w-8 text-primary" />
            <h3 className="text-2xl font-semibold">Education</h3>
          </div>
          <div ref={educationAnim.ref} className="space-y-6">
            {education.map((edu, index) => (
              <Card
                key={index}
                className="p-8 bg-card-gradient border-border/50 shadow-glow-subtle"
                style={{
                  opacity: educationAnim.visibleItems[index] ? 1 : 0,
                  transform: educationAnim.visibleItems[index] ? 'translateX(0)' : 'translateX(-30px)',
                  transition: 'opacity 0.6s ease, transform 0.6s ease'
                }}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div className="mb-4 md:mb-0">
                    <h4 className="text-xl font-semibold text-foreground mb-2">{edu.degree}</h4>
                    <p className="text-lg text-muted-foreground mb-2">{edu.institution}</p>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span className="text-sm text-muted-foreground">{edu.period}</span>
                    </div>
                  </div>
                  <Badge className="bg-primary/20 text-primary self-start">{edu.status}</Badge>
                </div>
                <p className="text-muted-foreground mb-4">{edu.description}</p>
                <div className="flex flex-wrap gap-2">
                  {edu.highlights.map((h, i) => (
                    <Badge key={i} variant="secondary" className="bg-secondary/60 text-secondary-foreground text-xs">{h}</Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* ── Work Experience (Placeholder) ── */}
        <div className="mb-16">
          <div className="flex items-center space-x-3 mb-8">
            <Briefcase className="h-8 w-8 text-primary" />
            <h3 className="text-2xl font-semibold">Work Experience</h3>
          </div>
          <div
            ref={workAnim.ref}
            style={{
              opacity: workAnim.isVisible ? 1 : 0,
              transform: workAnim.isVisible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'opacity 0.7s ease, transform 0.7s ease'
            }}
          >
            <Card className="p-10 bg-card-gradient border-border/50 shadow-glow-subtle text-center">
              <div className="flex flex-col items-center space-y-4">
                <div className="p-4 rounded-full bg-primary/10 border border-primary/20">
                  <Lock className="h-8 w-8 text-primary/60" />
                </div>
                <h4 className="text-xl font-semibold text-foreground">Professional Experience</h4>
                <p className="text-muted-foreground max-w-lg">
                  Work experience details are currently being prepared and will be available soon. 
                  Check back shortly for a full overview of professional roles and accomplishments.
                </p>
                <Badge className="bg-primary/10 text-primary border border-primary/20 mt-2">
                  Coming Soon
                </Badge>
              </div>
            </Card>
          </div>
        </div>

        {/* ── Certifications ── */}
        <div className="mb-16">
          <div className="flex items-center space-x-3 mb-8">
            <Award className="h-8 w-8 text-primary" />
            <h3 className="text-2xl font-semibold">Certifications</h3>
          </div>
          <div ref={certAnim.ref} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <Card
                key={index}
                className="p-6 bg-card-gradient border-border/50 shadow-glow-subtle hover:shadow-professional transition-smooth"
                style={{
                  opacity: certAnim.visibleItems[index] ? 1 : 0,
                  transform: certAnim.visibleItems[index] ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'opacity 0.5s ease, transform 0.5s ease'
                }}
              >
                <div className="mb-4">
                  <h4 className="text-lg font-semibold text-foreground mb-2">{cert.name}</h4>
                  <p className="text-muted-foreground mb-2">{cert.issuer}</p>
                  <Badge variant="outline" className="border-primary text-primary text-xs">{cert.type}</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{cert.description}</p>
                <div className="flex flex-wrap gap-2">
                  {cert.skills.map((skill, si) => (
                    <Badge key={si} variant="secondary" className="bg-secondary/60 text-secondary-foreground text-xs">{skill}</Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* ── Professional Experience (Hackathons / Volunteer) ── */}
        <div className="mb-16">
          <div className="flex items-center space-x-3 mb-8">
            <Briefcase className="h-8 w-8 text-primary" />
            <h3 className="text-2xl font-semibold">Achievements & Volunteer Work</h3>
          </div>
          <div ref={expAnim.ref} className="space-y-6">
            {experience.map((exp, index) => (
              <Card
                key={index}
                className="p-8 bg-card-gradient border-border/50 shadow-glow-subtle"
                style={{
                  opacity: expAnim.visibleItems[index] ? 1 : 0,
                  transform: expAnim.visibleItems[index] ? 'translateX(0)' : 'translateX(-30px)',
                  transition: 'opacity 0.6s ease, transform 0.6s ease'
                }}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div className="mb-4 md:mb-0">
                    <h4 className="text-xl font-semibold text-foreground mb-2">{exp.role}</h4>
                    <p className="text-lg text-muted-foreground mb-2">{exp.company}</p>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span className="text-sm text-muted-foreground">{exp.period}</span>
                    </div>
                  </div>
                  <Badge className="bg-blue-500/20 text-blue-400 self-start">{exp.type}</Badge>
                </div>
                <p className="text-muted-foreground mb-4">{exp.description}</p>
                <div className="space-y-2">
                  {exp.achievements.map((a, ai) => (
                    <div key={ai} className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{a}</span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* ── Independent Research ── */}
        <div>
          <div className="flex items-center space-x-3 mb-8">
            <Award className="h-8 w-8 text-primary" />
            <h3 className="text-2xl font-semibold">Independent Research & Development</h3>
          </div>
          <div ref={projectAnim.ref} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="p-6 bg-card-gradient border-border/50 shadow-glow-subtle hover:shadow-professional transition-smooth"
                style={{
                  opacity: projectAnim.visibleItems[index] ? 1 : 0,
                  transform: projectAnim.visibleItems[index] ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'opacity 0.5s ease, transform 0.5s ease'
                }}
              >
                <div className="mb-4">
                  <h4 className="text-lg font-semibold text-foreground mb-2">{project.area}</h4>
                  <p className="text-muted-foreground mb-2">{project.focus}</p>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span className="text-sm text-muted-foreground">{project.period}</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{project.description}</p>
                <div className="space-y-2">
                  {project.achievements.map((a, ai) => (
                    <div key={ai} className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-xs text-muted-foreground">{a}</span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ExperienceSection;