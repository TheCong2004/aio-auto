'use client';

import { FC } from 'react';
import {
  PostComment,
  withProvider,
} from '@/components/sellerwix/postiz/new-launch/providers/high.order.provider';
import { Input } from '@/components/ui/input';
import { useT } from '@/components/sellerwix/postiz/ui/translation/get.transation.service.client';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';

const MoltbookSettings: FC = () => {
  const form = useSettings();
  const t = useT();

  return (
    <div>
    <div className="flex flex-col gap-1">
      <label className="text-[14px] font-[500]">{t('submolt', 'Submolt')}</label>
      <Input
        placeholder="general"
        {...form.register('submolt')}
      />
    </div>
    </div>
  );
};

export default withProvider({
  postComment: PostComment.COMMENT,
  minimumCharacters: [],
  SettingsComponent: MoltbookSettings,
  CustomPreviewComponent: undefined,
  dto: undefined,
  maximumCharacters: 300,
});
