import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Meme, Message } from '../backend';
import { Principal } from '@icp-sdk/core/principal';

export function useGetAllMemes() {
  const { actor, isFetching } = useActor();

  return useQuery<Meme[]>({
    queryKey: ['memes'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllMemes();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useLikeMeme() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (memeId: bigint) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.likeMeme(memeId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['memeLikes'] });
    },
  });
}

export function useEnqueue() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.enqueue();
    },
  });
}

export function useDequeue() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.dequeue();
    },
  });
}

export function useGetNextChatMatch() {
  const { actor, isFetching } = useActor();

  return useQuery<Principal | null>({
    queryKey: ['nextMatch'],
    queryFn: async () => {
      if (!actor) return null;
      try {
        return await actor.getNextChatMatch();
      } catch {
        return null;
      }
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 2000,
  });
}

export function useSendMessage() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async ({ chatId, message }: { chatId: Principal; message: Message }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.sendMessage(chatId, message);
    },
  });
}

export function useFinishChat() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (chatId: Principal) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.finishChat(chatId);
    },
  });
}

export function useReportUser() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (reported: Principal) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.reportUser(reported);
    },
  });
}

export function useStartChat() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async ({ user1, user2 }: { user1: Principal; user2: Principal }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.startChat(user1, user2);
    },
  });
}
