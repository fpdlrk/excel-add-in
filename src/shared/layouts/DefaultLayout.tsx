import { Outlet, Link } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage, Button, CustomTooltip } from "../components/ui";
import * as Icons from "lucide-react";
import { type LucideIcon } from "lucide-react";

const menus = [
  { id: "000", label: "대쉬보드", url: "", icon: "ChartColumnStacked" },
  { id: "001", label: "카테고리 관리", url: "", icon: "LayoutGrid" },
  { id: "002", label: "문서관리", url: "", icon: "FileSliders" },
  { id: "003", label: "로그관리", url: "", icon: "Logs" },
  { id: "004", label: "데이터 설정", url: "", icon: "Database" },
];
export const DefaultLayout = () => {
  return (
    <div className="min-h-screen flex flex-col h-screen w-screen bg-background-surface-200">
      {/* <header className="h-12 border-b flex items-center px-4 ">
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
      </header> */}

      <main className="flex flex-1">
        <Outlet />
      </main>
    </div>
  );
};
