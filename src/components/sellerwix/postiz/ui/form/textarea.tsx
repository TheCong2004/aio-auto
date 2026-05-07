'use client';

import React from 'react';
import { Textarea as ShadcnTextarea } from '@/components/ui/textarea';

interface TextareaProps extends React.ComponentProps<typeof ShadcnTextarea> {
  label?: string;
  disableForm?: boolean;
  hideErrors?: boolean;
  error?: string | any;
}

export const Textarea: React.FC<TextareaProps> = ({ label, error, className, ...props }) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && <label className="text-[14px] font-[500]">{label}</label>}
      <ShadcnTextarea className={className} {...props} />
      {error && <div className="text-red-400 text-[12px]">{error}</div>}
    </div>
  );
};
