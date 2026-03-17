import { useRef, useState } from "react";
import { DataTable } from "../../shared/refact-components/DataTable";
import type { ColumnDef } from "@tanstack/react-table";
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  Checkbox,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Field,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../../shared/components/ui";
import {
  AlertTriangleIcon,
  Ellipsis,
  Plus,
  SearchIcon,
  Trash2,
  UserPlus,
  UserSearch,
} from "lucide-react";
import { FlexBox } from "../../shared/refact-components/FlexBox";
import { AddAuth } from "../../shared/widgets/add-auth/AddAuth";
import sampleData from "../../shared/sample-default.json";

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
      return value;
    },
    meta: {
      isLine: true,
      align: "left",
    },
  },
  {
    accessorKey: "auth",
    header: "권한 유형",
    cell: (info) => {
      const value = info.getValue<string>();
      return value;
    },
    meta: {
      align: "left",
    },
  },
  {
    accessorKey: "exp_date",
    header: "유효 기간",
    cell: (info) => {
      const value = info.getValue<string>();
      return value;
    },
  },
  {
    accessorKey: "status",
    header: "상태",
    cell: (info) => {
      const value = info.getValue<string>();
      return value;
    },
  },
  {
    accessorKey: "grantor",
    header: "부여자",
    cell: (info) => {
      const value = info.getValue<string>();
      return value;
    },
  },
  {
    accessorKey: "action",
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

type CategoryTypes = {
  item: any;
  setItem: React.Dispatch<React.SetStateAction<any>>;
};

export const ReadAuth = ({ item, setItem }: CategoryTypes) => {
  const [addOpen, setAddOpen] = useState(false);

  return (
    <>
      <FlexBox className=" mt-8">
        <Alert className=" border-brand-100/10 bg-brand-100/5 text-brand-100 mb-6">
          <AlertTriangleIcon />
          <AlertDescription className="text-xs text-brand-100">
            카테고리에 설정된 조회 권한은 하위 문서에도 기본적으로 적용되지만, 개별 문서에서 권한을
            재정의할 수 있습니다
          </AlertDescription>
        </Alert>

        <div className="flex items-center">
          <FlexBox orientation="horizontal">
            <Field>
              <InputGroup size="xs">
                <InputGroupInput id="inline-start-input" placeholder="Search..." />
                <InputGroupAddon align="inline-start">
                  <SearchIcon className="text-muted-foreground" />
                </InputGroupAddon>
              </InputGroup>
            </Field>
            <Button variant="outline" size="xs" className="w-7 border-dashed">
              <UserSearch className="size-3.5" />
            </Button>
          </FlexBox>
          <div className="ml-auto flex gap-2">
            <Button variant="outline" size="xs">
              <Trash2 /> 삭제
            </Button>
            <Button variant="brand-100" size="xs" onClick={() => setAddOpen(true)}>
              <Plus /> 사용자/그룹 권한 추가
            </Button>
          </div>
        </div>
        <DataTable columns={columns} data={datas} />
      </FlexBox>
      {/* 사용자/그룹 권한 추가 팝업 */}
      <AddAuth treeListData={sampleData} open={addOpen} onOpenChange={setAddOpen} />
    </>
  );
};
