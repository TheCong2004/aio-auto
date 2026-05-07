'use client';

import { FC } from 'react';
import {
  PostComment,
  withProvider,
} from '@/components/sellerwix/postiz/new-launch/providers/high.order.provider';
import { Input } from '@/components/ui/input';
import { MediaComponent } from '@/components/sellerwix/postiz/media/media.component';
import { SelectOrganization } from '@/components/sellerwix/postiz/new-launch/providers/devto/select.organization';
import { DevtoTags } from '@/components/sellerwix/postiz/new-launch/providers/devto/devto.tags';
import { useIntegration } from '@/components/sellerwix/postiz/launches/helpers/use.integration';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
import { Controller } from 'react-hook-form';

const DevtoSettings: FC = () => {
  const form = useSettings();
  const { date } = useIntegration();
  return (
    <>
      <div className="flex flex-col gap-1 pb-4">
        <label className="text-[14px] font-[500]">Title</label>
        <Input {...form.register('title')} />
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
          name="organization"
          control={form.control}
          render={({ field }) => (
            <SelectOrganization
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
          defaultValue={[]}
          render={({ field }) => (
            <DevtoTags
              {...field}
              label="Tags (Maximum 4)"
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
  SettingsComponent: DevtoSettings,
  CustomPreviewComponent: undefined, // DevtoPreview,
  dto: undefined,
  checkValidity: undefined,
  maximumCharacters: 100000,
});
