'use client';

import { FC } from 'react';
import {
  PostComment,
  withProvider,
} from '@/components/sellerwix/postiz/new-launch/providers/high.order.provider';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
import { Input } from '@/components/ui/input';
import { DribbbleTeams } from '@/components/sellerwix/postiz/new-launch/providers/dribbble/dribbble.teams';
import { Controller } from 'react-hook-form';
const DribbbleSettings: FC = () => {
  const { register, control } = useSettings();
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label className="text-[14px] font-[500]">Title</label>
        <Input {...register('title')} />
      </div>
      <Controller
        name="team"
        control={control}
        render={({ field }) => (
          <DribbbleTeams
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
  SettingsComponent: DribbbleSettings,
  CustomPreviewComponent: undefined,
  dto: undefined,
  checkValidity: async ([firstItem, ...otherItems] = []) => {
    const isMp4 = firstItem?.find((item) => (item?.path?.indexOf?.('mp4') ?? -1) > -1);
    if (firstItem?.length !== 1) {
      return 'Requires one item';
    }
    if (isMp4) {
      return 'Does not support mp4 files';
    }
    const details = await new Promise<{
      width: number;
      height: number;
    }>((resolve, reject) => {
      const url = new Image();
      url.onload = function () {
        // @ts-ignore
        resolve({ width: this.width, height: this.height });
      };
      url.src = firstItem?.[0]?.path;
    });
    if (
      (details?.width === 400 && details?.height === 300) ||
      (details?.width === 800 && details?.height === 600)
    ) {
      return true;
    }
    return 'Invalid image size. Requires 400x300 or 800x600 px images.';
  },
  maximumCharacters: 40000,
});
