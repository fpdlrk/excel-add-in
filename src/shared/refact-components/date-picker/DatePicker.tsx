import React from "react";
import {
  Calendar,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../../components/ui";
import { CalendarIcon } from "lucide-react";

import { format } from "date-fns";
import { ko } from "date-fns/locale";

function formatDate(date: Date | undefined) {
  if (!date) return "";
  return format(date, "yyyy년 MM월 dd일");
}

export const DatePicker = () => {
  const [open, setOpen] = React.useState(false);
  const [date, setDate] = React.useState<Date | undefined>(new Date("2025-06-01"));
  const [month, setMonth] = React.useState<Date | undefined>(date);
  const [value, setValue] = React.useState(date);

  return (
    <InputGroup size="xs" className="w-auto">
      <InputGroupInput
        id="date-required"
        value={formatDate(value)}
        placeholder="June 01, 2025"
        onChange={(e) => {
          const date = new Date(e.target.value);
          // const date = format(new Date(e.target.value), "yyyy년 MM월 dd일 EEEE", {
          //   locale: ko,
          // });
          console.log(date);
          setValue(date);
          setDate(date);
          setMonth(date);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setOpen(true);
          }
        }}
      />
      <InputGroupAddon align="inline-end">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <InputGroupButton
              id="date-picker"
              variant="ghost"
              size="icon-xs"
              aria-label="Select date"
            >
              <CalendarIcon />
              <span className="sr-only">Select date</span>
            </InputGroupButton>
          </PopoverTrigger>
          <PopoverContent
            className="w-auto overflow-hidden p-0"
            align="end"
            alignOffset={-8}
            sideOffset={10}
          >
            <Calendar
              mode="single"
              locale={ko}
              selected={date}
              month={month}
              onMonthChange={setMonth}
              onSelect={(date) => {
                setDate(date);
                setValue(date);
                setOpen(false);
              }}
            />
          </PopoverContent>
        </Popover>
      </InputGroupAddon>
    </InputGroup>
  );
};
