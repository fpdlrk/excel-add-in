import { Routes, Route } from "react-router-dom";
import { AppLayout } from "./shared/layouts/AppLayout";

// Pages
import { NotFoundPage } from "./pages/NotFoundPage";
import { CategoryMng } from "./pages/categoryMng/CategoryMng";
import { LoginFrom } from "./pages/LoginFrom";
import { Dashboard } from "./pages/Dashboard";
import { DefaultLayout } from "./shared/layouts/DefaultLayout";
import { DocumentMng } from "./pages/documentMng/DocumentMng";

function App() {
  return (
    <Routes>
      {/* 로그인 전용 레이아웃 */}
      <Route path="/" element={<DefaultLayout />}>
        <Route index element={<LoginFrom />} />
      </Route>

      {/* 공통 앱 레이아웃 */}
      <Route element={<AppLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        {/* <Route path="/category/:id/:tab" element={<CategoryMng />} /> */}
        <Route path="/category/:id?/:tab?" element={<CategoryMng />} />
        <Route path="/document/:id/:tab" element={<DocumentMng />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
