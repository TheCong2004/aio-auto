'use client';

import React from 'react';
import {
  Select as ShadcnSelect,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface SelectProps {
  name?: string;
  label?: string;
  disableForm?: boolean;
  hideErrors?: boolean;
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  children?: React.ReactNode;
  className?: string;
  placeholder?: string;
  translationKey?: string;
}

export const Select: React.FC<SelectProps> = ({
  value,
  onChange,
  children,
  className,
  placeholder,
  label,
}) => {
  const options = React.Children.toArray(children)
    .filter((child) => React.isValidElement(child) && child.type === 'option')
    .map((child: any) => ({
      value: child.props.value,
      label: child.props.children,
    }));

  const handleValueChange = (newValue: string) => {
    if (onChange) {
      // Mocking a ChangeEvent to maintain compatibility
      const mockEvent = {
        target: {
          value: newValue,
          name: '',
        },
      } as unknown as React.ChangeEvent<HTMLSelectElement>;
      onChange(mockEvent);
    }
  };

  return (
    <div className="flex flex-col gap-1 w-full">
      {label && <label className="text-[14px] font-[500]">{label}</label>}
      <ShadcnSelect value={value} onValueChange={handleValueChange}>
        <SelectTrigger className={className || 'w-full h-10'}>
          <SelectValue placeholder={placeholder || 'Select option'} />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </ShadcnSelect>
    </div>
  );
};
