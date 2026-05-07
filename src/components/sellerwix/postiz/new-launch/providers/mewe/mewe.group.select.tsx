'use client';

import { FC, useEffect, useState } from 'react';
import { useCustomProviderFunction } from '@/components/sellerwix/postiz/launches/helpers/use.custom.provider.function';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
import { useT } from '@/components/sellerwix/postiz/ui/translation/get.transation.service.client';

export const MeweGroupSelect: FC<{
  name: string;
  value?: string;
  onValueChange: (value: string) => void;
}> = (props) => {
  const { onValueChange, name, value } = props;
  const t = useT();
  const customFunc = useCustomProviderFunction();
  const [groups, setGroups] = useState([]);
  const { getValues } = useSettings();
  const [currentGroup, setCurrentGroup] = useState<string | undefined>();

  const onChangeInner = (val: string) => {
    setCurrentGroup(val);
    onValueChange(val);
  };

  useEffect(() => {
    customFunc.get('groups').then((data) => setGroups(data));
    const settings = getValues()[props.name];
    if (settings) {
      setCurrentGroup(settings);
    }
  }, []);

  if (!groups.length) {
    return null;
  }

  return (
    <div className="flex flex-col gap-1">
      <label className="text-[14px] font-[500]">Select Group</label>
      <Select
        onValueChange={onChangeInner}
        value={currentGroup}
      >
        <SelectTrigger>
          <SelectValue placeholder={t('select_1', '--Select--')} />
        </SelectTrigger>
        <SelectContent>
          {groups.map((group: any) => (
            <SelectItem key={group.id} value={group.id}>
              {group.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
