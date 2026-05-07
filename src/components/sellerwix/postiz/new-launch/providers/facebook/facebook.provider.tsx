'use client';

import {
  PostComment,
  withProvider,
} from '@/components/sellerwix/postiz/new-launch/providers/high.order.provider';
import { Input } from '@/components/ui/input';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
import { FacebookPreview } from '@/components/sellerwix/postiz/new-launch/providers/facebook/facebook.preview';

export const FacebookSettings = () => {
  const { register } = useSettings();

  return (
    <div className="flex flex-col gap-1">
      <label className="text-[14px] font-[500]">Embedded URL (only for text Post)</label>
      <Input {...register('url')} />
    </div>
  );
};

export default withProvider({
  postComment: PostComment.COMMENT,
  minimumCharacters: [],
  SettingsComponent: FacebookSettings,
  CustomPreviewComponent: FacebookPreview,
  dto: undefined,
  checkValidity: undefined,
  maximumCharacters: 63206,
});
