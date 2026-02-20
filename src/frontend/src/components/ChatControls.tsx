import { Button } from '@/components/ui/button';
import { SkipForward, LogOut, Flag } from 'lucide-react';
import { useState } from 'react';
import { useMatchmaking } from '../hooks/useMatchmaking';
import { toast } from 'sonner';

interface ChatControlsProps {
  onSkip: () => void;
  onDisconnect: () => void;
}

export default function ChatControls({ onSkip, onDisconnect }: ChatControlsProps) {
  const { matchedUser, reportUser } = useMatchmaking();
  const [isReporting, setIsReporting] = useState(false);

  const handleReport = async () => {
    if (!matchedUser) return;
    
    setIsReporting(true);
    try {
      await reportUser(matchedUser);
      toast.success('User reported successfully');
      onSkip();
    } catch (error) {
      toast.error('Failed to report user');
    } finally {
      setIsReporting(false);
    }
  };

  return (
    <div className="flex gap-2">
      <Button
        onClick={handleReport}
        disabled={isReporting}
        variant="outline"
        size="sm"
        className="font-bold"
      >
        <Flag className="w-4 h-4 mr-2" />
        Report
      </Button>
      <Button
        onClick={onSkip}
        variant="outline"
        size="sm"
        className="font-bold"
      >
        <SkipForward className="w-4 h-4 mr-2" />
        Skip
      </Button>
      <Button
        onClick={onDisconnect}
        variant="destructive"
        size="sm"
        className="font-bold"
      >
        <LogOut className="w-4 h-4 mr-2" />
        Disconnect
      </Button>
    </div>
  );
}
