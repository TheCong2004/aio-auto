'use client';

import { FC, useEffect, useState } from 'react';
import { useCustomProviderFunction } from '@/components/sellerwix/postiz/launches/helpers/use.custom.provider.function';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
import { useT } from '@/components/sellerwix/postiz/ui/translation/get.transation.service.client';
export const PinterestBoard: FC<{
  name: string;
  value?: string;
  onValueChange: (value: string) => void;
}> = (props) => {
  const { onValueChange, name, value } = props;
  const t = useT();

  const customFunc = useCustomProviderFunction();
  const [orgs, setOrgs] = useState<undefined | any[]>();
  const { getValues } = useSettings();
  const [currentMedia, setCurrentMedia] = useState<string | undefined>();
  const onChangeInner = (val: string) => {
    setCurrentMedia(val);
    onValueChange(val);
  };
  useEffect(() => {
    customFunc.get('boards').then((data) => setOrgs(data));
    const settings = getValues()[props.name];
    if (settings) {
      setCurrentMedia(settings);
    }
  }, []);
  if (!orgs) {
    return null;
  }
  if (!orgs.length) {
    return 'No boards found, you have to create a board first';
  }
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[14px] font-[500]">Select board</label>
      <Select
        onValueChange={onChangeInner}
        value={currentMedia}
      >
        <SelectTrigger>
          <SelectValue placeholder={t('select_1', '--Select--')} />
        </SelectTrigger>
        <SelectContent>
          {orgs.map((org: any) => (
            <SelectItem key={org.id} value={org.id}>
              {org.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
