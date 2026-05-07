'use client';

import { FC, useEffect, useState } from 'react';
import { useCustomProviderFunction } from '@/components/sellerwix/postiz/launches/helpers/use.custom.provider.function';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
import { useT } from '@/components/sellerwix/postiz/ui/translation/get.transation.service.client';

export const WhopExperienceSelect: FC<{
  name: string;
  companyId: string | undefined;
  value?: string;
  onValueChange: (value: string) => void;
}> = (props) => {
  const { onValueChange, name, companyId, value } = props;
  const t = useT();
  const customFunc = useCustomProviderFunction();
  const [experiences, setExperiences] = useState([]);
  const { getValues } = useSettings();
  const [currentExperience, setCurrentExperience] = useState<
    string | undefined
  >();
  const onChangeInner = (val: string) => {
    setCurrentExperience(val);
    onValueChange(val);
  };
  useEffect(() => {
    if (!companyId) {
      setExperiences([]);
      setCurrentExperience(undefined);
      return;
    }
    customFunc
      .get('experiences', { id: companyId })
      .then((data) => setExperiences(data));
  }, [companyId]);
  useEffect(() => {
    const settings = getValues()[name];
    if (settings) {
      setCurrentExperience(settings);
    }
  }, []);
  if (!companyId || !experiences.length) {
    return null;
  }
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[14px] font-[500]">Select Forum</label>
      <Select
        onValueChange={onChangeInner}
        value={currentExperience}
      >
        <SelectTrigger>
          <SelectValue placeholder={t('select_1', '--Select--')} />
        </SelectTrigger>
        <SelectContent>
          {experiences.map((experience: any) => (
            <SelectItem key={experience.id} value={experience.id}>
              {experience.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
