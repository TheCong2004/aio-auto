'use client';

import {
  PostComment, withProvider
} from '@/components/sellerwix/postiz/new-launch/providers/high.order.provider';
import { FC, useState } from 'react';
import { SkoolGroupSelect } from '@/components/sellerwix/postiz/new-launch/providers/skool/skool.group.select';
import { SkoolLabelSelect } from '@/components/sellerwix/postiz/new-launch/providers/skool/skool.label.select';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
import { Input } from '@/components/ui/input';
import { Controller } from 'react-hook-form';
const SkoolComponent: FC = () => {
  const form = useSettings();
  const [selectedGroup, setSelectedGroup] = useState<string | undefined>(
    form.getValues().group
  );
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label className="text-[14px] font-[500]">Title</label>
        <Input {...form.register('title')} />
      </div>
      
      <Controller
        name="group"
        control={form.control}
        render={({ field }) => (
          <SkoolGroupSelect
            {...field}
            onValueChange={(val) => {
              field.onChange(val);
              setSelectedGroup(val);
            }}
          />
        )}
      />

      <Controller
        name="label"
        control={form.control}
        render={({ field }) => (
          <SkoolLabelSelect
            {...field}
            groupId={selectedGroup}
            onValueChange={field.onChange}
          />
        )}
      />
    </div>
  );
};
export default withProvider({
  minimumCharacters: [],
  SettingsComponent: SkoolComponent,
  CustomPreviewComponent: undefined,
  dto: undefined,
  checkValidity: undefined,
  maximumCharacters: 50000,
  postComment: PostComment.ALL,
});
