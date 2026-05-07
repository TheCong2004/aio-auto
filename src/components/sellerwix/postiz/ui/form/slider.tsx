'use client';

import React from 'react';

interface SliderProps {
  label?: string;
  value?: number | number[];
  onChange?: (value: number[]) => void;
  min?: number;
  max?: number;
  step?: number;
}

export const Slider: React.FC<SliderProps> = ({ label, value, onChange, min, max, step }) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      {label && <label className="text-[14px] font-[500]">{label}</label>}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={Array.isArray(value) ? value[0] : value}
        onChange={(e) => onChange?.([parseInt(e.target.value)])}
        className="w-full"
      />
    </div>
  );
};
