'use client';

import { FC } from 'react';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

dayjs.extend(utc);
dayjs.extend(timezone);

export const UtcToLocalDateRender: FC<{ date: string | number | Date; format?: string }> = ({ date, format = 'LLL' }) => {
  return <>{dayjs.utc(date).local().format(format)}</>;
};
