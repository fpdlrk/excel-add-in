import React, { useState } from "react";
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Field,
  FieldGroup,
  FieldLabel,
  InputGroup,
  InputGroupInput,
  Separator,
} from "../../shared/components/ui";
import { ChevronDownIcon } from "lucide-react";
import type { NodeModel } from "@minoru/react-dnd-treeview";
import { createPost } from "../../api/category";

type TreeProps = {
  treeData: NodeModel[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export const AddCategory = ({ treeData, open, onOpenChange }: TreeProps) => {
  const dropableData = treeData.filter((node) => node.droppable === true);
  const [sel, setSel] = useState(0);
  const [item, setItem] = useState({
    id: crypto.randomUUID(),
    parent: 0,
    droppable: true,
    text: "",
    data: {
      code: "AS001",
      isActive: "N",
      desc: "설명",
      fileNm: "월간 결산 보고",
    },
  });

  const selectHandler = (e: Event, index: number) => {
    setSel(index);
    console.log(e);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement> | SubmitEvent) => {
    console.log(e);
    createPost(item);
    e.preventDefault();
  };

  const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setItem((prev) => ({ ...prev, text: e.target.value }));
  };

  console.log(treeData);

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
      }}
    >
      <DialogContent className="overflow-hidden z-50">
        <DialogHeader>
          <DialogTitle>카테고리 추가</DialogTitle>
          <DialogDescription className="text-xs">
            이름과 추가할 카테고리를 선택하고 추가를 해주세요
          </DialogDescription>
        </DialogHeader>
        <Separator className="border-t border-input bg-transparent" />
        <form onSubmit={handleSubmit}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="inline-start-input">카테고리 명칭</FieldLabel>
              <InputGroup size="xs">
                <InputGroupInput
                  name="text"
                  value={item.text}
                  placeholder="카테고리 명칭"
                  onChange={onChangeHandler}
                />
              </InputGroup>
            </Field>

            <Field>
              <FieldLabel htmlFor="inline-start-input">카테고리 선택</FieldLabel>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="xs"
                    className="w-30 justify-between font-normal pr-2"
                  >
                    {dropableData[sel].text}
                    <ChevronDownIcon
                      data-slot="combobox-trigger-icon"
                      className="pointer-events-none size-4 text-muted-foreground"
                    />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-100" align="start">
                  {dropableData.map((item, index) => (
                    <DropdownMenuItem key={item.id} onSelect={(e) => selectHandler(e, index)}>
                      {item.text}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </Field>
          </FieldGroup>

          <DialogFooter className=" bg-background-surface-200 -mx-6 -mb-6 p-4">
            <DialogClose asChild>
              <Button variant="outline" type="button" size="xs">
                닫기
              </Button>
            </DialogClose>
            <Button type="submit" variant="brand-100" size="xs">
              추가
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
