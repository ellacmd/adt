"use client";

import { format, isValid, parseISO } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";

export function DatePicker({ value, onChange, placeholder = "Select a date" }: { value?: string; onChange: (value: string) => void; placeholder?: string }) {
  const parsed = value ? parseISO(value) : undefined;
  const selected = parsed && isValid(parsed) ? parsed : undefined;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button type="button" className={`ui-date-trigger ${selected ? "has-value" : ""}`}>
          <CalendarIcon size={17} />
          <span>{selected ? format(selected, "MMM d, yyyy") : placeholder}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent className="ui-calendar-popover">
        <DayPicker mode="single" selected={selected} defaultMonth={selected ?? new Date(1990, 0)} onSelect={(date) => date ? onChange(format(date, "yyyy-MM-dd")) : undefined} startMonth={new Date(1920, 0)} endMonth={new Date()} />
      </PopoverContent>
    </Popover>
  );
}
