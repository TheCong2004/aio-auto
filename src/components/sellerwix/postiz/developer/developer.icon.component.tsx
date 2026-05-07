'use client';

import { FC } from 'react';
import { useModals } from '@/components/sellerwix/postiz/layout/new-modal';
import { useT } from '@/components/sellerwix/postiz/ui/translation/get.transation.service.client';
import { DeveloperComponent } from '@/components/sellerwix/postiz/developer/developer.component';

export const DeveloperIconComponent: FC = () => {
  const modals = useModals();
  const t = useT();

  return (
    <div
      className="hover:text-newTextColor cursor-pointer"
      data-tooltip-id="tooltip"
      data-tooltip-content={t('developer', 'Developer')}
      onClick={() => {
        modals.openModal({
          title: t('developer', 'Developer'),
          size: '80%',
          children: <DeveloperComponent />,
        });
      }}
    >
      Developers
    </div>
  );
};
