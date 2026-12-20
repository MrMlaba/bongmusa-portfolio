import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Award, Briefcase, Calendar, Trophy } from 'lucide-react';
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation';

const work = [
  {
    role: 'Application Support & Implementation Specialist Intern',
    company: 'IGS Solutions',
    period: 'March 2025 – Present',
    summary: 'Performance Management Systems (IPMS / EPMS / OPMS) for South African municipalities.',
    achievements: [
      'Built integrations for bulk KPI uploads, partial record updates (OData MERGE with ETag concurrency), employee audits, account creation and OData-to-Azure SQL sync. Each one protects live production data with a dry-run preview, an automatic backup before any write, audit logging and input checks.',
      'System-test every new system before it goes to production, and write a test report on the findings.',
      'Combined standalone Python automation scripts into one Flask web app over OData services and Azure SQL, with live progress logs that guide users through multi-step employee and KPI onboarding.',
      'Investigate and resolve production issues for municipal users (KPI approvals, performance agreement signing, uploads, permissions and workflows), and trace audit trails for Auditor-General queries.',
      'Built a Streamlit and pandas dashboard over OData for 4+ production municipal systems covering 5,000+ employees and 1,000+ KPIs per financial year, with scores validated against independently audited figures.',
      'Designed a layered Individual Performance Scorecard Engine (data access, scoring rules and HTML/Word/Excel output kept separate), so a schema or rule change is made in one place.',
      'Work on site with PMS managers and directors to understand their needs, help them respond to Auditor-General findings, and write client visit reports.',
    ],
    tech: ['Python', 'SQL', 'OData', 'Azure SQL', 'Flask', 'Streamlit', 'pandas', 'System Testing'],
  },
];

const education = [
  {
    degree: 'Bachelor of ICT Honours (NQF 8)',
    institution: 'Durban University of Technology',
    period: 'Feb 2025 – Nov 2025',
    status: 'Completed',
    description: 'An advanced ICT programme focused on software engineering principles, research methodology and emerging application development techniques.',
    highlights: ['Software Engineering', 'Research Methods', 'Application Development', 'Network Fundamentals', 'Digital Forensics'],
  },
  {
    degree: 'Bachelor of Information and Communication Technology (NQF 7)',
    institution: 'Durban University of Technology',
    period: 'Feb 2022 – Nov 2024',
    status: 'Completed · Average 69%',
    description: 'A comprehensive ICT programme covering software development, system design and emerging application technologies.',
    highlights: ['Software Development', 'System Design', 'Database Management', 'Web Technologies', 'Programming Fundamentals'],
  },
];

const achievements = [
  {
    role: '1st Place Winner',
    company: 'GovTech Hackathon 2026 (SITA)',
    period: '2026',
    type: 'Competition Achievement',
    description: "Won first place with the DSAC Reporting & Oversight Platform, built for the Department of Sport, Arts and Culture's reporting-and-oversight challenge.",
    achievements: [
      "Wrote the code for our team's winning entry",
      'Built a live platform where 32 funded public entities and NPOs report budgets, spending and KPIs',
      'Calculated all money in whole cents and checked every total against what each screen shows',
    ],
  },
  {
    role: '3rd Place Winner',
    company: 'GovTech Hackathon 2025',
    period: '2025',
    type: 'Competition Achievement',
    description: 'Placed third with the eThekwini Vendor System, built for eThekwini Metro in a 24-hour team sprint.',
    achievements: [
      'Secured 3rd place after competitive judging and presentation',
      'Built a complete, multilingual progressive web app within the time limit',
      'Collaborated effectively under pressure',
      'Presented the technical solution to a panel of industry judges',
    ],
  },
  {
    role: 'Participant',
    company: 'Telkom Hackathon 2025',
    period: '2025',
    type: 'Technology Competition',
    description: 'A telecommunications-focused hackathon developing solutions for connectivity and digital transformation.',
    achievements: [
      'Collaborated with a diverse team of developers and designers',
      'Applied technical skills in a time-constrained environment',
      'Gained experience with telecom industry challenges and solutions',
    ],
  },
  {
    role: 'Science Project Judge',
    company: 'Eskom Expo for Young Scientists',
    period: '2025 – Present',
    type: 'Volunteer Position',
    description: "Judge evaluating high school learners' science and technology projects at regional and national levels.",
    achievements: [
      'Assess innovative projects across multiple STEM disciplines',
      'Give constructive feedback to young scientists and inventors',
      'Support the next generation of South African STEM professionals',
    ],
  },
];

