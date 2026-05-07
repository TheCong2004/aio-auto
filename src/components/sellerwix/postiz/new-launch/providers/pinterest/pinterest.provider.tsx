'use client';

import { FC } from 'react';
import {
  PostComment,
  withProvider,
} from '@/components/sellerwix/postiz/new-launch/providers/high.order.provider';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
import { PinterestBoard } from '@/components/sellerwix/postiz/new-launch/providers/pinterest/pinterest.board';
import { Input } from '@/components/ui/input';
import { Controller } from 'react-hook-form';
import { PinterestPreview } from '@/components/sellerwix/postiz/new-launch/providers/pinterest/pinterest.preview';
const PinterestSettings: FC = () => {
  const { register, control } = useSettings();
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label className="text-[14px] font-[500]">Title</label>
        <Input {...register('title')} />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-[14px] font-[500]">Link</label>
        <Input {...register('link')} />
      </div>
      <Controller
        name="board"
        control={control}
        render={({ field }) => (
          <PinterestBoard
            {...field}
            onValueChange={field.onChange}
          />
        )}
      />
      <div className="flex flex-col gap-1">
        <label className="text-[14px] font-[500]">Select Pin Color</label>
        <Input type="color" {...register('dominant_color')} className="w-[100px] h-[40px] p-1" />
      </div>
    </div>
  );
};
export default withProvider({
  postComment: PostComment.COMMENT,
  minimumCharacters: [],
  comments: false,
  SettingsComponent: PinterestSettings,
  CustomPreviewComponent: PinterestPreview,
  dto: undefined,
  checkValidity: async ([firstItem, ...otherItems] = []) => {
    const isMp4 = firstItem?.find((item) => (item?.path?.indexOf?.('mp4') ?? -1) > -1);
    const isPicture = firstItem?.find(
      (item) => (item?.path?.indexOf?.('mp4') ?? -1) === -1
    );
    if ((firstItem?.length ?? 0) === 0) {
      return 'Requires at least one media';
    }
    if (isMp4 && firstItem?.length !== 2 && !isPicture) {
      return 'If posting a video you have to also include a cover image as second media';
    }
    if (isMp4 && (firstItem?.length ?? 0) > 2) {
      return 'If posting a video you can only have two media items';
    }

    if (
      (firstItem?.length ?? 0) > 1 &&
      firstItem?.every((p) => (p?.path?.indexOf?.('mp4') ?? -1) == -1)
    ) {
      const loadAll: Array<{
        width: number;
        height: number;
      }> = (await Promise.all(
        firstItem?.map((p) => {
          return new Promise((resolve, reject) => {
            const url = new Image();
            url.onload = function () {
              // @ts-ignore
              resolve({ width: this.width, height: this.height });
            };
            url.src = p?.path;
          });
        }) ?? []
      )) as any;
      const checkAllTheSameWidthHeight = loadAll?.every((p, i, arr) => {
        return p?.width === arr?.[0]?.width && p?.height === arr?.[0]?.height;
      });
      if (!checkAllTheSameWidthHeight) {
        return 'Requires all images to have the same width and height';
      }
    }
    return true;
  },
  maximumCharacters: 500,
});
