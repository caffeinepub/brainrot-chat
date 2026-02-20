import { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Loader2, Users } from 'lucide-react';
import { useMatchmaking } from '../hooks/useMatchmaking';
import { Button } from '@/components/ui/button';

export default function WaitingPage() {
  const navigate = useNavigate();
  const { isInQueue, matchedUser, enqueueUser, dequeueUser, isEnqueuing } = useMatchmaking();

  useEffect(() => {
    if (!isInQueue && !isEnqueuing) {
      enqueueUser();
    }
  }, [isInQueue, isEnqueuing, enqueueUser]);

  useEffect(() => {
    if (matchedUser) {
      navigate({ to: '/chat' });
    }
  }, [matchedUser, navigate]);

  const handleCancel = () => {
    dequeueUser();
    navigate({ to: '/' });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="relative">
          <div className="absolute inset-0 animate-ping-slow">
            <Users className="w-24 h-24 mx-auto text-chart-1 opacity-20" />
          </div>
          <Users className="w-24 h-24 mx-auto text-chart-1 relative z-10" />
        </div>

        <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-chart-1 to-chart-2">
          FINDING YOUR MATCH...
        </h1>

        <div className="flex items-center justify-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-chart-2" />
          <p className="text-xl text-muted-foreground font-bold">
            Searching for someone to vibe with
          </p>
        </div>

        <div className="bg-card/50 backdrop-blur-sm border-2 border-primary/20 rounded-2xl p-8 space-y-4">
          <p className="text-lg font-semibold text-foreground">While you wait...</p>
          <ul className="text-muted-foreground space-y-2">
            <li>✨ Get ready to share your best memes</li>
            <li>🔥 Be respectful and have fun</li>
            <li>💀 Skip if the vibe is off</li>
          </ul>
        </div>

        <Button
          onClick={handleCancel}
          variant="outline"
          size="lg"
          className="font-bold"
        >
          Cancel Search
        </Button>
      </div>
    </div>
  );
}
