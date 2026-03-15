import {
  FolderCog,
  FolderTree,
  ListChevronsDownUp,
  ListChevronsUpDown,
  Plus,
  SearchIcon,
} from "lucide-react";
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
  Button,
  Tabs,
  TabsList,
  TabsTrigger,
  CustomTooltip,
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
} from "../../shared/components/ui";
import { type NodeModel, type TreeMethods } from "@minoru/react-dnd-treeview";
import sampleData from "../../shared/sample-default.json";
import React, { useMemo, useRef, useState } from "react";
import { Default } from "./Default";
import { ReadAuth } from "./ReadAuth";
import { History } from "./History";
import { Directory } from "../../shared/refact-components/directory/Directory";
import { AddCategory } from "./AddCategory";
import { useNavigate, useNavigationType, useParams } from "react-router-dom";
import { FlexBox } from "../../shared/refact-components/FlexBox";

export const CategoryMng = () => {
  const { id, tab } = useParams();
  const navigate = useNavigate();
  const navigationType = useNavigationType();

  const [treeData, setTreeData] = React.useState<NodeModel[]>(sampleData);
  const [treeOpen, setTreeOpen] = useState(false);
  const [keyword, setKeyword] = useState("");
  const [addOpen, setAddOpen] = useState(false);

  console.log(id, tab, navigationType);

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

  const onTabHandler = (e: any) => {
    if (e === tab) return;
    navigate(`/category/${id}/${e.target.id}`);
  };

  const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setKeyword(value);
  };

  return (
    <>
      <ResizablePanelGroup
        orientation="horizontal"
        className="w-full h-full  border-r [&>div:first-child]:min-w-[280px]!"
      >
        <ResizablePanel defaultSize="280px" maxSize="500px">
          <div className="flex items-center border-b">
            <h2 className="font-semibold p-3.5 px-5 flex gap-1.5 items-center text-sm">
              {/* <FolderTree className="size-5 text-text-color-100" /> */}
               카테고리 관리
            </h2>
          </div>

          <div className="p-1">
            <FlexBox
              orientation="horizontal"
              className=" items-center bg-background-surface-100 p-2"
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
              <div className="flex gap-1  ml-auto">
                <CustomTooltip message="카테고리 추가">
                  <Button
                    variant="outline"
                    size="xs"
                    className="group ml-auto text-xs w-7 border-dashed border-brand-100/50 bg-brand-100/10"
                    onClick={() => setAddOpen(true)}
                  >
                    <Plus className="size-3.5 text-brand-100 transition-transform group-hover:rotate-180" />
                  </Button>
                </CustomTooltip>
                <CustomTooltip message="전체열기/닫기">
                  <Button variant="outline" size="xs" onClick={handleOpen} className="w-7">
                    {treeOpen ? (
                      <ListChevronsDownUp className="size-3.5 text-text-color-100" />
                    ) : (
                      <ListChevronsUpDown className="size-3.5 text-text-color-100" />
                    )}
                  </Button>
                </CustomTooltip>
              </div>
            </FlexBox>

            <Directory treeData={filteredMenus} setTreeData={setTreeData} treeRef={treeRef} />
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel className="bg-background-surface-200/20">
          <div className="@container flex justify-center p-10">
            <div className="@container flex flex-col w-full max-w-[1600px] space-y-6 @lg:px-10">
              <div data-slot="block-header" className=" flex flex-col gap-3">
                
                <h2 className="flex gap-3 items-center font-semibold tracking-tighter text-2xl">
                  <FolderCog className="size-7 text-brand-300" />
                  월간 결산 보고
                </h2>
                <p className="text-sm text-desc">
                  매월 재무팀에서 작성하는 월간 결산 보고서 관련 문서를 관리하는 카테고리입니다.
                </p>
              </div>

              <Tabs value={tab} className="border-b">
                <TabsList variant="line" className="[&>button]:cursor-pointer">
                  <TabsTrigger value="default" id="default" onClick={onTabHandler}>
                    기본정보
                  </TabsTrigger>
                  <TabsTrigger value="readAuth" id="readAuth" onClick={onTabHandler}>
                    조회권한
                  </TabsTrigger>
                  <TabsTrigger value="history" id="history" onClick={onTabHandler}>
                    변경이력
                  </TabsTrigger>
                </TabsList>
              </Tabs>

              {tab === "default" && <Default />}
              {tab === "readAuth" && <ReadAuth />}
              {tab === "history" && <History />}
            </div>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
      {/* 카테고리 추가팝업 */}
      <AddCategory treeData={treeData} open={addOpen} onOpenChange={setAddOpen} />
    </>
  );
};
