'use client';

import React from 'react';
import { Checkbox as ShadcnCheckbox } from '@/components/ui/checkbox';

interface CheckboxProps extends React.ComponentProps<typeof ShadcnCheckbox> {
  label?: string;
  disableForm?: boolean;
}

export const Checkbox: React.FC<CheckboxProps> = ({ label, className, ...props }) => {
  return (
    <div className="flex items-center gap-2">
      <ShadcnCheckbox className={className} {...props} />
      {label && <label className="text-[14px] font-[500] cursor-pointer select-none">{label}</label>}
    </div>
  );
};
