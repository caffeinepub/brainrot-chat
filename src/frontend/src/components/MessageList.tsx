import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useMemes } from '../hooks/useMemes';
import type { Message } from '../backend';

interface MessageListProps {
  messages: Message[];
}

export default function MessageList({ messages }: MessageListProps) {
  const { identity } = useInternetIdentity();
  const { getMemeById } = useMemes();
  const currentUserPrincipal = identity?.getPrincipal().toString();

  return (
    <>
      {messages.map((message, index) => {
        const isOwnMessage = message.sender.toString() === currentUserPrincipal;
        const meme = message.memeId !== undefined ? getMemeById(message.memeId) : null;

        return (
          <div
            key={index}
            className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}
          >
            <div
              className={`max-w-[70%] rounded-2xl p-4 ${
                isOwnMessage
                  ? 'bg-gradient-to-br from-chart-1 to-chart-2 text-white'
                  : 'bg-card border-2 border-primary/20 text-foreground'
              }`}
            >
              {meme && (
                <div className="mb-2">
                  <img
                    src={meme.blob.getDirectURL()}
                    alt={meme.caption}
                    className="rounded-lg max-w-full h-auto"
                  />
                  {meme.caption && (
                    <p className="text-xs mt-1 opacity-80">{meme.caption}</p>
                  )}
                </div>
              )}
              {message.text && (
                <p className="text-base font-medium break-words">{message.text}</p>
              )}
              <p className={`text-xs mt-1 ${isOwnMessage ? 'text-white/70' : 'text-muted-foreground'}`}>
                {new Date(Number(message.timestamp) / 1000000).toLocaleTimeString()}
              </p>
            </div>
          </div>
        );
      })}
    </>
  );
}
