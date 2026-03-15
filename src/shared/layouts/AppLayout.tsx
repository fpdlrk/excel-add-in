import { Outlet, Link, useNavigate } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage, Button, CustomTooltip } from "../components/ui";
import * as Icons from "lucide-react";
import { type LucideIcon } from "lucide-react";

const menus = [
  { id: "000", label: "대쉬보드", url: "/dashboard", icon: "ChartColumnStacked" },
  { id: "001", label: "카테고리 관리", url: "/category/0/default", icon: "LayoutGrid" },
  { id: "002", label: "문서관리", url: "/document/0/default", icon: "FileSliders" },
  { id: "003", label: "로그관리", url: "", icon: "Logs" },
  { id: "004", label: "데이터 설정", url: "", icon: "Database" },
];
export const AppLayout = () => {
  const navigate = useNavigate();
  const handleClick = (v: any) => {
    navigate(v.url);
  };
  return (
    <div className="flex flex-col min-h-screen h-screen w-screen overflow-hidden">
      <header className="h-12 border-b flex items-center px-4 shrink-0">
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

      <main className="flex flex-1 min-h-0 overflow-auto">
        <div className="group w-14 block border-r p-2 shrink-0">
          <div className="flex flex-col items-start gap-1">
            {menus.map((m) => {
              const IconComponent =
                (Icons[m.icon as keyof typeof Icons] as LucideIcon) ?? Icons.HelpCircle;
              return (
                <CustomTooltip message={m.label} side='right'>
                  <Button
                    key={m.id}
                    variant="ghost"
                    className="w-full justify-start rounded-mn tracking-tight font-medium text-text-color-100 hover:text-foreground px-2.5"
                    size="lg"
                    onClick={() => handleClick(m)}
                  >
                    <IconComponent className="size-5 text-text-color-100/90" />
                    {/* <span className="opacity-0 group-hover:opacity-100 transition-opacity">{m.label}</span> */}
                  </Button>
                </CustomTooltip>
              );
            })}
          </div>
        </div>
        <Outlet />
      </main>
    </div>
  );
};
