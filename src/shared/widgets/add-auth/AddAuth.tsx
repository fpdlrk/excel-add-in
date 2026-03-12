import React, { useMemo, useRef, useState } from "react";
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  Checkbox,
  CustomTooltip,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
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
  Separator,
} from "../../components/ui";
import {
  AlertTriangleIcon,
  ListChevronsDownUp,
  ListChevronsUpDown,
  SearchIcon,
} from "lucide-react";
import { Directory } from "../../refact-components/directory/Directory";
import type { NodeModel, TreeMethods } from "@minoru/react-dnd-treeview";
import styles from "../../styles/style.module.css";
import { FlexBox } from "../../refact-components/FlexBox";
import { DatePicker } from "../../refact-components/date-picker/DatePicker";

type TreeProps = {
  treeListData: NodeModel[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export const AddAuth = ({ treeListData, open, onOpenChange }: TreeProps) => {
  const [treeOpen, setTreeOpen] = useState(false);
  const [keyword, setKeyword] = useState("");
  const [treeData, setTreeData] = useState<NodeModel[]>(treeListData);
  const treeRef = useRef<TreeMethods | null>(null);

  const filteredMenus = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    if (!q) return treeData;
    return treeData.filter((menu) => menu.text.toLowerCase().includes(q));
  }, [keyword, treeData]);

  const handleOpen = () => {
    if (treeOpen) {
      setTreeOpen(false);
      treeRef.current?.closeAll();
      return;
    }
    setTreeOpen(true);
    treeRef.current?.openAll();
  };

  const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setKeyword(value);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
      }}
    >
      <DialogContent className="overflow-hidden max-w-200!">
        <DialogHeader>
          <DialogTitle>사용자/그룹 권한 추가</DialogTitle>
          <DialogDescription className="text-xs">
            이름과 추가할 카테고리를 선택하고 추가를 해주세요
          </DialogDescription>
        </DialogHeader>
        <Separator className="border-t border-input bg-transparent" />
        <FlexBox className="flex-row h-150 gap-6">
          <div className={styles.wrapper}>
            <FlexBox
              orientation="horizontal"
              className="items-center bg-background-surface-100 py-2 gap-2"
            >
              <InputGroup size="xs">
                <InputGroupInput
                  id="inline-start-input"
                  placeholder="Search..."
                  onChange={(e) => onChangeHandler(e)}
                />
                <InputGroupAddon align="inline-start">
                  <SearchIcon className="text-muted-foreground" />
                </InputGroupAddon>
              </InputGroup>
              <FlexBox orientation="horizontal" className="gap-1  ml-auto">
                <CustomTooltip message="전체열기/닫기">
                  <Button variant="outline" size="xs" onClick={handleOpen} className="w-7">
                    {treeOpen ? (
                      <ListChevronsDownUp className="size-3.5 text-text-color-100" />
                    ) : (
                      <ListChevronsUpDown className="size-3.5 text-text-color-100" />
                    )}
                  </Button>
                </CustomTooltip>
              </FlexBox>
            </FlexBox>

            <Directory treeData={filteredMenus} setTreeData={setTreeData} treeRef={treeRef} />
          </div>
          <Separator orientation="vertical" className="border-l border-input bg-transparent" />
          <FlexBox className="flex-1 gap-8">
            <Alert className=" border-brand-100/10 bg-brand-100/5 text-brand-100">
              <AlertTriangleIcon />
              <AlertTitle>재무팀 (DEPT_FIN)</AlertTitle>
              <AlertDescription className="text-xs">부서 전체 인원 12명 포함</AlertDescription>
            </Alert>

            <FlexBox className="gap-2">
              <h2 className="text-xs font-medium">권한 유형 선택</h2>
              <FieldGroup className="gap-3">
                <FieldLabel className="border-dashed">
                  <Field orientation="horizontal">
                    <Checkbox id="toggle-checkbox-2" name="toggle-checkbox-2" />
                    <FieldContent>
                      <FieldTitle className="text-xs">읽기 (Read)</FieldTitle>
                      <FieldDescription className="text-xs">
                        문서를 조회하고 엑셀로 다운로드할 수 있 습니다. 데이터 수정은 불가능합니다
                      </FieldDescription>
                    </FieldContent>
                  </Field>
                </FieldLabel>

                <FieldLabel className="border-dashed">
                  <Field orientation="horizontal">
                    <Checkbox id="toggle-checkbox-2" name="toggle-checkbox-2" />
                    <FieldContent>
                      <FieldTitle className="text-xs">저장 (Write)</FieldTitle>
                      <FieldDescription className="text-xs">
                        데이터를 수정하고 서버에 저장할 수 있습 니다. 읽기 권한을 자동으로
                        포함합니다
                      </FieldDescription>
                    </FieldContent>
                  </Field>
                </FieldLabel>
              </FieldGroup>
            </FlexBox>

            <FlexBox className="gap-2">
              <h2 className="text-xs font-medium">유효 기간 설정</h2>
              <FieldGroup className="gap-3">
                <Field orientation="horizontal">
                  <Checkbox id="terms-checkbox-basic" name="terms-checkbox-basic" />
                  <FieldLabel htmlFor="terms-checkbox-basic">무제한 (기간 제한 없음)</FieldLabel>
                </Field>

                <FlexBox orientation="horizontal">
                  <DatePicker />
                  <DatePicker />
                </FlexBox>
              </FieldGroup>
            </FlexBox>

            <Field>
              <FieldLabel htmlFor="block-end-textarea">메모 (선택사항)</FieldLabel>
              <InputGroup>
                <InputGroupTextarea id="block-end-textarea" placeholder="Write a comment..." />
              </InputGroup>
            </Field>
          </FlexBox>
        </FlexBox>

        <DialogFooter className=" bg-background-surface-200 -mx-6 -mb-6 p-4">
          <DialogClose asChild>
            <Button variant="outline" type="button" size="xs">
              닫기
            </Button>
          </DialogClose>
          <Button variant="brand-100" size="xs">
            적용 및 저장
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
