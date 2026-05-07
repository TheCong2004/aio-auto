'use client';

import {
  PostComment,
  withProvider,
} from '@/components/sellerwix/postiz/new-launch/providers/high.order.provider';
import { FC } from 'react';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
import { SlackChannelSelect } from '@/components/sellerwix/postiz/new-launch/providers/slack/slack.channel.select';
import { Controller } from 'react-hook-form';
const SlackComponent: FC = () => {
  const form = useSettings();
  return (
    <div className="flex flex-col gap-4">
      <Controller
        name="channel"
        control={form.control}
        render={({ field }) => (
          <SlackChannelSelect
            {...field}
            onValueChange={field.onChange}
          />
        )}
      />
    </div>
  );
};
export default withProvider({
  postComment: PostComment.COMMENT,
  minimumCharacters: [],
  SettingsComponent: SlackComponent,
  CustomPreviewComponent: undefined,
  dto: undefined,
  checkValidity: undefined,
  maximumCharacters: 400000,
});
