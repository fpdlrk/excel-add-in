import { cn } from "../lib/utils";

type FlexBoxProps = {
  className?: string;
  orientation?: "vertical" | "horizontal";
} & React.ComponentPropsWithRef<"div">;

export const FlexBox = ({ className, orientation = "vertical", ...props }: FlexBoxProps) => {
  return (
    <div
      data-orientation={orientation}
      className={cn(
        'flex flex-col data-[orientation="horizontal"]:flex-row gap-2 data-[orientation="horizontal"]:items-center',
        className,
      )}
      {...props}
    />
  );
};
