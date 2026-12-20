import { ChevronDown, Layers, ClipboardCheck, Code2, Download, Mic, MicOff } from 'lucide-react';
import { useEffect, useState, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import profileImage from '@/assets/profile-hero.jpg';

// ─────────────────────────────────────────────────────────────────────────────
// Panel Script — 3 speakers talking ABOUT Bongumusa
// ─────────────────────────────────────────────────────────────────────────────
type Speaker = 'Alex' | 'Sarah' | 'Marcus';

const PANEL_SCRIPT: { speaker: Speaker; text: string }[] = [
  { speaker: 'Alex', text: "Alright, let's talk about someone making real waves in the South African tech scene: Bongumusa Mlaba. Sarah, you've been following his work. What's your take?" },
  { speaker: 'Sarah', text: "What strikes me first is that he's solution-driven. He doesn't write code for the sake of it. He builds things that solve real problems for real communities. He's based in Durban and holds a Bachelor of ICT and an ICT Honours degree from the Durban University of Technology." },
  { speaker: 'Marcus', text: "And he's already doing it professionally. Since March 2025 he's been at IGS Solutions, working on production performance management systems for South African municipalities. He builds Python and SQL integrations over OData and Azure SQL, and every one protects live data with a preview, a backup and an audit log." },
  { speaker: 'Alex', text: "Production systems for municipalities. That's a serious responsibility." },
  { speaker: 'Sarah', text: "It is, and he takes quality seriously. He system-tests every new system before it goes to production and writes a test report on what he finds. He also goes on site to understand what clients need, and supports the users once a system is live." },
  { speaker: 'Marcus', text: "Outside work, look at his Enterprise Commerce API. It's a layered C# and .NET API with 179 automated tests that run in GitHub Actions on every change, and those tests caught a real transaction bug. That's production-grade thinking." },
  { speaker: 'Alex', text: "What about competitions?" },
  { speaker: 'Sarah', text: "He wrote the code for his team's DSAC Reporting and Oversight Platform, which won first place at the GovTech Hackathon 2026. Thirty-two funded public entities report their budgets, spending and KPIs on it, with all money calculated in whole cents. A year earlier, his team placed third at GovTech 2025 with the eThekwini Vendor System, a multilingual app for street vendors." },
  { speaker: 'Marcus', text: "And there's the School Application and Management Platform. It runs live, so students in rural areas can apply to high schools without travelling long distances, and he diagnosed and fixed a production outage on it himself. He thinks about the people technology often leaves behind." },
  { speaker: 'Alex', text: "So there's a social conscience behind the work, not just technical ambition?" },
  { speaker: 'Sarah', text: "Absolutely. He's also a science judge at the Eskom Expo for Young Scientists, giving high school learners feedback on their STEM projects. That's someone investing in the next generation." },
  { speaker: 'Marcus', text: "From a hiring perspective, I like the breadth: C#, Python, SQL, Java and TypeScript, React and Next.js, Docker, Kubernetes, Terraform and AWS. He holds certificates from Cisco and AWS and from the Fasset and SAIGA Cybersecurity Skills programme, and he uses AI-assisted tools like Claude Code every day." },
  { speaker: 'Alex', text: "So if someone's listening and thinking about reaching out, what's the bottom line?" },
  { speaker: 'Sarah', text: "Bongumusa is a builder. He sees a gap, whether it's school access, public-sector reporting or how people save money, and asks how technology can fix it. That mindset is genuinely rare." },
  { speaker: 'Marcus', text: "He's open to graduate and junior software engineering roles right now. He's based in Durban, willing to relocate and open to remote work. The contact details are right on this page." },
  { speaker: 'Alex', text: "There you have it. Bongumusa Mlaba: solution-driven, technically sharp, community-minded and ready to make an impact. Don't sleep on this one." },
];

const SPEAKER_CONFIG: Record<Speaker, { color: string; bgActive: string; role: string; initial: string; pitchOffset: number; rateOffset: number }> = {
  Alex:   { color: 'text-blue-400',    bgActive: 'bg-blue-500',    role: 'Host',             initial: 'A', pitchOffset: 0,    rateOffset: 0     },
  Sarah:  { color: 'text-purple-400',  bgActive: 'bg-purple-500',  role: 'Tech Analyst',     initial: 'S', pitchOffset: 0.3,  rateOffset: 0.05  },
  Marcus: { color: 'text-emerald-400', bgActive: 'bg-emerald-500', role: 'Talent Recruiter', initial: 'M', pitchOffset: -0.2, rateOffset: -0.05 },
};

// ─────────────────────────────────────────────────────────────────────────────
// Voice Panel Component
// ─────────────────────────────────────────────────────────────────────────────
const VoicePanelButton = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSupported] = useState(() => 'speechSynthesis' in window);
  const isPlayingRef = useRef(false);

  const getVoiceForSpeaker = useCallback((speaker: Speaker): SpeechSynthesisVoice | null => {
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;
    const prefs: Record<Speaker, string[]> = {
      Alex:   ['Google UK English Male', 'Daniel', 'Alex', 'en-GB'],
      Sarah:  ['Google UK English Female', 'Samantha', 'Victoria', 'Karen'],
      Marcus: ['Google US English', 'Fred', 'Tom', 'en-AU'],
    };
    for (const pref of prefs[speaker]) {
      const match = voices.find(v => v.name.includes(pref) || v.lang === pref);
      if (match) return match;
    }
    const fallbacks: Record<Speaker, number> = { Alex: 0, Sarah: 1, Marcus: 2 };
    return voices[fallbacks[speaker] % voices.length] ?? voices[0];
  }, []);

  const speakNext = useCallback((idx: number) => {
    if (!isPlayingRef.current || idx >= PANEL_SCRIPT.length) {
      isPlayingRef.current = false;
      setIsPlaying(false);
      return;
    }
    const line = PANEL_SCRIPT[idx];
    const config = SPEAKER_CONFIG[line.speaker];
    const utterance = new SpeechSynthesisUtterance(line.text);
    const voice = getVoiceForSpeaker(line.speaker);
    if (voice) utterance.voice = voice;
    utterance.rate = 0.9 + config.rateOffset;
    utterance.pitch = 1.0 + config.pitchOffset;
    utterance.volume = 1;
    utterance.onstart = () => {};
    utterance.onend = () => { if (isPlayingRef.current) setTimeout(() => speakNext(idx + 1), 280); };
    utterance.onerror = () => { if (isPlayingRef.current) speakNext(idx + 1); };
    window.speechSynthesis.speak(utterance);
  }, [getVoiceForSpeaker]);

  const handleToggle = () => {
    if (isPlaying) {
      window.speechSynthesis.cancel();
      isPlayingRef.current = false;
      setIsPlaying(false);
    } else {
      window.speechSynthesis.cancel();
      isPlayingRef.current = true;
      setIsPlaying(true);
      
      if (window.speechSynthesis.getVoices().length > 0) {
        speakNext(0);
      } else {
        window.speechSynthesis.onvoiceschanged = () => speakNext(0);
      }
    }
  };

  useEffect(() => () => { window.speechSynthesis.cancel(); }, []);

  if (!isSupported) return null;

  return (
    <div className="w-full">
      <button
        onClick={handleToggle}
        className={`relative group flex items-center gap-3 px-6 py-3 rounded-xl font-semibold text-sm text-white overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 ${
          isPlaying
            ? 'bg-gradient-to-r from-red-500 to-rose-600 shadow-lg shadow-red-500/30'
            : 'bg-accent-gradient shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:shadow-xl'
        }`}
      >
        {/* Animated background shimmer */}
        {!isPlaying && (
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
        )}

        {/* Pulsing ring around button */}
        {!isPlaying && (
          <span className="absolute -inset-0.5 rounded-xl bg-accent-gradient opacity-0 group-hover:opacity-40 blur-sm transition-opacity duration-300" />
        )}

        {/* Mic icon with animation */}
        <span className={`relative flex items-center justify-center w-8 h-8 rounded-full bg-white/20 ${!isPlaying ? 'group-hover:bg-white/30' : ''} transition-colors duration-200`}>
          {isPlaying ? (
            <MicOff className="h-4 w-4" />
          ) : (
            <Mic className={`h-4 w-4 ${!isPlaying ? 'group-hover:scale-110' : ''} transition-transform duration-200`} />
          )}
        </span>

        <span className="relative">
          {isPlaying ? 'Stop Listening' : 'Hear What They Say'}
        </span>

        {/* Sound wave dots when playing */}
        {isPlaying && (
          <span className="flex items-end gap-0.5 h-4">
            {[0.6, 1, 0.4, 0.8, 0.5].map((h, i) => (
              <span
                key={i}
                className="w-0.5 bg-white/80 rounded-full animate-pulse"
                style={{ height: `${h * 100}%`, animationDelay: `${i * 0.12}s`, animationDuration: `${0.5 + i * 0.1}s` }}
              />
            ))}
          </span>
        )}
      </button>

      {/* Subtle playing indicator — no script shown */}
      {isPlaying && (
        <div className="mt-3 flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </span>
          <span className="text-xs text-muted-foreground">Listening...</span>
        </div>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Typing Animation
// ─────────────────────────────────────────────────────────────────────────────
const AnimatedName = () => {
  const phrases = ['Bongumusa Mlaba', 'A Graduate Software Engineer', 'A Solution-Driven Builder'];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [forward, setForward] = useState(true);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (forward) {
        if (subIndex < phrases[index].length) { setSubIndex(s => s + 1); }
        else { setTimeout(() => setForward(false), 1800); }
      } else {
        if (subIndex > 0) { setSubIndex(s => s - 1); }
        else { setForward(true); setIndex(i => (i + 1) % phrases.length); }
      }
    }, forward ? 80 : 45);
    return () => clearTimeout(timeout);
  }, [subIndex, index, forward]);

  useEffect(() => {
    const interval = setInterval(() => setBlink(b => !b), 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className="bg-accent-gradient bg-clip-text text-transparent">
      {phrases[index].substring(0, subIndex)}
      <span className="inline-block" aria-hidden>{blink ? '|' : '\u00A0'}</span>
    </span>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Hero Section
// ─────────────────────────────────────────────────────────────────────────────
const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => { const t = setTimeout(() => setIsVisible(true), 100); return () => clearTimeout(t); }, []);

  const scrollToSection = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const handleCVDownload = () => {
    const link = document.createElement('a');
    link.href = '/cv.pdf';
    link.download = 'Bongumusa_Mlaba_CV.pdf';
    link.click();
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-hero-gradient relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-20 left-20 w-64 h-64 bg-primary rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-primary/50 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Content */}
          <div className="space-y-8 text-center lg:text-left" style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(30px)', transition: 'opacity 0.8s ease, transform 0.8s ease' }}>
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-foreground">Hi, I'm </span>
                <AnimatedName />
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                I'm an ICT Honours graduate building and testing production software for South African municipalities at IGS Solutions. I build reliable, maintainable technology that fuels innovation, strengthens communities, empowers organisations and creates a lasting impact on the world.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              {[{ icon: Code2, label: 'Software Engineering' }, { icon: Layers, label: 'Full-Stack Development' }, { icon: ClipboardCheck, label: 'System Testing' }].map(({ icon: Icon, label }, i) => (
                <Card key={i} className="p-4 bg-card-gradient border-border/50 shadow-glow-subtle" style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(20px)', transition: `opacity 0.6s ease ${0.3 + i * 0.1}s, transform 0.6s ease ${0.3 + i * 0.1}s` }}>
                  <div className="flex items-center space-x-3">
                    <Icon className="h-6 w-6 text-primary" />
                    <span className="text-sm font-medium">{label}</span>
                  </div>
                </Card>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center lg:justify-start" style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.8s ease 0.5s' }}>
              <Button size="lg" className="bg-accent-gradient hover:shadow-glow-blue transition-smooth" onClick={() => scrollToSection('projects')}>View My Work</Button>
              <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth" onClick={() => scrollToSection('contact')}>Get In Touch</Button>
              <Button variant="outline" size="lg" className="border-primary/60 text-primary/80 hover:bg-primary hover:text-primary-foreground transition-smooth" onClick={handleCVDownload}>
                <Download className="h-5 w-5 mr-2" />Download CV
              </Button>
            </div>

            {/* Voice Panel */}
            <div style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.8s ease 0.7s' }}>
              <VoicePanelButton />
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex justify-center lg:justify-end" style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'scale(1)' : 'scale(0.9)', transition: 'opacity 1s ease 0.2s, transform 1s ease 0.2s' }}>
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden shadow-professional">
                
                <img src={profileImage} alt="Bongumusa Mlaba" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -inset-4 bg-accent-gradient rounded-full blur-lg opacity-30 animate-pulse" />
            </div>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="mt-16 text-center" style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(20px)', transition: 'opacity 0.8s ease 0.8s, transform 0.8s ease 0.8s' }}>
          <Card className="max-w-4xl mx-auto p-8 bg-card-gradient border-border/50 shadow-professional">
            <p className="text-lg text-muted-foreground leading-relaxed">
              My mission is simple: build software that matters. I apply rigorous engineering principles to create applications that are scalable, maintainable, and most importantly genuinely useful to the people and communities that use them.
            </p>
          </Card>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <button onClick={() => scrollToSection('skills')} className="p-2 rounded-full bg-primary/20 hover:bg-primary/30 transition-smooth">
            <ChevronDown className="h-6 w-6 text-primary" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;