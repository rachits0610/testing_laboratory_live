"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type SelectOption = {
  label: string;
  value: string;
};

type CustomSelectProps = {
  id: string;
  label: string;
  name: string;
  options: SelectOption[];
  defaultValue: string;
  error?: boolean;
};

export function CustomSelect({ id, label, name, options, defaultValue, error = false }: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState(defaultValue);
  const selectRef = useRef<HTMLDivElement>(null);
  const selectedOption = options.find((option) => option.value === selectedValue) ?? options[0];

  useEffect(() => {
    if (!isOpen) return;

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) setIsOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  return (
    <div className="relative mt-2" ref={selectRef}>
      <input aria-invalid={error} name={name} type="hidden" value={selectedValue} />
      <button
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label={label}
        id={id}
        className={`flex h-10 w-full cursor-pointer items-center justify-between rounded-[7px] border bg-white px-3.5 text-left text-[14px] font-medium text-[#1d2940] outline-none transition-all ${
          error ? "border-red-500" : isOpen ? "border-[#16385f] ring-2 ring-[#D3E4FC]" : "border-[#c9dcef] hover:border-[#16385f]"
        }`}
        onClick={() => setIsOpen((open) => !open)}
        type="button"
      >
        <span>{selectedOption.label}</span>
        <ChevronDown aria-hidden="true" className={`h-4 w-4 text-[#16385f] transition-transform ${isOpen ? "rotate-180" : ""}`} strokeWidth={2} />
      </button>

      {isOpen ? (
        <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-20 overflow-hidden rounded-[8px] border border-[#c9dcef] bg-white p-1.5 shadow-[0_14px_30px_rgba(22,56,95,0.16)]" role="listbox" aria-label={label}>
          {options.map((option) => {
            const isSelected = option.value === selectedValue;
            return (
              <button
                aria-selected={isSelected}
                className={`flex w-full cursor-pointer items-center justify-between rounded-[6px] px-3 py-2.5 text-left text-[14px] transition-colors ${
                  isSelected ? "bg-[#D3E4FC] font-bold text-[#16385f]" : "text-[#40526a] hover:bg-[#F3F8FC] hover:text-[#16385f]"
                }`}
                key={option.value}
                onClick={() => {
                  setSelectedValue(option.value);
                  setIsOpen(false);
                }}
                role="option"
                type="button"
              >
                {option.label}
                {isSelected ? <Check aria-hidden="true" className="h-4 w-4" strokeWidth={2.2} /> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
