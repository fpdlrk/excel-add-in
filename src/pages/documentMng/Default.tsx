import React from "react";
import {
  Button,
  Checkbox,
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
  Switch,
} from "../../shared/components/ui";
import { SearchIcon } from "lucide-react";
import { FlexBox } from "../../shared/refact-components/FlexBox";

export const Default = () => {
  return (
    <>
      {/* 문서 메타데이터 */}
      <div className="mt-8">
        <FlexBox orientation="horizontal" className="pb-5">
          <h2 className="font-semibold">문서 메타데이터</h2>
        </FlexBox>
        <div data-slot="block-body" className=" border border-border-color-100 rounded-lg">
          <div data-slot="body-inner" className="p-6">
            <form>
              <div className="flex flex-col gap-6">
                <FlexBox orientation="horizontal" className="gap-4 items-start!">
                  <Field>
                    <FieldLabel htmlFor="inline-start-input">문서명</FieldLabel>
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
                    <FieldLabel htmlFor="inline-start-input">문서명</FieldLabel>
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
                    <FieldLabel htmlFor="inline-start-input">카테고리</FieldLabel>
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
                    <FieldLabel htmlFor="inline-start-input">소유자 (Owner) </FieldLabel>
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
                  <FieldLabel htmlFor="block-end-textarea">설명</FieldLabel>
                  <InputGroup>
                    <InputGroupTextarea id="block-end-textarea" placeholder="Write a comment..." />
                  </InputGroup>
                  {/* <FieldDescription>Footer positioned below the textarea.</FieldDescription> */}
                </Field>

                <Field>
                  <FieldLabel htmlFor="block-end-textarea">태그 (Tags)</FieldLabel>
                  <InputGroup>
                    <InputGroupTextarea id="block-end-textarea" placeholder="Write a comment..." />
                  </InputGroup>
                  {/* <FieldDescription>Footer positioned below the textarea.</FieldDescription> */}
                </Field>

                <FlexBox className="gap-2">
                  <h2 className="text-xs font-medium">버전 관리</h2>
                  <FieldGroup className="gap-3 flex-row">
                    <FieldLabel className="border-dashed">
                      <Field orientation="horizontal">
                        <Checkbox id="toggle-checkbox-2" name="toggle-checkbox-2" />
                        <FieldContent>
                          <FieldTitle className="text-xs">자동 버전 증가</FieldTitle>
                          <FieldDescription className="text-xs">
                            자동 버전 증가 설명 텍스트
                          </FieldDescription>
                        </FieldContent>
                      </Field>
                    </FieldLabel>

                    <FieldLabel className="border-dashed">
                      <Field orientation="horizontal">
                        <Checkbox id="toggle-checkbox-2" name="toggle-checkbox-2" />
                        <FieldContent>
                          <FieldTitle className="text-xs">변경 사유 필수 입력</FieldTitle>
                          <FieldDescription className="text-xs">
                            변경 사유 필수 입력 설명 텍스트
                          </FieldDescription>
                        </FieldContent>
                      </Field>
                    </FieldLabel>
                  </FieldGroup>
                </FlexBox>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* 연동 정보 요약 */}
      <div className="mt-8">
        <FlexBox orientation="horizontal" className="pb-5">
          <h2 className="font-semibold">연동 정보 요약</h2>
        </FlexBox>
        <div data-slot="block-body" className=" border border-border-color-100 rounded-lg">
          <div data-slot="body-inner" className="p-6">
            <form>
              <div className="flex flex-col gap-6">
                <FlexBox orientation="horizontal" className="gap-4 items-start!">
                  <Field>
                    <FieldLabel htmlFor="inline-start-input">문서명</FieldLabel>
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
                    <FieldLabel htmlFor="inline-start-input">문서명</FieldLabel>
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
                    <FieldLabel htmlFor="inline-start-input">카테고리</FieldLabel>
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
                    <FieldLabel htmlFor="inline-start-input">소유자 (Owner) </FieldLabel>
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
                  <FieldLabel htmlFor="block-end-textarea">설명</FieldLabel>
                  <InputGroup>
                    <InputGroupTextarea id="block-end-textarea" placeholder="Write a comment..." />
                  </InputGroup>
                  {/* <FieldDescription>Footer positioned below the textarea.</FieldDescription> */}
                </Field>

                <Field>
                  <FieldLabel htmlFor="block-end-textarea">태그 (Tags)</FieldLabel>
                  <InputGroup>
                    <InputGroupTextarea id="block-end-textarea" placeholder="Write a comment..." />
                  </InputGroup>
                  {/* <FieldDescription>Footer positioned below the textarea.</FieldDescription> */}
                </Field>

                <FlexBox className="gap-2">
                  <h2 className="text-xs font-medium">버전 관리</h2>
                  <FieldGroup className="gap-3 flex-row">
                    <FieldLabel className="border-dashed">
                      <Field orientation="horizontal">
                        <Checkbox id="toggle-checkbox-2" name="toggle-checkbox-2" />
                        <FieldContent>
                          <FieldTitle className="text-xs">자동 버전 증가</FieldTitle>
                          <FieldDescription className="text-xs">
                            자동 버전 증가 설명 텍스트
                          </FieldDescription>
                        </FieldContent>
                      </Field>
                    </FieldLabel>

                    <FieldLabel className="border-dashed">
                      <Field orientation="horizontal">
                        <Checkbox id="toggle-checkbox-2" name="toggle-checkbox-2" />
                        <FieldContent>
                          <FieldTitle className="text-xs">변경 사유 필수 입력</FieldTitle>
                          <FieldDescription className="text-xs">
                            변경 사유 필수 입력 설명 텍스트
                          </FieldDescription>
                        </FieldContent>
                      </Field>
                    </FieldLabel>
                  </FieldGroup>
                </FlexBox>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};
