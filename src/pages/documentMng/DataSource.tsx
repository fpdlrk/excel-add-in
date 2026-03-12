import React, { useEffect, useRef } from "react";
import {
  Badge,
  Button,
  Checkbox,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldTitle,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupTextarea,
  RadioGroup,
  RadioGroupItem,
} from "../../shared/components/ui";
import Editor from "@monaco-editor/react";
import * as monacoEditor from "monaco-editor";
import tomorrowTheme from "../../monaco-themes/Tomorrow-Night.json";

import { Check, Ellipsis, NotebookPen, PencilLine, SearchIcon, Trash2 } from "lucide-react";
import { FlexBox } from "../../shared/refact-components/FlexBox";
import { DataTable } from "../../shared/refact-components/DataTable";
import type { ColumnDef } from "@tanstack/react-table";

type Payment = {
  id: string;
  target: string;
  read: string;
  write: string;
  exp_date: string;
  priority: number;
  ect: string;
};

const datas: Payment[] = Array.from({ length: 20 }).map((_, index) => {
  return {
    id: "abcd" + index,
    target: "재무팀" + index,
    read: "Y",
    write: "Y",
    exp_date: "2024.01.01 ~ 2026.12.31",
    priority: 1,
    ect: "시스템 관리자",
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
    header: "대상 (사용자/역할)",
    cell: (info) => {
      const value = info.getValue<string>();
      return <div className="">{value}</div>;
    },
    meta: {
      align: "left",
    },
  },
  {
    accessorKey: "read",
    header: "읽기 (R)",
    cell: (info) => {
      const value = info.getValue<string>();
      return (
        <div className="flex justify-center">
          {value === "Y" && <Check className="size-4 text-brand-200" />}
        </div>
      );
    },
  },
  {
    accessorKey: "write",
    header: "저장 (W)",
    cell: (info) => {
      const value = info.getValue<string>();
      return (
        <div className="flex justify-center">
          {value === "Y" && <Check className="size-4 text-brand-200" />}
        </div>
      );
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
    accessorKey: "priority",
    header: "우선순위",
    cell: (info) => {
      const value = info.getValue<string>();
      return <div className="">{value}</div>;
    },
  },
  {
    accessorKey: "ect",
    header: "비고",
    cell: (info) => {
      const value = info.getValue<string>();
      return <Badge className="text-[11px] bg-brand-300">{value}</Badge>;
    },
  },
  {
    accessorKey: "action",
    header: () => null,
    cell: (info) => {
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="xs">
              <Ellipsis />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-20 min-w-auto">
            <DropdownMenuGroup className="[&>div]:text-xs [&>div]:text-text-color-100 [&>div]:font-medium">
              {/* <DropdownMenuLabel>My Account</DropdownMenuLabel> */}
              <DropdownMenuItem>
                <PencilLine className="size-3" />
                수정
              </DropdownMenuItem>
              <DropdownMenuItem>
                <NotebookPen className="size-3" />
                메모
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Trash2 className="size-3" />
                삭제
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

export const DataSource = () => {
  const editorRef = useRef<monacoEditor.editor.IStandaloneCodeEditor | null>(null);
  const tomorrow = tomorrowTheme as monacoEditor.editor.IStandaloneThemeData;
  const handleBeforeMount = (monaco: typeof monacoEditor) => {
    monaco.editor.defineTheme("tomorrow-night", tomorrow);
  };

  function handleEditorDidMount(editor: monacoEditor.editor.IStandaloneCodeEditor, monaco: any) {
    editorRef.current = editor;
  }

  function showValue() {
    alert(editorRef.current?.getValue());
  }

  return (
    <>
      {/*  연동 소스 유형 */}
      <div className="mt-8">
        <FlexBox orientation="horizontal" className="pb-5">
          <h2 className="font-semibold">연동 소스 유형</h2>
        </FlexBox>
        <div data-slot="block-body" className=" ">
          <div data-slot="body-inner" className="">
            <form>
              <div className="flex flex-col gap-6">
                <RadioGroup defaultValue="plus" className="w-full flex gap-4">
                  <FieldLabel htmlFor="plus-plan">
                    <Field orientation="horizontal">
                      <FieldContent>
                        <FieldTitle>데이터베이스 (Database)</FieldTitle>
                        <FieldDescription>
                          MSSQL, MariaDB, Oracle 등 RDBMS 쿼리 연동
                        </FieldDescription>
                      </FieldContent>
                      <RadioGroupItem value="plus" id="plus-plan" />
                    </Field>
                  </FieldLabel>
                  <FieldLabel htmlFor="pro-plan">
                    <Field orientation="horizontal">
                      <FieldContent>
                        <FieldTitle>SAP 연동 (RFC)</FieldTitle>
                        <FieldDescription>SAP .NET Connector를 이용한 RFC 호출</FieldDescription>
                      </FieldContent>
                      <RadioGroupItem value="pro" id="pro-plan" />
                    </Field>
                  </FieldLabel>
                </RadioGroup>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* 연결 및 실행 설정 */}
      <div className="mt-8">
        <FlexBox orientation="horizontal" className="pb-5">
          <h2 className="font-semibold">연결 및 실행 설정</h2>
        </FlexBox>
        <div data-slot="block-body" className=" border border-border-color-100 rounded-lg">
          <div data-slot="body-inner" className="p-6">
            <form>
              <div className="flex flex-col gap-6">
                <FlexBox orientation="horizontal" className="gap-4 items-start!">
                  <Field>
                    <FieldLabel htmlFor="inline-start-input">DB 유형</FieldLabel>
                    <InputGroup>
                      <InputGroupInput id="inline-start-input" placeholder="Search..." />
                      <InputGroupAddon align="inline-start">
                        <SearchIcon className="text-muted-foreground" />
                      </InputGroupAddon>
                    </InputGroup>
                    {/* <FieldDescription>
                            사용자에게 표시될 카테고리 이름입니다.
                          </FieldDescription> */}
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="inline-start-input">
                      연결 정보 (Connection Pool)
                    </FieldLabel>
                    <InputGroup>
                      <InputGroupInput id="inline-start-input" placeholder="Search..." />
                      <InputGroupAddon align="inline-start">
                        <SearchIcon className="text-muted-foreground" />
                      </InputGroupAddon>
                    </InputGroup>
                    {/* <FieldDescription>사용자에게 표시될 카테고리 이름입니다.</FieldDescription> */}
                  </Field>
                </FlexBox>
                <FlexBox orientation="horizontal" className="gap-4 items-start!">
                  <Field>
                    <FieldLabel htmlFor="inline-start-input">실행 방식</FieldLabel>
                    <InputGroup>
                      <InputGroupInput id="inline-start-input" placeholder="Search..." />
                      <InputGroupAddon align="inline-start">
                        <SearchIcon className="text-muted-foreground" />
                      </InputGroupAddon>
                    </InputGroup>
                    {/* <FieldDescription>
                            사용자에게 표시될 카테고리 이름입니다.
                          </FieldDescription> */}
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="inline-start-input">프로시저 명 / 객체 명</FieldLabel>
                    <InputGroup>
                      <InputGroupInput id="inline-start-input" placeholder="Search..." />
                      <InputGroupAddon align="inline-start">
                        <SearchIcon className="text-muted-foreground" />
                      </InputGroupAddon>
                    </InputGroup>
                    {/* <FieldDescription>사용자에게 표시될 카테고리 이름입니다.</FieldDescription> */}
                  </Field>
                </FlexBox>

                <Field>
                  <FieldLabel htmlFor="inline-start-input">검색 조건 (Parameters)</FieldLabel>
                  <DataTable columns={columns} data={datas} />
                </Field>

                <Field>
                  <FieldLabel htmlFor="inline-start-input">SQL 미리보기 / 정의</FieldLabel>
                  {/* <div className="dsfsdfsdf [&>section]:resize-y! [&>section]:overflow-auto [&>section]:h-full p-2"> */}
                  <div className="스타일 주기 h-50 pb-3 resize-y overflow-auto">
                    <Editor
                      // theme="tomorrow-night"
                      theme="vs"
                      // height="400px"
                      defaultLanguage="sql"
                      defaultValue="SELECT * FROM users;"
                      beforeMount={handleBeforeMount}
                      onMount={handleEditorDidMount}
                      className="rounded-xs overflow-hidden [&>div]:py-5"
                      options={{
                        scrollBeyondLastLine: false,
                        automaticLayout: true,
                        minimap: { enabled: false },
                      }}

                      //                   const editorOptions = {
                      //   selectOnLineNumbers: true,
                      //   roundedSelection: false,
                      //   readOnly: false,
                      //   cursorStyle: 'line',
                      //   automaticLayout: true,
                      //   fontSize: 14,
                      //   theme: 'vs-dark', // 테마: 'light', 'vs-dark', 'hc-black'
                      //   minimap: { enabled: false }, // 미니맵 비활성화
                      // };
                    />
                  </div>
                </Field>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* 검색 조건 (Parameters) */}
      {/* <div className="mt-8">
        <FlexBox className="pb-5">
          <h2 className="font-semibold">검색 조건 (Parameters)</h2>
        </FlexBox>

        <DataTable columns={columns} data={datas} />
      </div> */}

      {/* 파라미터 매핑 (Parameter Mapping) */}
      <div className="mt-8">
        <FlexBox className="items-start!">
          <FlexBox className="pb-5 gap-6 w-full">
            <FlexBox>
              <h2 className="font-semibold">파라미터 매핑 (Parameter Mapping)</h2>
              <p className="text-xs text-text-color-100">
                Excel 클라이언트에서 전송하는 페이징 요청 파라미터와 DB 쿼리/프로시저 파라미터를
                연결합니다.
              </p>
            </FlexBox>

            <RadioGroup orientation="horizontal" defaultValue="plus" className="flex gap-2 w-full">
              <FieldLabel htmlFor="plus-plan">
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldTitle>사용 안함 (None)</FieldTitle>
                    <FieldDescription>
                      전체 데이터를 한 번에 조회합니다. 데이터 양이 적을 때 적합합니다.
                    </FieldDescription>
                  </FieldContent>
                  <RadioGroupItem value="plus" id="plus-plan" />
                </Field>
              </FieldLabel>
              <FieldLabel htmlFor="pro-plan">
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldTitle>서버 사이드 페이징 (권장)</FieldTitle>
                    <FieldDescription>
                      DB 쿼리 레벨에서 필요한 페이지만 조회합 니다. 대용량 데이터에 필수적입니다.
                    </FieldDescription>
                  </FieldContent>
                  <RadioGroupItem value="pro" id="pro-plan" />
                </Field>
              </FieldLabel>
              <FieldLabel htmlFor="pro-plan">
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldTitle>클라이언트 사이드 (캐시)</FieldTitle>
                    <FieldDescription>
                      전체 데이터를 가져와 클라이언트 메모리 에서 페이징합니다. 빠른 이동이 가능합니
                      다.
                    </FieldDescription>
                  </FieldContent>
                  <RadioGroupItem value="pro" id="pro-plan" />
                </Field>
              </FieldLabel>
            </RadioGroup>
          </FlexBox>
          <DataTable columns={columns} data={datas} className="w-full" />
        </FlexBox>
      </div>
    </>
  );
};
