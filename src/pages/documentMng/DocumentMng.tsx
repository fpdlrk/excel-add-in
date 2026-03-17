import {
  AlertTriangleIcon,
  Clock,
  ListChevronsDownUp,
  ListChevronsUpDown,
  MessageCircleMore,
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
  Badge,
  Alert,
  AlertDescription,
  Progress,
  Field,
  FieldLabel,
  InputGroupTextarea,
} from "../../shared/components/ui";
import { type NodeModel, type TreeMethods } from "@minoru/react-dnd-treeview";
import sampleData from "../../shared/sample-default.json";
import React, { useMemo, useRef, useState } from "react";
import { Default } from "./Default";
import { ReadAuth } from "./ReadAuth";
import { History } from "./History";
import { Directory } from "../../shared/refact-components/directory/Directory";
import { AddDocument } from "./AddDocument";
import { useNavigate, useParams } from "react-router-dom";
import { FlexBox } from "../../shared/refact-components/FlexBox";
import { DataSource } from "./DataSource";

export const DocumentMng = () => {
  const { id, tab } = useParams();
  const navigate = useNavigate();

  const [treeData, setTreeData] = React.useState<NodeModel[]>(sampleData);
  const [treeOpen, setTreeOpen] = useState(false);
  const [keyword, setKeyword] = useState("");
  const [addOpen, setAddOpen] = useState(false);
  const [authTab, setAuthTab] = useState("timeline");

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
    navigate(`/document/${id}/${e.target.id}`);
  };

  const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setKeyword(value);
  };

  const authTabHandler = (e: any) => {
    setAuthTab(e.target.id);
  };

  return (
    <>
      <ResizablePanelGroup
        orientation="horizontal"
        className="w-full h-full  border-r [&>div:first-child]:min-w-[280px]!"
      >
        <ResizablePanel defaultSize="280px" maxSize="500px">
          <div className="flex  items-center border-b ">
            <h2 className="font-semibold p-3.5 px-5 flex gap-1.5 items-center text-sm">
              문서 관리
            </h2>
          </div>

          <div className="">
            <FlexBox
              orientation="horizontal"
              className="items-center bg-background-surface-100 p-2 gap-2"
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
                <CustomTooltip message="신규문서 추가">
                  <Button
                    variant="outline"
                    size="xs"
                    className="group ml-auto text-xs w-7  border-dashed border-brand-100/50 bg-brand-100/10"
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

            {filteredMenus.map((item) => {
              return (
                <Button
                  variant="ghost"
                  className="flex w-full border-t p-3 gap-1 justify-start flex-col items-start h-auto rounded-none"
                >
                  <h2 className="text-xs font-medium tracking-tight">{item.fileNm}</h2>
                  <p className="text-xs text-text-color-100/60">{item.text}</p>
                </Button>
              );
            })}

            {/* <Directory treeData={filteredMenus} setTreeData={setTreeData} treeRef={treeRef} /> */}
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel className="bg-background-surface-200/20">
          <div className="@container flex p-10">
            <div className="@container flex flex-col w-full  space-y-6 @lg:px-10">
              <div data-slot="block-header" className=" flex flex-col gap-2">
                <h2 className="font-semibold tracking-tighter text-2xl">월간 결산 보고</h2>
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
                    권한 설정
                  </TabsTrigger>
                  <TabsTrigger value="datasource" id="datasource" onClick={onTabHandler}>
                    데이터 소스 설정
                  </TabsTrigger>
                  <TabsTrigger value="history" id="history" onClick={onTabHandler}>
                    변경 이력
                  </TabsTrigger>
                </TabsList>
              </Tabs>

              {tab === "default" && <Default />}
              {tab === "readAuth" && <ReadAuth />}
              {tab === "datasource" && <DataSource />}
              {tab === "history" && <History />}
            </div>
          </div>
        </ResizablePanel>

        {tab === "default" && (
          <ResizablePanel defaultSize="400px" className="border-l flex" disabled>
            {/* <div className="@container flex justify-center p-10"> */}
            <FlexBox className="@container w-full space-y-6  p-8 flex-1">
              <FlexBox className="flex-1 gap-7">
                <FlexBox className="@container">
                  <div data-slot="block-header" className=" flex flex-col gap-2">
                    <h2 className="font-semibold tracking-tighter text-lg">문서 상태</h2>
                  </div>
                  <FlexBox>
                    <FlexBox orientation="horizontal" className="justify-between">
                      <h2 className="label-text">현재 상태</h2>
                      <Badge className="text-[11px] bg-brand-300">게시됨 (Published)</Badge>
                    </FlexBox>

                    <FlexBox orientation="horizontal" className="justify-between">
                      <h2 className="label-text">버전</h2>
                      <p className="label-text text-foreground font-medium">3v1.2</p>
                    </FlexBox>

                    <FlexBox orientation="horizontal" className="justify-between">
                      <h2 className="label-text">최종 수정</h2>
                      <p className="label-text text-foreground font-medium">32026-02-25</p>
                    </FlexBox>

                    <FlexBox orientation="horizontal" className="justify-between">
                      <h2 className="label-text">수정자</h2>
                      <p className="label-text text-foreground font-medium">3홍길동</p>
                    </FlexBox>
                  </FlexBox>
                </FlexBox>

                <FlexBox className="@container">
                  <div data-slot="block-header" className=" flex flex-col gap-2">
                    <h2 className="font-semibold tracking-tighter text-lg">권한 요약</h2>
                  </div>

                  <Alert className=" border-brand-100/10 bg-brand-100/5 text-brand-100 mb-6">
                    <AlertTriangleIcon />
                    <AlertDescription className="text-xs text-brand-100">
                      카테고리 권한보다 문서별 권한 설정이 우 선 적용됩니다.
                    </AlertDescription>
                  </Alert>

                  <FlexBox className="gap-6">
                    <FlexBox className="justify-between">
                      <FlexBox orientation="horizontal" className="justify-between">
                        <h2 className="label-text">읽기 권한</h2>
                        <p className="label-text text-foreground font-medium">3개 그룹, 5명</p>
                      </FlexBox>
                      <Progress value={66} className="progress-sm [&>div]:bg-brand-300!" />
                    </FlexBox>

                    <FlexBox className="justify-between">
                      <FlexBox orientation="horizontal" className="justify-between">
                        <h2 className="label-text">저장 권한</h2>
                        <p className="label-text text-foreground font-medium">3개 그룹, 5명</p>
                      </FlexBox>
                      <Progress value={66} className="progress-sm [&>div]:bg-brand-200!" />
                    </FlexBox>
                  </FlexBox>
                </FlexBox>
              </FlexBox>
              <FlexBox className="@container ">
                <Button variant="brand-100">저장 및 게시</Button>

                <Button variant="outline">임시 저장</Button>

                <Button variant="outline">문서 삭제</Button>
              </FlexBox>
            </FlexBox>
            {/* </div> */}
          </ResizablePanel>
        )}

        {tab === "readAuth" && (
          <ResizablePanel defaultSize="400px" className="border-l flex" disabled>
            <FlexBox className="w-full gap-0">
              <Tabs defaultValue={authTab} className="border-b">
                <TabsList variant="line" className="[&>button]:cursor-pointer w-full h-12!">
                  <TabsTrigger value="timeline" id="timeline" onClick={authTabHandler}>
                    <Clock className="size-3.5" /> 타임라인
                  </TabsTrigger>
                  <TabsTrigger value="memo" id="memo" onClick={authTabHandler}>
                    <MessageCircleMore className="size-3.5" /> 메모/코멘트
                  </TabsTrigger>
                </TabsList>
              </Tabs>
              {authTab === "timeline" && (
                <FlexBox className="@container w-full space-y-6 p-8 flex-1 bg-background-surface-200/30">
                  <FlexBox className="flex-1 gap-0">
                    <FlexBox className="time-line-item-box relative pl-8 pb-6">
                      <span className="rounded-full bg-background-surface-200 absolute left-0 top-0 p-1.5 z-2">
                        <Clock className="size-3" />
                      </span>
                      <span className="absolute left-3 top-0 h-full border-l"></span>
                      <FlexBox orientation="horizontal" className="text-xs">
                        <span className="text-text-color-100">방금 전</span>
                        <span className="font-semibold">홍길동 (Admin)</span>
                      </FlexBox>
                      <div className="border text-xs/4.5 overflow-hidden rounded-xs p-3 bg-brand-100/3">
                        <div className="">김인사' 사용자의 저장(W) 권한을 부여했습니다.</div>
                        <div className="bg-background-surface-200/30 text-brand-100 font-semibold">
                          사유: 인사 평가 시즌 업무 지원
                        </div>
                      </div>
                    </FlexBox>

                    <FlexBox className="time-line-item-box relative pl-8 pb-6">
                      <span className="rounded-full bg-background-surface-200 absolute left-0 top-0 p-1.5 z-2">
                        <Clock className="size-3" />
                      </span>
                      <span className="absolute left-3 top-0 h-full border-l"></span>
                      <FlexBox orientation="horizontal" className="text-xs">
                        <span className="text-text-color-100">2026-02-25 14:30</span>
                        <span className="font-semibold">홍길동 (Admin)</span>
                      </FlexBox>
                      <div className="border text-xs/4.5 overflow-hidden rounded-xs p-3 bg-brand-100/3">
                        <div className="">김인사' 사용자의 저장(W) 권한을 부여했습니다.</div>
                      </div>
                    </FlexBox>
                  </FlexBox>
                </FlexBox>
              )}

              {authTab === "memo" && (
                <FlexBox className="@container w-full  flex-1 bg-background-surface-200/30 gap-0">
                  <FlexBox className="flex-1 p-8 gap-4">
                    <FlexBox>
                      <span className="rounded-full bg-background-surface-200 absolute left-0 top-0 p-1.5 z-2">
                        <Clock className="size-3" />
                      </span>
                      <span className="absolute left-3 top-0 h-full border-l"></span>
                      <FlexBox orientation="horizontal" className="text-xs">
                        <span className="text-text-color-100">2026-02-25 14:30</span>
                        <span className="font-semibold">홍길동 (Admin)</span>
                      </FlexBox>
                      <div className="border text-xs/4.5 overflow-hidden rounded-xs p-3 bg-brand-100/3">
                        <div className="">김인사' 사용자의 저장(W) 권한을 부여했습니다.</div>
                      </div>
                    </FlexBox>
                  </FlexBox>

                  <FlexBox className="p-3">
                    <Field>
                      {/* <FieldLabel htmlFor="block-end-textarea">태그 (Tags)</FieldLabel> */}
                      <InputGroup>
                        <InputGroupTextarea
                          id="block-end-textarea"
                          placeholder="Write a comment..."
                          className="bg-background"
                        />
                      </InputGroup>
                      {/* <FieldDescription>Footer positioned below the textarea.</FieldDescription> */}
                    </Field>
                    <FlexBox orientation="horizontal">
                      <p className="text-xs text-text-color-100">
                        필요한 메모를 입력 후 메모추가 버튼 클릭하세요
                      </p>
                      <Button variant="brand-100" size="xs" className="ml-auto">
                        메모추가
                      </Button>
                    </FlexBox>
                  </FlexBox>
                </FlexBox>
              )}
            </FlexBox>
          </ResizablePanel>
        )}

        {tab === "datasource" && (
          <>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize="30%" className="border-l flex w-1/2!">
              <FlexBox className="w-full gap-0">
                <Tabs defaultValue={authTab} className="border-b">
                  <TabsList variant="line" className="[&>button]:cursor-pointer w-full h-12!">
                    <TabsTrigger value="timeline" id="timeline" onClick={authTabHandler}>
                      <Clock className="size-3.5" /> 타임라인
                    </TabsTrigger>
                    <TabsTrigger value="memo" id="memo" onClick={authTabHandler}>
                      <MessageCircleMore className="size-3.5" /> 메모/코멘트
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
                {authTab === "timeline" && (
                  <FlexBox className="@container w-full space-y-6 p-8 flex-1 bg-background-surface-200/30">
                    <FlexBox className="flex-1 gap-0">
                      <FlexBox className="time-line-item-box relative pl-8 pb-6">
                        <span className="rounded-full bg-background-surface-200 absolute left-0 top-0 p-1.5 z-2">
                          <Clock className="size-3" />
                        </span>
                        <span className="absolute left-3 top-0 h-full border-l"></span>
                        <FlexBox orientation="horizontal" className="text-xs">
                          <span className="text-text-color-100">방금 전</span>
                          <span className="font-semibold">홍길동 (Admin)</span>
                        </FlexBox>
                        <div className="border text-xs/4.5 overflow-hidden rounded-xs p-3 bg-brand-100/3">
                          <div className="">김인사' 사용자의 저장(W) 권한을 부여했습니다.</div>
                          <div className="bg-background-surface-200/30 text-brand-100 font-semibold">
                            사유: 인사 평가 시즌 업무 지원
                          </div>
                        </div>
                      </FlexBox>

                      <FlexBox className="time-line-item-box relative pl-8 pb-6">
                        <span className="rounded-full bg-background-surface-200 absolute left-0 top-0 p-1.5 z-2">
                          <Clock className="size-3" />
                        </span>
                        <span className="absolute left-3 top-0 h-full border-l"></span>
                        <FlexBox orientation="horizontal" className="text-xs">
                          <span className="text-text-color-100">2026-02-25 14:30</span>
                          <span className="font-semibold">홍길동 (Admin)</span>
                        </FlexBox>
                        <div className="border text-xs/4.5 overflow-hidden rounded-xs p-3 bg-brand-100/3">
                          <div className="">김인사' 사용자의 저장(W) 권한을 부여했습니다.</div>
                        </div>
                      </FlexBox>
                    </FlexBox>
                  </FlexBox>
                )}

                {authTab === "memo" && (
                  <FlexBox className="@container w-full  flex-1 bg-background-surface-200/30 gap-0">
                    <FlexBox className="flex-1 p-8 gap-4">
                      <FlexBox>
                        <span className="rounded-full bg-background-surface-200 absolute left-0 top-0 p-1.5 z-2">
                          <Clock className="size-3" />
                        </span>
                        <span className="absolute left-3 top-0 h-full border-l"></span>
                        <FlexBox orientation="horizontal" className="text-xs">
                          <span className="text-text-color-100">2026-02-25 14:30</span>
                          <span className="font-semibold">홍길동 (Admin)</span>
                        </FlexBox>
                        <div className="border text-xs/4.5 overflow-hidden rounded-xs p-3 bg-brand-100/3">
                          <div className="">김인사' 사용자의 저장(W) 권한을 부여했습니다.</div>
                        </div>
                      </FlexBox>
                    </FlexBox>

                    <FlexBox className="p-3">
                      <Field>
                        {/* <FieldLabel htmlFor="block-end-textarea">태그 (Tags)</FieldLabel> */}
                        <InputGroup>
                          <InputGroupTextarea
                            id="block-end-textarea"
                            placeholder="Write a comment..."
                            className="bg-background"
                          />
                        </InputGroup>
                        {/* <FieldDescription>Footer positioned below the textarea.</FieldDescription> */}
                      </Field>
                      <FlexBox orientation="horizontal">
                        <p className="text-xs text-text-color-100">
                          필요한 메모를 입력 후 메모추가 버튼 클릭하세요
                        </p>
                        <Button variant="brand-100" size="xs" className="ml-auto">
                          메모추가
                        </Button>
                      </FlexBox>
                    </FlexBox>
                  </FlexBox>
                )}
              </FlexBox>
            </ResizablePanel>
          </>
        )}
      </ResizablePanelGroup>
      {/* 카테고리 추가팝업 */}
      <AddDocument treeData={treeData} open={addOpen} onOpenChange={setAddOpen} />
    </>
  );
};
