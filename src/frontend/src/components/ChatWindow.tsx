import { useEffect, useRef } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import MessageList from './MessageList';
import type { Message } from '../backend';

interface ChatWindowProps {
  messages: Message[];
}

export default function ChatWindow({ messages }: ChatWindowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="flex-1 p-4 overflow-hidden">
      <ScrollArea className="h-full">
        <div ref={scrollRef} className="space-y-4 pb-4">
          {messages.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg font-semibold">
                Say hi! Start the conversation 👋
              </p>
            </div>
          ) : (
            <MessageList messages={messages} />
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
