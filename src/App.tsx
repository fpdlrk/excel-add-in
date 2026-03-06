import { Routes, Route } from "react-router-dom";
import { AppLayout } from "./shared/layouts/AppLayout";

// Pages
import { NotFoundPage } from "./pages/NotFoundPage";
import { CategoryMng } from "./pages/CategoryMng";

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        {/* index는 "/" */}
        <Route index element={<CategoryMng />} />
      </Route>

      {/* 매칭 안 되는 경우 */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
