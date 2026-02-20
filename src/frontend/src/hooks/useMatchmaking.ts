import { useState, useEffect } from 'react';
import { useEnqueue, useDequeue, useGetNextChatMatch, useReportUser as useReportUserMutation, useStartChat } from './useQueries';
import { useInternetIdentity } from './useInternetIdentity';
import type { Principal } from '@icp-sdk/core/principal';

export function useMatchmaking() {
  const [matchedUser, setMatchedUser] = useState<Principal | null>(null);
  const [isInQueue, setIsInQueue] = useState(false);
  
  const { identity } = useInternetIdentity();
  const enqueueMutation = useEnqueue();
  const dequeueMutation = useDequeue();
  const reportUserMutation = useReportUserMutation();
  const startChatMutation = useStartChat();
  const { data: nextMatch } = useGetNextChatMatch();

  useEffect(() => {
    if (nextMatch && identity && !matchedUser) {
      const currentPrincipal = identity.getPrincipal();
      if (nextMatch.toString() !== currentPrincipal.toString()) {
        setMatchedUser(nextMatch);
        setIsInQueue(false);
        
        startChatMutation.mutate({
          user1: currentPrincipal,
          user2: nextMatch,
        });
      }
    }
  }, [nextMatch, identity, matchedUser, startChatMutation]);

  const enqueueUser = async () => {
    try {
      await enqueueMutation.mutateAsync();
      setIsInQueue(true);
    } catch (error) {
      console.error('Failed to enqueue:', error);
    }
  };

  const dequeueUser = async () => {
    try {
      await dequeueMutation.mutateAsync();
      setIsInQueue(false);
    } catch (error) {
      console.error('Failed to dequeue:', error);
    }
  };

  const reportUser = async (reported: Principal) => {
    await reportUserMutation.mutateAsync(reported);
  };

  const clearMatch = () => {
    setMatchedUser(null);
  };

  return {
    matchedUser,
    isInQueue,
    enqueueUser,
    dequeueUser,
    reportUser,
    clearMatch,
    isEnqueuing: enqueueMutation.isPending,
  };
}
