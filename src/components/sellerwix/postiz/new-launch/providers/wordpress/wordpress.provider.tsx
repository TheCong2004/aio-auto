'use client';

import { FC } from 'react';
import {
  PostComment,
  withProvider,
} from '@/components/sellerwix/postiz/new-launch/providers/high.order.provider';
import { Input } from '@/components/ui/input';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
import { WordpressPostType } from '@/components/sellerwix/postiz/new-launch/providers/wordpress/wordpress.post.type';
import { MediaComponent } from '@/components/sellerwix/postiz/media/media.component';

const WordpressSettings: FC = () => {
  const form = useSettings();
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label className="text-[14px] font-[500]">Title</label>
        <Input {...form.register('title')} />
      </div>
      <WordpressPostType {...form.register('type')} />
      <MediaComponent
        label="Cover picture"
        description="Add a cover picture"
        {...form.register('main_image')}
      />
    </div>
  );
};
export default withProvider({
  postComment: PostComment.COMMENT,
  minimumCharacters: [],
  SettingsComponent: WordpressSettings,
  CustomPreviewComponent: undefined, // WordpressPreview,
  dto: undefined,
  checkValidity: undefined,
  maximumCharacters: 100000,
});
