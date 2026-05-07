'use client';

import { FC, useState } from 'react';
import { useT } from '@/components/sellerwix/postiz/ui/translation/get.transation.service.client';
import { GlobalSettings } from '@/components/sellerwix/postiz/settings/global.settings';
import { TeamsComponent } from '@/components/sellerwix/postiz/settings/teams.component';
import { SignaturesComponent } from '@/components/sellerwix/postiz/settings/signatures.component';
import clsx from 'clsx';

const tabs = [
  { key: 'global', label: 'Global Settings' },
  { key: 'team', label: 'Team Members' },
  { key: 'signatures', label: 'Signatures' },
];

export const SettingsComponent: FC = () => {
  const t = useT();
  const [activeTab, setActiveTab] = useState('global');

  return (
    <div className="flex flex-1 h-full min-h-0 bg-newBgColor text-textColor">
      {/* Sidebar nav */}
      <div className="w-[220px] min-w-[220px] bg-newBgColorInner border-r border-newTableBorder flex flex-col gap-[4px] p-[16px]">
        <h2 className="text-[18px] font-semibold mb-[12px] text-textColor">
          {t('settings', 'Settings')}
        </h2>
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={clsx(
              'text-left px-[12px] py-[8px] rounded-[8px] text-[14px] font-medium transition-all',
              activeTab === tab.key
                ? 'bg-boxFocused text-textItemFocused'
                : 'text-textColor hover:bg-boxHover'
            )}
          >
            {t(tab.key, tab.label)}
          </button>
        ))}
      </div>

      {/* Content area */}
      <div className="flex-1 overflow-y-auto p-[32px]">
        {activeTab === 'global' && <GlobalSettings />}
        {activeTab === 'team' && <TeamsComponent />}
        {activeTab === 'signatures' && <SignaturesComponent />}
      </div>
    </div>
  );
};
