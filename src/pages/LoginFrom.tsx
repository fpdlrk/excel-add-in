import React from "react";
import {
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Field,
  FieldDescription,
  FieldLabel,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupTextarea,
  Label,
  Separator,
} from "../shared/components/ui";
import { Eye, EyeOff, SearchIcon } from "lucide-react";
import { FlexBox } from "../shared/refact-components/FlexBox";
import { useNavigate } from "react-router-dom";

export const LoginFrom = () => {
  const navigate = useNavigate();
  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    navigate("/dashboard", { replace: true });
    console.log(data);
    e.preventDefault();
  };
  return (
    <div className="flex items-center justify-center w-full">
      <Card className="w-full max-w-sm pb-0">
        <CardHeader>
          <CardTitle className="text-2xl">로그인</CardTitle>
          {/* <CardDescription>Enter your email below to login to your account</CardDescription> */}
          {/* <CardAction>
            <Button variant="link">Sign Up</Button>
          </CardAction> */}
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent>
            <FlexBox className="gap-6">
              <Field>
                <FieldLabel htmlFor="block-end-textarea">아이디</FieldLabel>
                <InputGroup>
                  <InputGroupInput name="user_id" placeholder="아이디 입력" />
                  {/* <InputGroupAddon align="inline-start">
                    <SearchIcon className="text-muted-foreground" />
                  </InputGroupAddon> */}
                </InputGroup>
                {/* <FieldDescription>사용자에게 표시될 카테고리 이름입니다.</FieldDescription> */}
              </Field>

              <Field>
                <FieldLabel htmlFor="block-end-textarea">비밀번호</FieldLabel>
                <InputGroup>
                  <InputGroupInput type="password" name="password" placeholder="비밀번호 입력" />
                  <InputGroupAddon align="inline-end">
                    <Eye className="text-muted-foreground" />
                    <EyeOff className="text-muted-foreground" />
                  </InputGroupAddon>
                </InputGroup>
                <FieldDescription className="text-[11px]">
                  영문 대문자 + 소문자 + 특수문자 포함 8자리 이상
                </FieldDescription>
              </Field>
            </FlexBox>
          </CardContent>

          {/* <Separator className="border-t border-input bg-transparent my-4" /> */}

          <CardFooter className="flex-col gap-2 mt-6 py-6 border-t bg-background-surface-200">
            <Button type="submit" className="w-full flex-1 bg-brand-100 hover:bg-brand-100/90">
              로그인
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};
