import { CircleFadingPlusIcon } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "../components/ui";
import { FlexBox } from "./FlexBox";

export const ConfirmAlert = () => {
  return (
    <AlertDialog open={true}>
      <AlertDialogContent className="w-100">
        <AlertDialogHeader className="flex">
          <AlertDialogMedia className="size-10 [&_svg]:size-6!">
            <CircleFadingPlusIcon />
          </AlertDialogMedia>
          <FlexBox>
            <AlertDialogTitle className="text-lg">삭제</AlertDialogTitle>
            <AlertDialogDescription>삭제하시겠습니까?</AlertDialogDescription>
          </FlexBox>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>닫기</AlertDialogCancel>
          <AlertDialogAction className="bg-brand-100!">확인</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
