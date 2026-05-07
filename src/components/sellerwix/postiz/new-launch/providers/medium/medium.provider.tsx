'use client';

import { FC } from 'react';
import {
  PostComment,
  withProvider,
} from '@/components/sellerwix/postiz/new-launch/providers/high.order.provider';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
import { Input } from '@/components/ui/input';
import { MediumPublications } from '@/components/sellerwix/postiz/new-launch/providers/medium/medium.publications';
import { MediumTags } from '@/components/sellerwix/postiz/new-launch/providers/medium/medium.tags';
import { useIntegration } from '@/components/sellerwix/postiz/launches/helpers/use.integration';
import { Controller } from 'react-hook-form';

const MediumSettings: FC = () => {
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
      <Controller
        name="publication"
        control={form.control}
        render={({ field }) => (
          <MediumPublications
            {...field}
            onValueChange={field.onChange}
          />
        )}
      />
      <div className="pt-4">
        <Controller
          name="tags"
          control={form.control}
          render={({ field }) => (
            <MediumTags
              {...field}
              label="Topics"
              onChange={(val) => field.onChange(val)}
            />
          )}
        />
      </div>
    </>
  );
};
export default withProvider({
  postComment: PostComment.POST,
  minimumCharacters: [],
  SettingsComponent: MediumSettings,
  CustomPreviewComponent: undefined, //MediumPreview,
  dto: undefined,
  checkValidity: undefined,
  maximumCharacters: 100000,
});
