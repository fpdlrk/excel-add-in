import React, { type SetStateAction } from "react";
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
import { updatePost } from "../../api/category";

type CategoryTypes = {
  item: any;
  setItem: React.Dispatch<React.SetStateAction<any>>;
};

export const Default = ({ item, setItem }: CategoryTypes) => {
  console.log(item);
  const changeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target;
    setItem((prev) => {
      return { ...prev, [name]: value };
    });
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement> | SubmitEvent) => {
    const { id, ...rest } = item;
    e.preventDefault();
    updatePost(id, rest);
    console.log(e);
  };

  const checkHandler = (c: boolean, v: string) => {
    setItem((prev) => {
      return { ...prev, isActive: c ? "Y" : "N" };
    });
  };
  return (
    <form onSubmit={onSubmit}>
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
            <div className="flex flex-col gap-6">
              <Field>
                <FieldLabel htmlFor="inline-start-input">카테고리 명칭</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    name="text"
                    value={item.text}
                    placeholder="Search..."
                    onChange={changeHandler}
                  />
                  {/* <InputGroupAddon align="inline-start">
                    <SearchIcon className="text-muted-foreground" />
                  </InputGroupAddon> */}
                </InputGroup>
                <FieldDescription>사용자에게 표시될 카테고리 이름입니다.</FieldDescription>
              </Field>

              <div className="flex gap-4">
                <Field>
                  <FieldLabel htmlFor="code">카테고리 코드</FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      id="code"
                      name="code"
                      value={item.data?.code}
                      placeholder="코드입력"
                    />
                    {/* <InputGroupAddon align="inline-start">
                      <SearchIcon className="text-muted-foreground" />
                    </InputGroupAddon> */}
                  </InputGroup>
                  {/* <FieldDescription>
                            사용자에게 표시될 카테고리 이름입니다.
                          </FieldDescription> */}
                </Field>

                <Field>
                  <FieldLabel htmlFor="inline-start-input">상위 카테고리</FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      id="inline-start-input"
                      placeholder="Search..."
                      value={item.parent === 0 ? "없음" : ""}
                      disabled
                    />
                    {/* <InputGroupAddon align="inline-start">
                      <SearchIcon className="text-muted-foreground" />
                    </InputGroupAddon> */}
                  </InputGroup>
                  <FieldDescription>사용자에게 표시될 카테고리 이름입니다.</FieldDescription>
                </Field>
              </div>

              <Field>
                <FieldLabel htmlFor="block-end-textarea">설명</FieldLabel>
                <InputGroup>
                  <InputGroupTextarea
                    id="block-end-textarea"
                    placeholder="폴더에 대한 설명을 입력하세요"
                    value={item.data?.desc}
                  />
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
                  <Switch
                    id="switch-focus-mode"
                    checked={item.data?.isActive === "Y"}
                    onCheckedChange={(check) => checkHandler(check, item.isActive)}
                  />
                </FieldLabel>
              </Field>

              <Field>
                <FieldLabel htmlFor="block-end-textarea">정렬순서</FieldLabel>
                <InputGroup>
                  <InputGroupInput id="block-end-textarea" placeholder="0" />
                </InputGroup>
              </Field>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};
