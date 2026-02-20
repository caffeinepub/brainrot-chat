import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Sparkles, Zap, MessageCircle } from 'lucide-react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';

export default function LandingPage() {
  const navigate = useNavigate();
  const { login, identity, isLoggingIn } = useInternetIdentity();

  const handleStart = () => {
    if (!identity) {
      login();
    } else {
      navigate({ to: '/waiting' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="max-w-4xl w-full text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex justify-center mb-8">
          <img 
            src="/assets/generated/logo.dim_256x256.png" 
            alt="Brainrot Chat Logo" 
            className="w-32 h-32 md:w-48 md:h-48 animate-bounce-slow drop-shadow-glow"
          />
        </div>

        <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary via-chart-1 to-chart-2 leading-tight tracking-tight">
          BRAINROT CHAT
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground font-bold max-w-2xl mx-auto">
          Meet random people. Share epic memes. Pure chaos. 🔥
        </p>

        <div className="flex flex-wrap justify-center gap-6 py-8">
          <div className="flex items-center gap-3 bg-card/50 backdrop-blur-sm px-6 py-3 rounded-full border-2 border-primary/20">
            <Zap className="w-6 h-6 text-chart-1" />
            <span className="font-bold text-foreground">Instant Matching</span>
          </div>
          <div className="flex items-center gap-3 bg-card/50 backdrop-blur-sm px-6 py-3 rounded-full border-2 border-primary/20">
            <MessageCircle className="w-6 h-6 text-chart-2" />
            <span className="font-bold text-foreground">Real-time Chat</span>
          </div>
          <div className="flex items-center gap-3 bg-card/50 backdrop-blur-sm px-6 py-3 rounded-full border-2 border-primary/20">
            <Sparkles className="w-6 h-6 text-chart-4" />
            <span className="font-bold text-foreground">Dank Memes</span>
          </div>
        </div>

        <Button
          onClick={handleStart}
          disabled={isLoggingIn}
          size="lg"
          className="text-2xl font-black px-12 py-8 rounded-2xl bg-gradient-to-r from-chart-1 via-chart-2 to-chart-4 hover:scale-105 transition-transform duration-200 shadow-2xl hover:shadow-glow"
        >
          {isLoggingIn ? 'CONNECTING...' : identity ? 'START CHATTING' : 'LOGIN & START'}
        </Button>

        <p className="text-sm text-muted-foreground/70 pt-4">
          No video, just vibes and memes 💀
        </p>
      </div>

      <footer className="absolute bottom-4 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Built with 💜 using{' '}
        <a
          href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-foreground transition-colors"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
