import React from "react";
import {
  Button,
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupTextarea,
  Switch,
} from "../../shared/components/ui";
import { SearchIcon } from "lucide-react";

export const Default = () => {
  return (
    <div className="mt-8">
      <div className="flex pb-5">
        <div className="ml-auto flex gap-2">
          <Button type="submit" size="xs" className="">
            초기화
          </Button>
          <Button variant="outline" size="xs" className="">
            삭제
          </Button>
          <Button variant="outline" size="xs" className="">
            저장
          </Button>
        </div>
      </div>
      <div data-slot="block-body" className=" border border-border-color-100 rounded-lg">
        <div data-slot="body-inner" className="p-6">
          <form>
            <div className="flex flex-col gap-6">
              <Field>
                <FieldLabel htmlFor="inline-start-input">카테고리 명칭</FieldLabel>
                <InputGroup>
                  <InputGroupInput id="inline-start-input" placeholder="Search..." />
                  <InputGroupAddon align="inline-start">
                    <SearchIcon className="text-muted-foreground" />
                  </InputGroupAddon>
                </InputGroup>
                <FieldDescription>사용자에게 표시될 카테고리 이름입니다.</FieldDescription>
              </Field>

              <div className="flex gap-4">
                <Field>
                  <FieldLabel htmlFor="inline-start-input">카테고리 코드</FieldLabel>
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
                  <FieldLabel htmlFor="inline-start-input">상위 카테고리</FieldLabel>
                  <InputGroup>
                    <InputGroupInput id="inline-start-input" placeholder="Search..." />
                    <InputGroupAddon align="inline-start">
                      <SearchIcon className="text-muted-foreground" />
                    </InputGroupAddon>
                  </InputGroup>
                  <FieldDescription>사용자에게 표시될 카테고리 이름입니다.</FieldDescription>
                </Field>
              </div>

              <Field>
                <FieldLabel htmlFor="block-end-textarea">설명</FieldLabel>
                <InputGroup>
                  <InputGroupTextarea id="block-end-textarea" placeholder="Write a comment..." />
                </InputGroup>
                <FieldDescription>Footer positioned below the textarea.</FieldDescription>
              </Field>

              <Field orientation="horizontal" className="">
                <FieldLabel
                  htmlFor="switch-focus-mode"
                  className="border p-4 rounded-md bg-background-surface-200"
                >
                  <FieldContent>
                    <FieldTitle>활성 상태</FieldTitle>
                    <FieldDescription>문서의 사용유무를 지정합니다.</FieldDescription>
                  </FieldContent>
                  <Switch id="switch-focus-mode" />
                </FieldLabel>
              </Field>

              <Field>
                <FieldLabel htmlFor="block-end-textarea">정렬순서</FieldLabel>
                <InputGroup>
                  <InputGroupInput id="block-end-textarea" placeholder="Write a comment..." />
                </InputGroup>
              </Field>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
