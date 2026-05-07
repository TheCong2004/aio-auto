'use client';

import React from 'react';
import { useT } from '@/components/sellerwix/postiz/ui/translation/get.transation.service.client';
import dynamic from 'next/dynamic';
import EmailNotificationsComponent from '@/components/sellerwix/postiz/settings/email-notifications.component';
import ShortlinkPreferenceComponent from '@/components/sellerwix/postiz/settings/shortlink-preference.component';

const MetricComponent = dynamic(
  () => import('@/components/sellerwix/postiz/settings/metric.component'),
  {
    ssr: false,
  }
);

export const GlobalSettings = () => {
  const t = useT();
  return (
    <div className="flex flex-col">
      <h3 className="text-[20px]">{t('global_settings', 'Global Settings')}</h3>
      <MetricComponent />
      <EmailNotificationsComponent />
      <ShortlinkPreferenceComponent />
    </div>
  );
};
