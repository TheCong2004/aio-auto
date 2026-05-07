'use client';

import { FC, useCallback } from 'react';
import {
  PostComment,
  withProvider,
} from '@/components/sellerwix/postiz/new-launch/providers/high.order.provider';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
import { useFieldArray } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { deleteDialog } from '@/components/sellerwix/postiz/ui/helpers/delete.dialog';
import { Subreddit } from './subreddit';
import { useT } from '@/components/sellerwix/postiz/ui/translation/get.transation.service.client';
import { Controller } from 'react-hook-form';
const LemmySettings: FC = () => {
  const { register, control } = useSettings();
  const { fields, append, remove } = useFieldArray({
    control,
    // control props comes from useForm (optional: if you are using FormContext)
    name: 'subreddit', // unique name for your Field Array
  });
  const t = useT();

  const addField = useCallback(() => {
    append({});
  }, [fields, append]);
  const deleteField = useCallback(
    (index: number) => async () => {
      if (
        !(await deleteDialog(
          t(
            'are_you_sure_you_want_to_delete_this_subreddit',
            'Are you sure you want to delete this Subreddit?'
          )
        ))
      )
        return;
      remove(index);
    },
    [fields, remove]
  );
  return (
    <>
      <div className="flex flex-col gap-[20px] mb-[20px]">
        {fields.map((field, index) => (
          <div key={field.id} className="flex flex-col relative">
            <div
              onClick={deleteField(index)}
              className="absolute -start-[10px] justify-center items-center flex -top-[10px] w-[20px] h-[20px] bg-red-600 rounded-full text-textColor"
            >
              x
            </div>
            <Controller
              name={`subreddit.${index}.value`}
              control={control}
              render={({ field }) => (
                <Subreddit
                  {...field}
                  onChange={(val) => field.onChange(val)}
                />
              )}
            />
          </div>
        ))}
      </div>
      <Button onClick={addField}>{t('add_community', 'Add Community')}</Button>
      {fields.length === 0 && (
        <div className="text-red-500 text-[12px] mt-[10px]">
          {t(
            'please_add_at_least_one_subreddit',
            'Please add at least one Subreddit'
          )}
        </div>
      )}
    </>
  );
};
export default withProvider({
  postComment: PostComment.COMMENT,
  minimumCharacters: [],
  SettingsComponent: LemmySettings,
  CustomPreviewComponent: undefined,
  dto: undefined,
  checkValidity: async (items) => {
    const [firstItems] = items ?? [];
    if (
      firstItems?.length &&
      (firstItems?.[0]?.path?.indexOf?.('png') ?? -1) === -1 &&
      (firstItems?.[0]?.path?.indexOf?.('jpg') ?? -1) === -1 &&
      (firstItems?.[0]?.path?.indexOf?.('jpef') ?? -1) === -1 &&
      (firstItems?.[0]?.path?.indexOf?.('gif') ?? -1) === -1
    ) {
      return 'You can set only one picture for a cover';
    }
    return true;
  },
  maximumCharacters: 10000,
});
