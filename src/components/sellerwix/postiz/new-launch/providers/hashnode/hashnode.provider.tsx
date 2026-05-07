'use client';

import { FC } from 'react';
import {
  PostComment,
  withProvider,
} from '@/components/sellerwix/postiz/new-launch/providers/high.order.provider';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
import { Input } from '@/components/ui/input';
import { HashnodePublications } from '@/components/sellerwix/postiz/new-launch/providers/hashnode/hashnode.publications';
import { HashnodeTags } from '@/components/sellerwix/postiz/new-launch/providers/hashnode/hashnode.tags';
import { useIntegration } from '@/components/sellerwix/postiz/launches/helpers/use.integration';
import { Controller } from 'react-hook-form';
// useMediaDirectory import removed
import clsx from 'clsx';
import { MediaComponent } from '@/components/sellerwix/postiz/media/media.component';
// Canonical import removed

const HashnodeSettings: FC = () => {
  const form = useSettings();
  const { date } = useIntegration();
  return (
    <>
      <div className="flex flex-col gap-1 pb-4">
        <label className="text-[14px] font-[500]">Title</label>
        <Input {...form.register('title')} />
      </div>
      <div className="flex flex-col gap-1 pb-4">
        <label className="text-[14px] font-[500]">Subtitle</label>
        <Input {...form.register('subtitle')} />
      </div>
      <div className="flex flex-col gap-1 pb-4">
        <label className="text-[14px] font-[500]">Canonical Link</label>
        <Input {...form.register('canonical')} />
      </div>
      <MediaComponent
        label="Cover picture"
        description="Add a cover picture"
        {...form.register('main_image')}
      />
      <div className="mt-[20px]">
        <Controller
          name="publication"
          control={form.control}
          render={({ field }) => (
            <HashnodePublications
              {...field}
              onValueChange={field.onChange}
            />
          )}
        />
      </div>
      <div>
        <Controller
          name="tags"
          control={form.control}
          render={({ field }) => (
            <HashnodeTags
              {...field}
              label="Tags"
              onChange={(val) => field.onChange(val)}
            />
          )}
        />
      </div>
    </>
  );
};
export default withProvider({
  postComment: PostComment.COMMENT,
  minimumCharacters: [],
  SettingsComponent: HashnodeSettings,
  CustomPreviewComponent: undefined, // HashnodePreview,
  dto: undefined,
  checkValidity: undefined,
  maximumCharacters: 10000,
});
