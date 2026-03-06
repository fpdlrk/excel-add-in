import { Outlet, Link } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage, Button, CustomTooltip } from "../components/ui";
// import { SquareTerminal } from "lucide-react";
import * as Icons from "lucide-react";
import { type LucideIcon } from "lucide-react";

const menus = [
  { label: "카테고리 관리", url: "", icon: "LayoutGrid" },
  { label: "문서관리", url: "", icon: "FileSliders" },
  { label: "로그관리", url: "", icon: "Logs" },
  { label: "데이터 설정", url: "", icon: "Database" },
];
export const AppLayout = () => {
  return (
    <div className="min-h-screen flex flex-col h-screen w-screen">
      <header className="h-12 border-b flex items-center px-4 ">
        <Link to="/">로고</Link>
        <div className="ml-auto flex gap-2 items-center">
          <CustomTooltip message="추가">
            <Button variant="outline" className="rounded-full w-8" size="sm">
              <Icons.SquareTerminal className="size-3.5 text-text-color-100" />
            </Button>
          </CustomTooltip>

          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" className="grayscale" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </div>
      </header>

      <main className="flex flex-1">
        <div className="w-50 block border-r p-2">
          <div className="flex flex-col items-start">
            {menus.map((m) => {
              const IconComponent =
                (Icons[m.icon as keyof typeof Icons] as LucideIcon) ?? Icons.HelpCircle;
              return (
                <Button
                  variant="ghost"
                  className="w-full justify-start rounded-[4px] tracking-tight font-medium text-text-color-100 hover:text-foreground"
                  size="sm"
                >
                  <IconComponent className="size-4 text-text-color-100" />
                  {m.label}
                </Button>
              );
            })}
          </div>
        </div>
        <Outlet />
      </main>
    </div>
  );
};
