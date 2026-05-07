'use client';

import {
  PostComment,
  withProvider,
} from '@/components/sellerwix/postiz/new-launch/providers/high.order.provider';
import { FC } from 'react';
import { MeweGroupSelect } from '@/components/sellerwix/postiz/new-launch/providers/mewe/mewe.group.select';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useWatch, Controller } from 'react-hook-form';

const MeweComponent: FC = () => {
  const form = useSettings();
  const postType = useWatch({ control: form.control, name: 'postType' });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label className="text-[14px] font-[500]">Post To</label>
        <Controller
          name="postType"
          control={form.control}
          defaultValue="timeline"
          render={({ field }) => (
            <Select onValueChange={field.onChange} value={field.value}>
              <SelectTrigger>
                <SelectValue placeholder="Select destination" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="timeline">My Timeline</SelectItem>
                <SelectItem value="group">Group</SelectItem>
              </SelectContent>
            </Select>
          )}
        />
      </div>

      {postType === 'group' && (
        <Controller
          name="group"
          control={form.control}
          render={({ field }) => (
            <MeweGroupSelect
              {...field}
              onValueChange={field.onChange}
            />
          )}
        />
      )}
    </div>
  );
};

export default withProvider({
  postComment: PostComment.POST,
  comments: false,
  minimumCharacters: [],
  SettingsComponent: MeweComponent,
  CustomPreviewComponent: undefined,
  dto: undefined,
  checkValidity: undefined,
  maximumCharacters: 63206,
});
