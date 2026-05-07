'use client';

import { FC, useCallback, useEffect } from 'react';
import {
  PostComment,
  withProvider,
} from '@/components/sellerwix/postiz/new-launch/providers/high.order.provider';
import { GmbSettingsDto } from '@gitroom/nestjs-libraries/dtos/posts/providers-settings/gmb.settings.dto';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { useWatch, Controller } from 'react-hook-form';

const topicTypes = [
  {
    label: 'Standard Update',
    value: 'STANDARD',
  },
  {
    label: 'Event',
    value: 'EVENT',
  },
  {
    label: 'Offer',
    value: 'OFFER',
  },
];

const callToActionTypes = [
  {
    label: 'None',
    value: 'NONE',
  },
  {
    label: 'Book',
    value: 'BOOK',
  },
  {
    label: 'Order Online',
    value: 'ORDER',
  },
  {
    label: 'Shop',
    value: 'SHOP',
  },
  {
    label: 'Learn More',
    value: 'LEARN_MORE',
  },
  {
    label: 'Sign Up',
    value: 'SIGN_UP',
  },
  {
    label: 'Get Offer',
    value: 'GET_OFFER',
  },
  {
    label: 'Call',
    value: 'CALL',
  },
];

const GmbSettings: FC = () => {
  const { register, control } = useSettings();
  const topicType = useWatch({ control, name: 'topicType' });
  const callToActionType = useWatch({ control, name: 'callToActionType' });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label className="text-[14px] font-[500]">Post Type</label>
        <Controller
          name="topicType"
          control={control}
          defaultValue="STANDARD"
          render={({ field }) => (
            <Select onValueChange={field.onChange} value={field.value}>
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                {topicTypes.map((t) => (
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
        <label className="text-[14px] font-[500]">Call to Action</label>
        <Controller
          name="callToActionType"
          control={control}
          defaultValue="NONE"
          render={({ field }) => (
            <Select onValueChange={field.onChange} value={field.value}>
              <SelectTrigger>
                <SelectValue placeholder="Select CTA" />
              </SelectTrigger>
              <SelectContent>
                {callToActionTypes.map((t) => (
                  <SelectItem key={t.value} value={t.value}>
                    {t.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </div>

      {callToActionType &&
        callToActionType !== 'NONE' &&
        callToActionType !== 'CALL' && (
          <div className="flex flex-col gap-1">
            <label className="text-[14px] font-[500]">Call to Action URL</label>
            <Input
              placeholder="https://example.com"
              {...register('callToActionUrl')}
            />
          </div>
        )}

      {topicType === 'EVENT' && (
        <div className="flex flex-col gap-[10px] mt-[10px] p-[15px] border border-input rounded-[8px]">
          <div className="text-[14px] font-medium mb-[5px]">Event Details</div>
          <div className="flex flex-col gap-1">
            <label className="text-[14px] font-[500]">Event Title</label>
            <Input
              placeholder="Event name"
              {...register('eventTitle')}
            />
          </div>
          <div className="grid grid-cols-2 gap-[10px]">
            <div className="flex flex-col gap-1">
              <label className="text-[14px] font-[500]">Start Date</label>
              <Input
                type="date"
                {...register('eventStartDate')}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[14px] font-[500]">End Date</label>
              <Input type="date" {...register('eventEndDate')} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-[10px]">
            <div className="flex flex-col gap-1">
              <label className="text-[14px] font-[500]">Start Time (optional)</label>
              <Input
                type="time"
                {...register('eventStartTime')}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[14px] font-[500]">End Time (optional)</label>
              <Input
                type="time"
                {...register('eventEndTime')}
              />
            </div>
          </div>
        </div>
      )}

      {topicType === 'OFFER' && (
        <div className="flex flex-col gap-[10px] mt-[10px] p-[15px] border border-input rounded-[8px]">
          <div className="text-[14px] font-medium mb-[5px]">Offer Details</div>
          <div className="flex flex-col gap-1">
            <label className="text-[14px] font-[500]">Coupon Code (optional)</label>
            <Input
              placeholder="SAVE20"
              {...register('offerCouponCode')}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[14px] font-[500]">Redeem Online URL (optional)</label>
            <Input
              placeholder="https://example.com/redeem"
              {...register('offerRedeemUrl')}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[14px] font-[500]">Terms & Conditions (optional)</label>
            <Input
              placeholder="Valid until..."
              {...register('offerTerms')}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default withProvider({
  postComment: PostComment.POST,
  minimumCharacters: [],
  SettingsComponent: GmbSettings,
  CustomPreviewComponent: undefined,
  dto: undefined,
  checkValidity: async (items, settings: any) => {
    // GMB posts can have text only, or text with one image
    if ((items?.length ?? 0) > 0 && (items?.[0]?.length ?? 0) > 1) {
      return 'Google My Business posts can only have one image';
    }

    // Check for video - GMB doesn't support video in local posts
    if ((items?.length ?? 0) > 0 && (items?.[0]?.length ?? 0) > 0) {
      const media = items?.[0]?.[0];
      if ((media?.path?.indexOf?.('mp4') ?? -1) > -1) {
        return 'Google My Business posts do not support video attachments';
      }
    }

    // Event posts require a title
    if (settings?.topicType === 'EVENT' && !settings?.eventTitle) {
      return 'Event posts require an event title';
    }

    return true;
  },
  maximumCharacters: 1500,
});
