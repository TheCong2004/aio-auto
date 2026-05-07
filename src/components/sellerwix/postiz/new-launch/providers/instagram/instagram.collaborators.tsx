'use client';

import {
  PostComment,
  withProvider,
} from '@/components/sellerwix/postiz/new-launch/providers/high.order.provider';
import { FC } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
import { InstagramCollaboratorsTags } from '@/components/sellerwix/postiz/new-launch/providers/instagram/instagram.tags';
import { useT } from '@/components/sellerwix/postiz/ui/translation/get.transation.service.client';
import { InstagramPreview } from '@/components/sellerwix/postiz/new-launch/providers/instagram/instagram.preview';
import { InstagramDto } from '@/lib/postiz-helpers/dtos/posts/provider-settings.dtos';
import { Controller } from 'react-hook-form';
const postType = [
  {
    value: 'post',
    label: 'Post / Reel',
  },
  {
    value: 'story',
    label: 'Story',
  },
];

const graduationStrategies = [
  {
    value: 'MANUAL',
    label: 'Manual',
  },
  {
    value: 'SS_PERFORMANCE',
    label: 'Auto (based on performance)',
  },
];
const InstagramCollaborators: FC<{
  values?: any;
}> = (props) => {
  const t = useT();
  const { watch, register, formState, control } = useSettings();
  const postCurrentType = watch('post_type');
  const isTrialReel = watch('is_trial_reel');
  return (
    <>
      <div className="flex flex-col gap-1">
        <label className="text-[14px] font-[500]">Post Type</label>
        <Controller
          name="post_type"
          control={control}
          defaultValue="post"
          render={({ field }) => (
            <Select onValueChange={field.onChange} value={field.value}>
              <SelectTrigger>
                <SelectValue placeholder={t('select_post_type', 'Select Post Type...')} />
              </SelectTrigger>
              <SelectContent>
                {postType.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </div>

      {postCurrentType !== 'story' && (
        <InstagramCollaboratorsTags
          label="Collaborators (max 3) - accounts can't be private"
          {...register('collaborators', {
            value: [],
          })}
        />
      )}

      {postCurrentType === 'post' && (
        <div className="mt-[18px] flex flex-col gap-[18px]">
          <div className="flex items-center space-x-2">
            <Controller
              name="is_trial_reel"
              control={control}
              defaultValue={false}
              render={({ field }) => (
                <Checkbox
                  id="is_trial_reel"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              )}
            />
            <label
              htmlFor="is_trial_reel"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              {t('trial_reel', 'Trial Reel (share only to non-followers first)')}
            </label>
          </div>

          {isTrialReel && (
            <div className="flex flex-col gap-1">
              <label className="text-[14px] font-[500]">Graduation Strategy</label>
              <Controller
                name="graduation_strategy"
                control={control}
                defaultValue="MANUAL"
                render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select graduation strategy" />
                    </SelectTrigger>
                    <SelectContent>
                      {graduationStrategies.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          )}
        </div>
      )}
    </>
  );
};
export default withProvider<InstagramDto>({
  postComment: PostComment.COMMENT,
  minimumCharacters: [],
  SettingsComponent: InstagramCollaborators,
  CustomPreviewComponent: InstagramPreview,
  dto: undefined,
  checkValidity: async ([firstPost, ...otherPosts] = [], settings) => {
    if (!firstPost?.length) {
      return 'Should have at least one media';
    }
    if (settings?.is_trial_reel) {
      if ((firstPost?.length ?? 0) > 1) {
        return 'Trial Reels can only have one video';
      }
      const hasVideo = firstPost?.some(
        (f) => (f?.path?.indexOf?.('mp4') ?? -1) > -1
      );
      if (!hasVideo) {
        return 'Trial Reels must be a video';
      }
    }
    const checkVideosLength = await Promise.all(
      firstPost
        ?.filter((f) => (f?.path?.indexOf?.('mp4') ?? -1) > -1)
        ?.flatMap((p) => p?.path)
        ?.map((p) => {
          return new Promise<number>((res) => {
            const video = document.createElement('video');
            video.preload = 'metadata';
            video.src = p;
            video.addEventListener('loadedmetadata', () => {
              res(video.duration);
            });
          });
        }) ?? []
    );
    for (const video of checkVideosLength) {
      if (video > 60 && settings?.post_type === 'story') {
        return 'Stories should be maximum 60 seconds';
      }
      if (video > 180 && settings?.post_type === 'post') {
        return 'Reel should be maximum 180 seconds';
      }
    }
    return true;
  },
  maximumCharacters: 2200,
  comments: 'no-media'
});
