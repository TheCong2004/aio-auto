import { FC, useEffect, useState } from 'react';
import {
  Integrations,
  useCalendar,
} from '@/components/sellerwix/postiz/launches/calendar.context';
import { PickPlatforms } from '@/components/sellerwix/postiz/launches/helpers/pick.platform.component';
import { useIntegration } from '@/components/sellerwix/postiz/launches/helpers/use.integration';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Controller } from 'react-hook-form';
import { useSettings } from '@/components/sellerwix/postiz/launches/helpers/use.values';
import clsx from 'clsx';
import { useT } from '@/components/sellerwix/postiz/ui/translation/get.transation.service.client';
const delayOptions = [
  {
    name: 'Immediately',
    value: 0,
  },
  {
    name: '1 hour',
    value: 3600000,
  },
  {
    name: '2 hours',
    value: 7200000,
  },
  {
    name: '3 hours',
    value: 10800000,
  },
  {
    name: '8 hours',
    value: 28800000,
  },
  {
    name: '12 hours',
    value: 43200000,
  },
  {
    name: '15 hours',
    value: 54000000,
  },
  {
    name: '24 hours',
    value: 86400000,
  },
];
export const InternalChannels: FC<{
  plugs: {
    identifier: string;
    title: string;
    description: string;
    pickIntegration: string[];
    fields: {
      name: string;
      description: string;
      type: string;
      placeholder: string;
      validation?: RegExp;
    }[];
  }[];
}> = (props) => {
  const { plugs } = props;
  return (
    <div>
      {plugs.map((plug, index) => (
        <Plug plug={plug} key={index} />
      ))}
    </div>
  );
};
const PlugField: FC<{
  plugIdentifier: string;
  field: {
    name: string;
    description: string;
    type: string;
    placeholder: string;
    validation?: RegExp;
  };
}> = ({ plugIdentifier, field }) => {
  const fieldName = `plug--${plugIdentifier}--${field.name}`;
  const { register } = useSettings();

  if (field.type === 'textarea') {
    return (
      <div className="flex flex-col gap-1">
        <label className="text-[14px] font-[500]">{field.description}</label>
        <Textarea
          {...register(fieldName)}
          placeholder={field.placeholder}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1">
      <label className="text-[14px] font-[500]">{field.description}</label>
      <Input
        {...register(fieldName)}
        placeholder={field.placeholder}
      />
    </div>
  );
};

const Plug: FC<{
  plug: {
    identifier: string;
    title: string;
    description: string;
    pickIntegration: string[];
    fields: {
      name: string;
      description: string;
      type: string;
      placeholder: string;
      validation?: RegExp;
    }[];
  };
}> = ({ plug }) => {
  const { allIntegrations, integration } = useIntegration();
  const t = useT();

  const { watch, setValue, control, register } = useSettings();
  const [load, setLoad] = useState(false);
  const val = watch(`plug--${plug.identifier}--integrations`);
  const active = watch(`plug--${plug.identifier}--active`);
  useEffect(() => {
    setTimeout(() => {
      setLoad(true);
    }, 20);
  }, []);
  const [localValue, setLocalValue] = useState<Integrations[]>(
    (val || []).map((p: any) => ({
      ...p,
    }))
  );
  useEffect(() => {
    setValue(`plug--${plug.identifier}--integrations`, [...localValue]);
  }, [localValue, plug, setValue]);
  const [allowedIntegrations] = useState(
    allIntegrations.filter(
      (i) =>
        plug.pickIntegration.includes(i.identifier) && integration?.id !== i.id
    )
  );
  if (!load) {
    return null;
  }
  return (
    <div
      key={plug.title}
      className="flex flex-col gap-[10px] border-tableBorder border p-[15px] rounded-lg"
    >
      <div className="flex items-center">
        <div className="flex-1">{plug.title}</div>
        <div>
          <Switch
            checked={!!active}
            onCheckedChange={(checked) =>
              setValue(`plug--${plug.identifier}--active`, checked)
            }
          />
        </div>
      </div>
      <div className="w-full max-w-[600px] overflow-y-auto pb-[10px] text-[12px] flex flex-col gap-[10px]">
        {!allowedIntegrations.length ? (
          'No available accounts'
        ) : (
          <div
            className={clsx(
              'flex flex-col gap-[10px]',
              !active && 'opacity-25 pointer-events-none'
            )}
          >
            <div>{plug.description}</div>
            <div className="flex flex-col gap-1">
              <label className="text-[14px] font-[500]">Delay</label>
              <Controller
                name={`plug--${plug.identifier}--delay`}
                control={control}
                render={({ field }) => (
                  <Select
                    onValueChange={(val) => field.onChange(Number(val))}
                    value={String(field.value ?? 0)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select delay" />
                    </SelectTrigger>
                    <SelectContent>
                      {delayOptions.map((p) => (
                        <SelectItem key={p.name} value={String(p.value)}>
                          {p.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
            {plug.fields.length > 0 && (
              <div className="flex flex-col gap-[10px]">
                {plug.fields.map((field) => (
                  <PlugField
                    key={field.name}
                    plugIdentifier={plug.identifier}
                    field={field}
                  />
                ))}
              </div>
            )}
            <div>
              {t('accounts_that_will_engage', 'Accounts that will engage:')}
            </div>
            <PickPlatforms
              hide={false}
              integrations={allowedIntegrations}
              selectedIntegrations={localValue}
              singleSelect={false}
              isMain={true}
              onChange={setLocalValue}
            />
          </div>
        )}
      </div>
    </div>
  );
};
