'use client';

import { FC, FormEvent, useCallback, useState } from 'react';
import { useCustomProviderFunction } from '@/components/sellerwix/postiz/launches/helpers/use.custom.provider.function';
import { Input } from '@/components/ui/input';
import { useDebouncedCallback } from 'use-debounce';
import { useWatch } from 'react-hook-form';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
export const Subreddit: FC<{
  onChange: (event: {
    target: {
      name: string;
      value: {
        id: string;
        subreddit: string;
        title: string;
        name: string;
        url: string;
        body: string;
        media: any[];
      };
    };
  }) => void;
  name: string;
}> = (props) => {
  const { onChange, name } = props;
  const state = useSettings();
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
    onChange({
      target: {
        name,
        value: {
          id: String(result.id),
          subreddit: result.name,
          title: '',
          name: '',
          url: '',
          body: '',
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
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-[14px] font-[500]">Community</label>
              <Input
                value={value.subreddit}
                readOnly={true}
                name="subreddit"
              />
              {errors?.subreddit?.message && <span className="text-red-500 text-[12px]">{errors.subreddit.message}</span>}
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[14px] font-[500]">Title</label>
              <Input
                value={value.title}
                name="title"
                onChange={setTitle}
              />
              {errors?.title?.message && <span className="text-red-500 text-[12px]">{errors.title.message}</span>}
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[14px] font-[500]">URL</label>
              <Input
                value={value.url}
                name="url"
                onChange={setURL}
              />
              {errors?.url?.message && <span className="text-red-500 text-[12px]">{errors.url.message}</span>}
            </div>
          </div>
        </>
      ) : (
        <div className="relative flex flex-col gap-1">
          <label className="text-[14px] font-[500]">Search Community</label>
          <Input
            placeholder="Community"
            name="search"
            readOnly={loading}
            value={searchValue}
            onInput={async (e) => {
              // @ts-ignore
              setSearchValue(e.target.value);
              await search(e);
            }}
          />
          {errors?.message && <span className="text-red-500 text-[12px]">{errors.message}</span>}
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
