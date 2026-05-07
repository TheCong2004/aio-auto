'use client';

import {
  PostComment,
  withProvider,
} from '@/components/sellerwix/postiz/new-launch/providers/high.order.provider';
import { Input } from '@/components/ui/input';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
import { SelectList } from '@/components/sellerwix/postiz/new-launch/providers/listmonk/select.list';
import { SelectTemplates } from '@/components/sellerwix/postiz/new-launch/providers/listmonk/select.templates';
import { Controller } from 'react-hook-form';

const SettingsComponent = () => {
  const form = useSettings();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label className="text-[14px] font-[500]">Subject</label>
        <Input {...form.register('subject')} />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-[14px] font-[500]">Preview</label>
        <Input {...form.register('preview')} />
      </div>
      <Controller
        name="list"
        control={form.control}
        render={({ field }) => (
          <SelectList
            {...field}
            onValueChange={field.onChange}
          />
        )}
      />
      <Controller
        name="template"
        control={form.control}
        render={({ field }) => (
          <SelectTemplates
            {...field}
            onValueChange={field.onChange}
          />
        )}
      />
    </div>
  );
};

export default withProvider({
  postComment: PostComment.POST,
  minimumCharacters: [],
  SettingsComponent: SettingsComponent,
  CustomPreviewComponent: undefined,
  dto: undefined,
  checkValidity: undefined,
  maximumCharacters: 300000,
});
