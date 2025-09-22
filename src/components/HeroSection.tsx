import { ChevronDown, Shield, Brain, Code2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import profileImage from '@/assets/profile-hero.jpg';

const AnimatedName = () => {
  const phrases = ['Bongumusa Mlaba', 'Aspiring Developer'];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [forward, setForward] = useState(true);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const typingDelay = 230;
    const timeout = setTimeout(() => {
      if (forward) {
        if (subIndex < phrases[index].length) {
          setSubIndex(subIndex + 1);
        } else {
          setForward(false);
        }
      } else {
        if (subIndex > 0) {
          setSubIndex(subIndex - 1);
        } else {
          setForward(true);
          setIndex((index + 1) % phrases.length);
        }
      }
    }, typingDelay);

    return () => clearTimeout(timeout);
  }, [subIndex, index, forward]);

  useEffect(() => {
    const blinkInterval = setInterval(() => setBlink(b => !b), 500);
    return () => clearInterval(blinkInterval);
  }, []);

  return (
    <span className="bg-accent-gradient bg-clip-text text-transparent">
      {phrases[index].substring(0, subIndex)}
      <span className="inline-block" aria-hidden>{blink ? '|' : ' '}</span>
    </span>
  );
};

const HeroSection = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-hero-gradient relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-foreground">Hi, I'm </span>
                <AnimatedName />
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                ICT student aspiring to be a Software Developer and Software Engineer. I focus on building reliable, maintainable, and scalable applications that solve real user problems.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <Card className="p-4 bg-card-gradient border-border/50 shadow-glow-subtle">
                <div className="flex items-center space-x-3">
                  <Shield className="h-6 w-6 text-primary" />
                  <span className="text-sm font-medium">Software Development</span>
                </div>
              </Card>
              <Card className="p-4 bg-card-gradient border-border/50 shadow-glow-subtle">
                <div className="flex items-center space-x-3">
                  <Brain className="h-6 w-6 text-primary" />
                  <span className="text-sm font-medium">Software Engineering</span>
                </div>
              </Card>
              <Card className="p-4 bg-card-gradient border-border/50 shadow-glow-subtle">
                <div className="flex items-center space-x-3">
                  <Code2 className="h-6 w-6 text-primary" />
                  <span className="text-sm font-medium">Full-Stack Development</span>
                </div>
              </Card>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                size="lg" 
                className="bg-accent-gradient hover:shadow-glow-blue transition-smooth"
                onClick={() => scrollToSection('projects')}
              >
                View My Work
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
                onClick={() => scrollToSection('contact')}
              >
                Get In Touch
              </Button>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden shadow-professional">
                <img 
                  src={profileImage} 
                  alt="Bongumusa Mlaba - portfolio"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -inset-4 bg-accent-gradient rounded-full blur-lg opacity-30 animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="mt-16 text-center">
          <Card className="max-w-4xl mx-auto p-8 bg-card-gradient border-border/50 shadow-professional">
            <p className="text-lg text-muted-foreground leading-relaxed">
              My mission is to apply rigorous software engineering principles to build high-quality software. I develop practical, well-architected applications that are reliable, maintainable, and focused on delivering value to users.
            </p>
          </Card>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <button 
            onClick={() => scrollToSection('skills')}
            className="p-2 rounded-full bg-primary/20 hover:bg-primary/30 transition-smooth"
          >
            <ChevronDown className="h-6 w-6 text-primary" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;