const research = [
  {
    area: 'Cybersecurity Research',
    focus: 'Independent Projects',
    period: '2025 – Present',
    description: 'Self-directed research and development in cybersecurity applications, focusing on AI-driven security solutions and real-time threat detection systems.',
    achievements: [
      'Researching an AI framework for real-time threat detection using adaptive AI and PPML',
      'Developed biometric authentication systems',
      'Researched ML applications in threat detection',
      'Created security-focused web applications',
      'Studied emerging cybersecurity trends and technologies',
    ],
  },
  {
    area: 'AI & Machine Learning',
    focus: 'Personal Development',
    period: '2024 – Present',
    description: 'Continuous learning and practical application of AI/ML technologies in various domains.',
    achievements: [
      'Built computer vision applications using OpenCV',
      'Implemented machine learning models with scikit-learn',
      'Developed AI-powered resume analysis tools',
      'Explored natural language processing applications',
      'Use AI-assisted development tools (Claude Code) every day at work',
    ],
  },
];

const fadeUp = (visible: boolean, delay = 0) => ({
  opacity: visible ? 1 : 0,
  transform: visible ? 'translateY(0)' : 'translateY(30px)',
  transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
});

const slideIn = (visible: boolean) => ({
  opacity: visible ? 1 : 0,
  transform: visible ? 'translateX(0)' : 'translateX(-30px)',
  transition: 'opacity 0.6s ease, transform 0.6s ease',
});

const ExperienceSection = () => {
  const headerAnim = useScrollAnimation();
  const workAnim = useStaggerAnimation(work.length);
  const educationAnim = useStaggerAnimation(education.length);
  const achievementAnim = useStaggerAnimation(achievements.length);
  const researchAnim = useStaggerAnimation(research.length);

  return (
    <section id="experience" className="py-20 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div ref={headerAnim.ref} className="text-center mb-16" style={fadeUp(headerAnim.isVisible)}>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-accent-gradient bg-clip-text text-transparent">Experience & Education</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Production software for South African municipalities since March 2025, built on two ICT degrees and
            two GovTech hackathon podium finishes.
          </p>
        </div>

        {/* ── Work Experience ── */}
        <div className="mb-16">
          <div className="flex items-center space-x-3 mb-8">
            <Briefcase className="h-8 w-8 text-primary" />
            <h3 className="text-2xl font-semibold">Work Experience</h3>
          </div>
          <div ref={workAnim.ref} className="space-y-6">
            {work.map((job, index) => (
              <Card key={job.company} className="p-8 bg-card-gradient border-border/50 shadow-glow-subtle" style={slideIn(workAnim.visibleItems[index])}>
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4 gap-4">
                  <div>
                    <h4 className="text-xl font-semibold text-foreground mb-2">{job.role}</h4>
                    <p className="text-lg text-muted-foreground mb-2">{job.company}</p>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span className="text-sm text-muted-foreground">{job.period}</span>
                    </div>
                  </div>
                  <Badge className="bg-green-500/20 text-green-500 self-start">Current Role</Badge>
                </div>
                <p className="text-muted-foreground font-medium mb-4">{job.summary}</p>
                <div className="space-y-2 mb-6">
                  {job.achievements.map((a, ai) => (
                    <div key={ai} className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{a}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  {job.tech.map((t) => (
                    <Badge key={t} variant="secondary" className="bg-secondary/60 text-secondary-foreground text-xs">{t}</Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* ── Education ── */}
        <div className="mb-16">
          <div className="flex items-center space-x-3 mb-8">
            <GraduationCap className="h-8 w-8 text-primary" />
            <h3 className="text-2xl font-semibold">Education</h3>
          </div>
          <div ref={educationAnim.ref} className="space-y-6">
            {education.map((edu, index) => (
              <Card key={edu.degree} className="p-8 bg-card-gradient border-border/50 shadow-glow-subtle" style={slideIn(educationAnim.visibleItems[index])}>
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
                  {edu.highlights.map((h) => (
                    <Badge key={h} variant="secondary" className="bg-secondary/60 text-secondary-foreground text-xs">{h}</Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* ── Achievements & Volunteer Work ── */}
        <div className="mb-16">
          <div className="flex items-center space-x-3 mb-8">
            <Trophy className="h-8 w-8 text-primary" />
            <h3 className="text-2xl font-semibold">Achievements & Volunteer Work</h3>
          </div>
          <div ref={achievementAnim.ref} className="space-y-6">
            {achievements.map((exp, index) => (
              <Card key={exp.company} className="p-8 bg-card-gradient border-border/50 shadow-glow-subtle" style={slideIn(achievementAnim.visibleItems[index])}>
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
          <div ref={researchAnim.ref} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {research.map((project, index) => (
              <Card
                key={project.area}
                className="p-6 bg-card-gradient border-border/50 shadow-glow-subtle hover:shadow-professional transition-smooth"
                style={fadeUp(researchAnim.visibleItems[index])}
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
