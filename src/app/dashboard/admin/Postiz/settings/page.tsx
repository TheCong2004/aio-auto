'use client';

import { FC } from 'react';
import { SettingsComponent } from '@/components/sellerwix/postiz/settings/settings.component';

export const SettingsPage: FC = () => {
  return (
    <div className="w-full h-full">
      <SettingsComponent />
    </div>
  );
};

export default SettingsPage;
