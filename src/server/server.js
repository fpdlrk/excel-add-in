import express from "express";
import cors from "cors";
import postsRouter from "./router/category.js";

const app = express();
const PORT = 7070;

// JSON 요청 body 파싱
app.use(express.json());

// CORS 허용
app.use(cors());

// 기본 확인용
app.get("/", (req, res) => {
  res.json({
    message: "Express 서버 실행 중",
  });
});

// /posts 로 시작하는 요청은 postsRouter가 처리
app.use("/category", postsRouter);

// 없는 주소 처리
app.use((req, res) => {
  res.status(404).json({
    message: "존재하지 않는 API입니다.",
  });
});

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
  console.log("server start");
});