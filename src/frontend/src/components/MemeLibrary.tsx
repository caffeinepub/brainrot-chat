import { useMemes } from '../hooks/useMemes';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function MemeLibrary() {
  const { memes, isLoading, likeMeme } = useMemes();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-chart-1" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {memes.map((meme) => (
        <Card key={meme.id.toString()} className="overflow-hidden border-2 border-primary/20">
          <CardContent className="p-0">
            <img
              src={meme.blob.getDirectURL()}
              alt={meme.caption}
              className="w-full aspect-square object-cover"
            />
            <div className="p-4 space-y-2">
              <p className="font-bold text-foreground">{meme.caption}</p>
              <Button
                onClick={() => likeMeme(meme.id)}
                variant="outline"
                size="sm"
                className="w-full"
              >
                <Heart className="w-4 h-4 mr-2" />
                Like
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
