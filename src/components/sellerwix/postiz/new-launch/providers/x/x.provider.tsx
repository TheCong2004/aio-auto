'use client';

import {
  PostComment,
  withProvider,
} from '@/components/sellerwix/postiz/new-launch/providers/high.order.provider';
import { ThreadFinisher } from '@/components/sellerwix/postiz/new-launch/finisher/thread.finisher';
import { useT } from '@/components/sellerwix/postiz/ui/translation/get.transation.service.client';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Controller } from 'react-hook-form';

const whoCanReply = [
  {
    label: 'Everyone',
    value: 'everyone',
  },
  {
    label: 'Accounts you follow',
    value: 'following',
  },
  {
    label: 'Mentioned accounts',
    value: 'mentionedUsers',
  },
  {
    label: 'Subscribers',
    value: 'subscribers',
  },
  {
    label: 'Verified accounts',
    value: 'verified',
  },
];

const SettingsComponent = () => {
  const t = useT();
  const { register, watch, setValue, control } = useSettings();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label className="text-[14px] font-[500]">{t('label_who_can_reply_to_this_post', 'Who can reply to this post?')}</label>
        <Controller
          name="who_can_reply_post"
          control={control}
          defaultValue="everyone"
          render={({ field }) => (
            <Select onValueChange={field.onChange} value={field.value}>
              <SelectTrigger>
                <SelectValue placeholder={t('select', 'Select')} />
              </SelectTrigger>
              <SelectContent>
                {whoCanReply.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-[14px] font-[500]">Post to a community, URL (Ex: https://x.com/i/communities/1493446837214187523)</label>
        <Input {...register('community')} />
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex items-center space-x-2">
          <Controller
            name="made_with_ai"
            control={control}
            defaultValue={false}
            render={({ field }) => (
              <Checkbox
                id="made_with_ai"
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            )}
          />
          <label htmlFor="made_with_ai" className="text-sm font-medium leading-none">{t('label_made_with_ai', 'Made with AI')}</label>
        </div>
        <div className="flex items-center space-x-2">
          <Controller
            name="paid_partnership"
            control={control}
            defaultValue={false}
            render={({ field }) => (
              <Checkbox
                id="paid_partnership"
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            )}
          />
          <label htmlFor="paid_partnership" className="text-sm font-medium leading-none">{t('label_paid_partnership', 'Paid partnership')}</label>
        </div>
      </div>

      <ThreadFinisher />
    </div>
  );
};

export default withProvider({
  postComment: PostComment.POST,
  minimumCharacters: [],
  SettingsComponent: SettingsComponent,
  CustomPreviewComponent: undefined,
  dto: undefined,
  checkValidity: async (posts, settings: any, additionalSettings: any) => {
    const premium =
      additionalSettings?.find((p: any) => p?.title === 'Verified')?.value ||
      false;
    if (posts?.some((p) => (p?.length ?? 0) > 4)) {
      return 'There can be maximum 4 pictures in a post.';
    }
    if (
      posts?.some(
        (p) => p?.some((m) => (m?.path?.indexOf?.('mp4') ?? -1) > -1) && (p?.length ?? 0) > 1
      )
    ) {
      return 'There can be maximum 1 video in a post.';
    }
    for (const load of posts?.flatMap((p) => p?.flatMap((a) => a?.path)) ?? []) {
      if ((load?.indexOf?.('mp4') ?? -1) > -1) {
        const isValid = await checkVideoDuration(load, premium);
        if (!isValid) {
          return 'Video duration must be less than or equal to 140 seconds.';
        }
      }
    }
    return true;
  },
  maximumCharacters: (settings) => {
    if (settings?.[0]?.value) {
      return 4000;
    }
    return 280;
  },
});
const checkVideoDuration = async (
  url: string,
  isPremium = false
): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    const video = document.createElement('video');
    video.src = url;
    video.preload = 'metadata';
    video.onloadedmetadata = () => {
      // Check if the duration is less than or equal to 140 seconds
      const duration = video.duration;
      if ((!isPremium && duration <= 140) || isPremium) {
        resolve(true); // Video duration is acceptable
      } else {
        resolve(false); // Video duration exceeds 140 seconds
      }
    };
    video.onerror = () => {
      reject(new Error('Failed to load video metadata.'));
    };
  });
};
