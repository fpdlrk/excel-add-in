import React from "react";
import { DataTable } from "../../shared/refact-components/DataTable";
import type { ColumnDef } from "@tanstack/react-table";
import {
  Button,
  Calendar,
  Checkbox,
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../../shared/components/ui";
import { CalendarIcon, ChevronDownIcon, Download, Ellipsis } from "lucide-react";
import { FlexBox } from "../../shared/refact-components/FlexBox";
import type { ItemTypes } from "../../shared/constant/common";
import { DatePicker } from "../../shared/refact-components/date-picker/DatePicker";

type Payment = {
  id: string;
  target: string;
  auth: string;
  exp_date: string;
  status: "valid" | "expired";
  grantor: string;
};

const datas: Payment[] = Array.from({ length: 20 }).map((_, index) => {
  return {
    id: "728ed52f" + index,
    target: "재무팀",
    auth: "읽기",
    exp_date: "2024.01.01 ~ 2026.12.31",
    status: "expired",
    grantor: "시스템 관리자",
  };
});

const columns: ColumnDef<Payment>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "target",
    header: "대상 (사용자/그룹)",
    cell: (info) => {
      const value = info.getValue<string>();
      return <div className="">{value}</div>;
    },
  },
  {
    accessorKey: "auth",
    header: "권한 유형",
    cell: (info) => {
      const value = info.getValue<string>();
      return <div className="">{value}</div>;
    },
  },
  {
    accessorKey: "exp_date",
    header: "유효 기간",
    cell: (info) => {
      const value = info.getValue<string>();
      return <div className="">{value}</div>;
    },
  },
  {
    accessorKey: "status",
    header: "상태",
    cell: (info) => {
      const value = info.getValue<string>();
      return <div className="">{value}</div>;
    },
  },
  {
    accessorKey: "grantor",
    header: "부여자",
    cell: (info) => {
      const value = info.getValue<string>();
      return <div className="">{value}</div>;
    },
  },
  {
    accessorKey: "",
    header: "비고",
    cell: (info) => {
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="xs">
              <Ellipsis />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Billing</DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Team</DropdownMenuItem>
              <DropdownMenuItem>Subscription</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

function formatDate(date: Date | undefined) {
  if (!date) {
    return "";
  }
  return date.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}
function isValidDate(date: Date | undefined) {
  if (!date) {
    return false;
  }
  return !isNaN(date.getTime());
}

export const changeor: ItemTypes[] = [
  {
    code: "01",
    value: "01",
    label: "전체 변경자",
  },
  {
    code: "02",
    value: "02",
    label: "일부 변경자",
  },
  {
    code: "03",
    value: "03",
    label: "권한 변경자",
  },
];

type CategoryTypes = {
  item: any;
  setItem: React.Dispatch<React.SetStateAction<any>>;
};

export const History = ({ item, setItem }: CategoryTypes) => {
  const [open, setOpen] = React.useState(false);
  const [date, setDate] = React.useState<Date | undefined>(new Date("2025-06-01"));
  const [month, setMonth] = React.useState<Date | undefined>(date);
  const [value, setValue] = React.useState(formatDate(date));

  console.log("open", open);

  return (
    <FlexBox className="mt-8">
      <div className="flex items-center">
        <FlexBox orientation="horizontal">
          <DatePicker />
          <DatePicker />
        </FlexBox>
        <div className="ml-auto flex gap-2">
          <Combobox items={changeor} defaultValue="01">
            <ComboboxTrigger
              render={
                <Button
                  variant="outline"
                  size="xs"
                  className="w-30 justify-between font-normal pr-2"
                >
                  <ComboboxValue />
                  <ChevronDownIcon
                    data-slot="combobox-trigger-icon"
                    className="pointer-events-none size-4 text-muted-foreground"
                  />
                </Button>
              }
            />
            <ComboboxContent className="**:text-xs!">
              {/* <ComboboxInput showTrigger={false} placeholder="Search" /> */}
              <ComboboxEmpty>No items found.</ComboboxEmpty>
              <ComboboxList>
                {(item) => (
                  <ComboboxItem key={item.code} value={item}>
                    {item.label}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>

          <Combobox items={changeor} defaultValue="01">
            <ComboboxTrigger
              render={
                <Button
                  variant="outline"
                  size="xs"
                  className="w-30 justify-between font-normal pr-2"
                >
                  <ComboboxValue />
                  <ChevronDownIcon
                    data-slot="combobox-trigger-icon"
                    className="pointer-events-none size-4 text-muted-foreground"
                  />
                </Button>
              }
            />
            <ComboboxContent className="**:text-xs!">
              {/* <ComboboxInput showTrigger={false} placeholder="Search" /> */}
              <ComboboxEmpty>No items found.</ComboboxEmpty>
              <ComboboxList>
                {(item) => (
                  <ComboboxItem key={item.code} value={item}>
                    {item.label}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>

          <Button variant="brand-100" size="xs">
            <Download /> 엑셀 다운로드
          </Button>
        </div>
      </div>
      <DataTable columns={columns} data={datas} />
    </FlexBox>
  );
};
