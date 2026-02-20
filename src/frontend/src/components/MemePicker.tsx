import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useMemes } from '../hooks/useMemes';
import { Loader2 } from 'lucide-react';

interface MemePickerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectMeme: (memeId: bigint) => void;
}

export default function MemePicker({ isOpen, onClose, onSelectMeme }: MemePickerProps) {
  const { memes, isLoading } = useMemes();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-black">Choose Your Meme 🔥</DialogTitle>
        </DialogHeader>
        
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-chart-1" />
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-4">
            {memes.map((meme) => (
              <button
                key={meme.id.toString()}
                onClick={() => onSelectMeme(meme.id)}
                className="group relative aspect-square rounded-lg overflow-hidden border-2 border-primary/20 hover:border-chart-1 transition-all hover:scale-105"
              >
                <img
                  src={meme.blob.getDirectURL()}
                  alt={meme.caption}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <p className="text-white font-bold text-sm px-2 text-center">
                    {meme.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
