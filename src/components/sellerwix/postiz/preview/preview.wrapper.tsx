'use client';

import useSWR from 'swr';
import { ContextWrapper } from '@/components/sellerwix/postiz/layout/user.context';
import { ReactNode, useCallback } from 'react';
import { useFetch } from '@/lib/postiz-helpers/utils/custom.fetch';
import { Toaster } from '@/components/sellerwix/postiz/ui/toaster/toaster';
import { MantineWrapper } from '@/components/sellerwix/postiz/ui/helpers/mantine.wrapper';
import { useVariables } from '@/components/sellerwix/postiz/ui/helpers/variable.context';
import { CopilotKit } from '@copilotkit/react-core';
export const PreviewWrapper = ({ children }: { children: ReactNode }) => {
  const fetch = useFetch();
  const { backendUrl } = useVariables();
  const load = useCallback(async (path: string) => {
    return await (await fetch(path)).json();
  }, []);
  const { data: user } = useSWR('/user/self', load, {
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
    revalidateIfStale: false,
    refreshWhenOffline: false,
    refreshWhenHidden: false,
  });
  return (
    <ContextWrapper user={user}>
      <CopilotKit
        credentials="include"
        runtimeUrl={backendUrl + '/copilot/chat'}
        showDevConsole={false}
      >
        <MantineWrapper>
          <Toaster />
          {children}
        </MantineWrapper>
      </CopilotKit>
    </ContextWrapper>
  );
};
