'use client';

import { FC, useEffect, useState } from 'react';
import { useCustomProviderFunction } from '@/components/sellerwix/postiz/launches/helpers/use.custom.provider.function';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
import { useT } from '@/components/sellerwix/postiz/ui/translation/get.transation.service.client';
export const HashnodePublications: FC<{
  name: string;
  value?: string;
  onValueChange: (value: string) => void;
}> = (props) => {
  const { onValueChange, name, value } = props;
  const t = useT();
  const customFunc = useCustomProviderFunction();
  const [publications, setOrgs] = useState([]);
  const { getValues } = useSettings();
  const [currentMedia, setCurrentMedia] = useState<string | undefined>();
  const onChangeInner = (val: string) => {
    setCurrentMedia(val);
    onValueChange(val);
  };
  useEffect(() => {
    customFunc.get('publications').then((data) => setOrgs(data));
    const settings = getValues()[props.name];
    if (settings) {
      setCurrentMedia(settings);
    }
  }, []);
  if (!publications.length) {
    return null;
  }
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[14px] font-[500]">Select publication</label>
      <Select
        onValueChange={onChangeInner}
        value={currentMedia}
      >
        <SelectTrigger>
          <SelectValue placeholder={t('select_1', '--Select--')} />
        </SelectTrigger>
        <SelectContent>
          {(publications || []).map((publication: any) => (
            <SelectItem key={publication.id} value={publication.id}>
              {publication.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
