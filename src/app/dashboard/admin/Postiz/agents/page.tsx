'use client';

import { FC } from 'react';
import { Agent } from '@/components/sellerwix/postiz/agents/agent';

export const AgentsPage: FC = () => {
  return (
    <div className="w-full h-full flex flex-col">
      <Agent />
    </div>
  );
};

export default AgentsPage;
