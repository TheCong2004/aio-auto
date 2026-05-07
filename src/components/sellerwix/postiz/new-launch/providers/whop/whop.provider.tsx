'use client';

import {
  PostComment,
  withProvider,
} from '@/components/sellerwix/postiz/new-launch/providers/high.order.provider';
import { Input } from '@/components/ui/input';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
import { WhopCompanySelect } from '@/components/sellerwix/postiz/new-launch/providers/whop/whop.company.select';
import { WhopExperienceSelect } from '@/components/sellerwix/postiz/new-launch/providers/whop/whop.experience.select';
import { FC, useState } from 'react';
import { Controller } from 'react-hook-form';

const WhopSettings: FC = () => {
  const form = useSettings();
  const [selectedCompany, setSelectedCompany] = useState<string | undefined>(
    form.getValues().company
  );
  return (
    <div className="flex flex-col gap-4">
      <Controller
        name="company"
        control={form.control}
        render={({ field }) => (
          <WhopCompanySelect
            {...field}
            onValueChange={(val) => {
              field.onChange(val);
              setSelectedCompany(val);
            }}
          />
        )}
      />
      <Controller
        name="experience"
        control={form.control}
        render={({ field }) => (
          <WhopExperienceSelect
            {...field}
            companyId={selectedCompany}
            onValueChange={field.onChange}
          />
        )}
      />
      <div className="flex flex-col gap-1">
        <label className="text-[14px] font-[500]">Title (optional)</label>
        <Input {...form.register('title')} />
      </div>
    </div>
  );
};

export default withProvider({
  postComment: PostComment.COMMENT,
  minimumCharacters: [],
  SettingsComponent: WhopSettings,
  CustomPreviewComponent: undefined,
  dto: undefined,
  checkValidity: undefined,
  maximumCharacters: 50000,
});
