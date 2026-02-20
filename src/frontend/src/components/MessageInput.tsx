import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, Smile } from 'lucide-react';

interface MessageInputProps {
  onSendMessage: (text: string) => void;
  onOpenMemePicker: () => void;
}

export default function MessageInput({ onSendMessage, onOpenMemePicker }: MessageInputProps) {
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-card/80 backdrop-blur-sm border-t-2 border-primary/20">
      <div className="max-w-6xl mx-auto flex gap-2">
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={onOpenMemePicker}
          className="shrink-0"
        >
          <Smile className="w-5 h-5" />
        </Button>
        <Input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 text-base"
        />
        <Button
          type="submit"
          disabled={!message.trim()}
          size="icon"
          className="shrink-0 bg-gradient-to-r from-chart-1 to-chart-2"
        >
          <Send className="w-5 h-5" />
        </Button>
      </div>
    </form>
  );
}
