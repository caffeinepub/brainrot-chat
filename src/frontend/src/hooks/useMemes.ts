import { useGetAllMemes, useLikeMeme } from './useQueries';
import type { Meme } from '../backend';

export function useMemes() {
  const { data: memes = [], isLoading } = useGetAllMemes();
  const likeMutation = useLikeMeme();

  const getMemeById = (memeId: bigint): Meme | undefined => {
    return memes.find((meme) => meme.id === memeId);
  };

  const likeMeme = async (memeId: bigint) => {
    await likeMutation.mutateAsync(memeId);
  };

  return {
    memes,
    isLoading,
    getMemeById,
    likeMeme,
  };
}
