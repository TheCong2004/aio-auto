import { FC, useCallback, useState } from 'react';
import dayjs from 'dayjs';
// Replaced missing @mantine/dates with native inputs
const Calendar = ({ onChange, value }: any) => (
  <div className="flex flex-col gap-2">
    <input 
      type="date" 
      value={dayjs(value).format('YYYY-MM-DD')} 
      onChange={(e) => onChange(new Date(e.target.value))}
      className="bg-sixth text-textColor border border-tableBorder p-2 rounded outline-none"
    />
  </div>
);

const TimeInput = ({ onChange, defaultValue, label, className }: any) => (
  <div className="flex flex-col gap-2">
    {label && <label className="text-textColor text-sm">{label}</label>}
    <input 
      type="time" 
      defaultValue={dayjs(defaultValue).format('HH:mm')}
      onChange={(e) => {
         const [h, m] = e.target.value.split(':');
         const d = new Date(defaultValue);
         d.setHours(+h);
         d.setMinutes(+m);
         onChange(d);
      }}
      className="bg-sixth h-[40px] border border-tableBorder text-textColor rounded-[4px] outline-none px-2"
    />
  </div>
);
import { useClickOutside } from '@mantine/hooks';
import { Button } from '@/components/ui/button';
import { isUSCitizen } from './isuscitizen.utils';
import { useT } from '@/components/sellerwix/postiz/ui/translation/get.transation.service.client';
import { newDayjs } from '@/components/sellerwix/postiz/layout/set.timezone';
import { CalendarIcon } from '@/components/sellerwix/postiz/ui/icons';
export const DatePicker: FC<{
  date: dayjs.Dayjs;
  onChange: (day: dayjs.Dayjs) => void;
}> = (props) => {
  const { date, onChange } = props;
  const [open, setOpen] = useState(false);
  const t = useT();

  const changeShow = useCallback(() => {
    setOpen((prev) => !prev);
  }, []);
  const ref = useClickOutside<HTMLDivElement>(() => {
    setOpen(false);
  });
  const changeDate = useCallback(
    (type: 'date' | 'time') => (day: Date) => {
      onChange(
        newDayjs(
          type === 'time'
            ? date.format('YYYY-MM-DD') + ' ' + newDayjs(day).format('HH:mm:ss')
            : newDayjs(day).format('YYYY-MM-DD') + ' ' + date.format('HH:mm:ss')
        )
      );
    },
    [date]
  );
  return (
    <div
      className="px-[16px] border border-newTextColor/10 rounded-[8px] justify-center flex gap-[8px] items-center relative h-[44px] text-[15px] font-[600] ml-[7px] select-none flex-1"
      onClick={changeShow}
      ref={ref}
    >
      <div className="cursor-pointer">
        <CalendarIcon />
      </div>
      <div className="cursor-pointer">
        {date.format(isUSCitizen() ? 'MM/DD/YYYY hh:mm A' : 'DD/MM/YYYY HH:mm')}
      </div>
      {open && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="animate-fadeIn absolute bottom-[100%] mb-[16px] start-[50%] -translate-x-[50%] bg-sixth border border-tableBorder text-textColor rounded-[16px] z-[300] p-[16px] flex flex-col"
        >
          <Calendar
            onChange={changeDate('date')}
            value={date.toDate()}
          />
          <TimeInput
            onChange={changeDate('time')}
            label="Pick time"
            defaultValue={date.toDate()}
          />
          <Button className="mt-[12px]" onClick={changeShow}>
            {t('close', 'Close')}
          </Button>
        </div>
      )}
    </div>
  );
};
