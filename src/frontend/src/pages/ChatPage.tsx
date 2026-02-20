import { useEffect, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import ChatWindow from '../components/ChatWindow';
import MessageInput from '../components/MessageInput';
import ChatControls from '../components/ChatControls';
import MemePicker from '../components/MemePicker';
import { useMatchmaking } from '../hooks/useMatchmaking';
import { useChat } from '../hooks/useChat';

export default function ChatPage() {
  const navigate = useNavigate();
  const { matchedUser, clearMatch } = useMatchmaking();
  const { messages, sendTextMessage, sendMemeMessage, resetChat } = useChat(matchedUser);
  const [isMemePickerOpen, setIsMemePickerOpen] = useState(false);

  useEffect(() => {
    if (!matchedUser) {
      navigate({ to: '/' });
    }
  }, [matchedUser, navigate]);

  const handleSkip = () => {
    resetChat();
    clearMatch();
    navigate({ to: '/waiting' });
  };

  const handleDisconnect = () => {
    resetChat();
    clearMatch();
    navigate({ to: '/' });
  };

  const handleSendMeme = (memeId: bigint) => {
    sendMemeMessage(memeId);
    setIsMemePickerOpen(false);
  };

  if (!matchedUser) {
    return null;
  }

  return (
    <div className="h-screen flex flex-col">
      <header className="bg-card/80 backdrop-blur-sm border-b-2 border-primary/20 p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-chart-1 rounded-full animate-pulse" />
            <h2 className="text-xl font-black text-foreground">
              Connected to Stranger
            </h2>
          </div>
          <ChatControls onSkip={handleSkip} onDisconnect={handleDisconnect} />
        </div>
      </header>

      <main className="flex-1 overflow-hidden">
        <div className="h-full max-w-6xl mx-auto flex flex-col">
          <ChatWindow messages={messages} />
          <MessageInput
            onSendMessage={sendTextMessage}
            onOpenMemePicker={() => setIsMemePickerOpen(true)}
          />
        </div>
      </main>

      <MemePicker
        isOpen={isMemePickerOpen}
        onClose={() => setIsMemePickerOpen(false)}
        onSelectMeme={handleSendMeme}
      />
    </div>
  );
}
