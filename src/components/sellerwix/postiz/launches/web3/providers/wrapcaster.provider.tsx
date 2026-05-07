'use client';

import React, { FC, useMemo, useState, useCallback, useEffect } from 'react';
import { Web3ProviderInterface } from '@/components/sellerwix/postiz/launches/web3/web3.provider.interface';
import { useVariables } from '@/components/sellerwix/postiz/ui/helpers/variable.context';
import { TopTitle } from '@/components/sellerwix/postiz/launches/helpers/top.title.component';
import { useModals } from '@/components/sellerwix/postiz/layout/new-modal';
import { LoadingComponent } from '@/components/sellerwix/postiz/layout/loading';
import { ButtonCaster } from '@/components/sellerwix/postiz/auth/providers/farcaster.provider';

// Mocks for missing @neynar/react
const NeynarAuthButton = ({ children, onLogin }: any) => <div onClick={() => onLogin('')}>{children}</div>;
const NeynarContextProvider = ({ children }: any) => <>{children}</>;
const Theme = { Dark: 'dark' };
const useNeynarContext = () => ({ client_id: '' });
type INeynarAuthenticatedUser = any;

export const WrapcasterProvider: FC<Web3ProviderInterface> = (props) => {
  const [_, state] = props.nonce.split('||');
  const modal = useModals();
  const [hide, setHide] = useState(false);
  const auth = useCallback(
    (code: string) => {
      setHide(true);
      return props.onComplete(code, state);
    },
    [state]
  );
  return (
    <div className="justify-center items-center flex">
      {hide ? (
        <div className="justify-center items-center flex -mt-[90px]">
          <LoadingComponent width={100} height={100} />
        </div>
      ) : (
        <div className="justify-center items-center py-[20px] flex-col w-[500px]">
          <div>Click on the bottom below to start the process</div>
          <ButtonCaster login={auth} />
        </div>
      )}
    </div>
  );
};
