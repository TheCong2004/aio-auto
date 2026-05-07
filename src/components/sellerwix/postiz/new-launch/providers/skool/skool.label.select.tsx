'use client';

import { FC, useEffect, useState } from 'react';
import { useCustomProviderFunction } from '@/components/sellerwix/postiz/launches/helpers/use.custom.provider.function';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
import { useT } from '@/components/sellerwix/postiz/ui/translation/get.transation.service.client';
export const SkoolLabelSelect: FC<{
  name: string;
  groupId: string | undefined;
  value?: string;
  onValueChange: (value: string) => void;
}> = (props) => {
  const { onValueChange, name, groupId, value } = props;
  const t = useT();
  const customFunc = useCustomProviderFunction();
  const [labels, setLabels] = useState([]);
  const { getValues } = useSettings();
  const [currentLabel, setCurrentLabel] = useState<string | undefined>();
  const onChangeInner = (val: string) => {
    setCurrentLabel(val);
    onValueChange(val);
  };
  useEffect(() => {
    if (!groupId) {
      setLabels([]);
      setCurrentLabel(undefined);
      return;
    }
    customFunc.get('label', { id: groupId }).then((data) => setLabels(data));
  }, [groupId]);
  useEffect(() => {
    const settings = getValues()[name];
    if (settings) {
      setCurrentLabel(settings);
    }
  }, []);
  if (!groupId || !labels.length) {
    return null;
  }
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[14px] font-[500]">Select Label</label>
      <Select
        onValueChange={onChangeInner}
        value={currentLabel}
      >
        <SelectTrigger>
          <SelectValue placeholder={t('select_1', '--Select--')} />
        </SelectTrigger>
        <SelectContent>
          {labels.map((label: any) => (
            <SelectItem key={label.id} value={label.id}>
              {label.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
