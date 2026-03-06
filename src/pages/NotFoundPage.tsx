import { Link } from "react-router-dom";

export const NotFoundPage = () => {
  return (
    <div className="rounded-2xl bg-white p-6 shadow">
      <h1 className="text-xl font-bold">404</h1>
      <p className="mt-2 text-gray-600">페이지를 찾을 수 없음</p>

      <Link to="/" className="mt-4 inline-block rounded-xl bg-black px-4 py-2 text-white">
        홈으로
      </Link>
    </div>
  );
};
