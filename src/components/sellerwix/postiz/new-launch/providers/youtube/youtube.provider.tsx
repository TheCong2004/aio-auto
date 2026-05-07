'use client';

import { FC } from 'react';
import {
  PostComment,
  withProvider,
} from '@/components/sellerwix/postiz/new-launch/providers/high.order.provider';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
import { Input } from '@/components/ui/input';
import { MediumTags } from '@/components/sellerwix/postiz/new-launch/providers/medium/medium.tags';
import { MediaComponent } from '@/components/sellerwix/postiz/media/media.component';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Controller } from 'react-hook-form';
import { YoutubePreview } from '@/components/sellerwix/postiz/new-launch/providers/youtube/youtube.preview';
const type = [
  {
    label: 'Public',
    value: 'public',
  },
  {
    label: 'Private',
    value: 'private',
  },
  {
    label: 'Unlisted',
    value: 'unlisted',
  },
];

const madeForKids = [
  {
    label: 'No',
    value: 'no',
  },
  {
    label: 'Yes',
    value: 'yes',
  },
];
const YoutubeSettings: FC = () => {
  const { register, control } = useSettings();
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label className="text-[14px] font-[500]">Title</label>
        <Input {...register('title')} maxLength={100} />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-[14px] font-[500]">Type</label>
        <Controller
          name="type"
          control={control}
          defaultValue="public"
          render={({ field }) => (
            <Select onValueChange={field.onChange} value={field.value}>
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                {type.map((t) => (
                  <SelectItem key={t.value} value={t.value}>
                    {t.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-[14px] font-[500]">Made for kids</label>
        <Controller
          name="selfDeclaredMadeForKids"
          control={control}
          defaultValue="no"
          render={({ field }) => (
            <Select onValueChange={field.onChange} value={field.value}>
              <SelectTrigger>
                <SelectValue placeholder="Made for kids?" />
              </SelectTrigger>
              <SelectContent>
                {madeForKids.map((t) => (
                  <SelectItem key={t.value} value={t.value}>
                    {t.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </div>
      <Controller
        name="tags"
        control={control}
        render={({ field }) => (
          <MediumTags
            {...field}
            label="Tags"
            onChange={(val) => field.onChange(val)}
          />
        )}
      />
      <div className="mt-[20px]">
        <MediaComponent
          type="image"
          width={1280}
          height={720}
          label="Thumbnail"
          description="Thumbnail picture (optional)"
          {...register('thumbnail')}
        />
      </div>
    </div>
  );
};
export default withProvider({
  postComment: PostComment.COMMENT,
  comments: false,
  minimumCharacters: [],
  SettingsComponent: YoutubeSettings,
  CustomPreviewComponent: YoutubePreview,
  dto: undefined,
  checkValidity: async (items) => {
    const [firstItems] = items ?? [];
    if (items?.[0]?.length !== 1) {
      return 'You need one media';
    }
    if ((firstItems?.[0]?.path?.indexOf?.('mp4') ?? -1) === -1) {
      return 'Item must be a video';
    }
    return true;
  },
  maximumCharacters: 5000,
});
