'use client';

import {
  PostComment,
  withProvider,
} from '@/components/sellerwix/postiz/new-launch/providers/high.order.provider';
import { FC } from 'react';
import { DiscordChannelSelect } from '@/components/sellerwix/postiz/new-launch/providers/discord/discord.channel.select';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
import { Controller } from 'react-hook-form';
const DiscordComponent: FC = () => {
  const form = useSettings();
  return (
    <div className="flex flex-col gap-4">
      <Controller
        name="channel"
        control={form.control}
        render={({ field }) => (
          <DiscordChannelSelect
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
  SettingsComponent: DiscordComponent,
  CustomPreviewComponent: undefined,
  dto: undefined,
  checkValidity: undefined,
  maximumCharacters: 1980,
});
