'use client';

import {
  PostComment,
  withProvider,
} from '@/components/sellerwix/postiz/new-launch/providers/high.order.provider';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { useT } from '@/components/sellerwix/postiz/ui/translation/get.transation.service.client';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
import { LinkedinDto } from '@/lib/postiz-helpers/dtos/posts/provider-settings.dtos';
import { LinkedinPreview } from '@/components/sellerwix/postiz/new-launch/providers/linkedin/linkedin.preview';
import { Controller } from 'react-hook-form';

const LinkedInSettings = () => {
  const t = useT();
  const { watch, register, formState, control } = useSettings();
  const isCarousel = watch('post_as_images_carousel');

  return (
    <div className="mb-[20px] flex flex-col gap-4">
      <div className="flex items-center space-x-2">
        <Controller
          name="post_as_images_carousel"
          control={control}
          defaultValue={false}
          render={({ field }) => (
            <Checkbox
              id="post_as_images_carousel"
              checked={field.value}
              onCheckedChange={field.onChange}
            />
          )}
        />
        <label
          htmlFor="post_as_images_carousel"
          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
        >
          {t('post_as_images_carousel', 'Post as images carousel')}
        </label>
      </div>

      {isCarousel && (
        <div className="mt-[10px] flex flex-col gap-1">
          <label className="text-[14px] font-[500]">{t('carousel_name', 'Carousel slide name')}</label>
          <Input
            placeholder="slides"
            {...register('carousel_name')}
          />
        </div>
      )}
    </div>
  );
};
export default withProvider({
  postComment: PostComment.COMMENT,
  minimumCharacters: [],
  SettingsComponent: LinkedInSettings,
  CustomPreviewComponent: LinkedinPreview,
  dto: undefined,
  checkValidity: async (posts, vals: any) => {
    const [firstPost, ...restPosts] = posts ?? [];

    if (
      vals?.post_as_images_carousel &&
      ((firstPost?.length ?? 0) < 2 ||
        firstPost?.some((p) => (p?.path?.indexOf?.('mp4') ?? -1) > -1))
    ) {
      return 'Carousel can only be created with 2 or more images and no videos.';
    }

    if (
      (firstPost?.length ?? 0) > 1 &&
      firstPost?.some((p) => (p?.path?.indexOf?.('mp4') ?? -1) > -1)
    ) {
      return 'Can have maximum 1 media when selecting a video.';
    }
    if (restPosts?.some((p) => (p?.length ?? 0) > 0)) {
      return 'Comments can only contain text.';
    }
    return true;
  },
  maximumCharacters: 3000,
});
