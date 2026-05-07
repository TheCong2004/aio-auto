'use client';

import { FC, FormEvent, useCallback, useMemo, useState } from 'react';
import { useCustomProviderFunction } from '@/components/sellerwix/postiz/launches/helpers/use.custom.provider.function';
import { Input } from '@/components/ui/input';
import { useDebouncedCallback } from 'use-debounce';
import { Button } from '@/components/ui/button';
import clsx from 'clsx';
import { MultiMediaComponent } from '@/components/sellerwix/postiz/media/media.component';
import { useWatch } from 'react-hook-form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
import { useIntegration } from '@/components/sellerwix/postiz/launches/helpers/use.integration';
import { useT } from '@/components/sellerwix/postiz/ui/translation/get.transation.service.client';
import { useLaunchStore } from '@/components/sellerwix/postiz/new-launch/store';
export const RenderOptions: FC<{
  options: Array<'self' | 'link' | 'media'>;
  onClick: (current: 'self' | 'link' | 'media') => void;
  value: 'self' | 'link' | 'media';
}> = (props) => {
  const { options, onClick, value } = props;
  const mapValues = useMemo(() => {
    return options?.map((p) => ({
      children: (
        <>
          {p === 'self'
            ? 'Post'
            : p === 'link'
            ? 'Link'
            : p === 'media'
            ? 'Media'
            : ''}
        </>
      ),
      id: p,
      onClick: () => onClick(p),
    })) || [];
  }, [options]);
  return (
    <div className="flex">
      {mapValues.map((p) => (
        <Button
          className={clsx('flex-1', p.id !== value && 'bg-secondary')}
          key={p.id}
          {...p}
        />
      ))}
    </div>
  );
};
export const Subreddit: FC<{
  onChange: (event: {
    target: {
      name: string;
      value: {
        id: string;
        name: string;
      };
    };
  }) => void;
  name: string;
}> = (props) => {
  const { onChange, name } = props;
  const state = useSettings();
  const t = useT();

  const { date } = useIntegration();
  const dummy = useLaunchStore((state) => state.dummy);
  const split = name.split('.');
  const [loading, setLoading] = useState(false);
  // @ts-ignore
  const errors = state?.formState?.errors?.[split?.[0]]?.[split?.[1]]?.value;
  const [results, setResults] = useState([]);
  const func = useCustomProviderFunction();
  const value = useWatch({
    name,
  });
  const [searchValue, setSearchValue] = useState('');
  const setResult = (result: { id: string; name: string }) => async () => {
    setLoading(true);
    setSearchValue('');
    const restrictions = await func.get('restrictions', {
      subreddit: result.name,
    });
    onChange({
      target: {
        name,
        value: {
          ...restrictions,
          type: restrictions.allow[0],
          media: [],
        },
      },
    });
    setLoading(false);
  };
  const setTitle = useCallback(
    (e: any) => {
      onChange({
        target: {
          name,
          value: {
            ...value,
            title: e.target.value,
          },
        },
      });
    },
    [value]
  );
  const setType = useCallback(
    (e: string) => {
      onChange({
        target: {
          name,
          value: {
            ...value,
            type: e,
          },
        },
      });
    },
    [value]
  );
  const setMedia = useCallback(
    (e: any) => {
      onChange({
        target: {
          name,
          value: {
            ...value,
            media: e.target.value.map((p: any) => p),
          },
        },
      });
    },
    [value]
  );
  const setURL = useCallback(
    (e: any) => {
      onChange({
        target: {
          name,
          value: {
            ...value,
            url: e.target.value,
          },
        },
      });
    },
    [value]
  );
  const setFlair = useCallback(
    (e: any) => {
      onChange({
        target: {
          name,
          value: {
            ...value,
            flair: value.flairs.find((p: any) => p.id === e.target.value),
          },
        },
      });
    },
    [value]
  );
  const search = useDebouncedCallback(
    useCallback(async (e: FormEvent<HTMLInputElement>) => {
      // @ts-ignore
      setResults([]);
      // @ts-ignore
      if (!e.target.value) {
        return;
      }
      // @ts-ignore
      const results = await func.get('subreddits', { word: e.target.value });
      // @ts-ignore
      setResults(results);
    }, []),
    500
  );
  return (
    <div className="bg-primary p-[20px]">
      {value?.subreddit ? (
        <>
          <div className="flex flex-col gap-1 pb-4">
            <label className="text-[14px] font-[500]">Subreddit</label>
            <Input
              value={value.subreddit || ''}
              readOnly={true}
              name="subreddit"
              className={errors?.subreddit?.message ? 'border-red-500' : ''}
            />
            {errors?.subreddit?.message && <span className="text-red-500 text-xs">{errors.subreddit.message}</span>}
          </div>
          <div className="mb-[12px]">
            <RenderOptions
              value={value.type}
              options={value.allow}
              onClick={setType}
            />
          </div>
          <div className="flex flex-col gap-1 pb-4">
            <label className="text-[14px] font-[500]">Title</label>
            <Input
              value={value.title || ''}
              name="title"
              onChange={setTitle}
              className={errors?.title?.message ? 'border-red-500' : ''}
            />
            {errors?.title?.message && <span className="text-red-500 text-xs">{errors.title.message}</span>}
          </div>
          <div className="flex flex-col gap-1 pb-4">
            <label className="text-[14px] font-[500]">Flair</label>
            <Select
              value={value?.flair?.id ? String(value.flair.id) : ''}
              onValueChange={(val: string) => setFlair({ target: { value: val } })}
            >
              <SelectTrigger className={`w-full ${errors?.flair?.message ? 'border-red-500' : ''}`}>
                <SelectValue placeholder={t('select_flair', '--Select Flair--')} />
              </SelectTrigger>
              <SelectContent>
                {value?.flairs?.map((f: any) => (
                  <SelectItem key={f.name} value={String(f.id)}>
                    {f.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors?.flair?.message && <span className="text-red-500 text-xs">{errors.flair.message}</span>}
          </div>
          {value.type === 'link' && (
            <div className="flex flex-col gap-1 pb-4">
              <label className="text-[14px] font-[500]">URL</label>
              <Input
                value={value.url || ''}
                name="url"
                onChange={setURL}
                className={errors?.url?.message ? 'border-red-500' : ''}
              />
              {errors?.url?.message && <span className="text-red-500 text-xs">{errors.url.message}</span>}
            </div>
          )}
        </>
      ) : (
        <div className="relative">
          <div className="flex flex-col gap-1 pb-4">
            <label className="text-[14px] font-[500]">Search Subreddit</label>
            <Input
              placeholder="/r/selfhosted"
              name="search"
              readOnly={loading}
              value={searchValue || ''}
              onInput={async (e: any) => {
                setSearchValue(e.target.value);
                await search(e);
              }}
              className={errors?.message ? 'border-red-500' : ''}
            />
            {errors?.message && <span className="text-red-500 text-xs">{errors.message}</span>}
          </div>
          {!!results.length && !loading && (
            <div className="z-[400] w-full absolute bg-input -mt-[20px] outline-none border-fifth border cursor-pointer">
              {results.map((r: { id: string; name: string }) => (
                <div
                  onClick={setResult(r)}
                  key={r.id}
                  className="px-[16px] py-[5px] hover:bg-secondary"
                >
                  {r.name}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
