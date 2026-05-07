'use client';

import React from 'react';
import { Input as ShadcnInput } from '@/components/ui/input';

interface InputProps extends React.ComponentProps<typeof ShadcnInput> {
  label?: string;
  disableForm?: boolean;
  hideErrors?: boolean;
  removeError?: boolean;
  translationKey?: string;
}

export const Input: React.FC<InputProps> = ({ label, className, ...props }) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && <label className="text-[14px] font-[500]">{label}</label>}
      <ShadcnInput className={className} {...props} />
    </div>
  );
};
