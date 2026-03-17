import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readPosts, writePosts, getNextId } from "../service.js";


const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log(import.meta.url, __filename);

// services 폴더 기준으로 ../data/posts.json
const DATA_FILE = path.join(__dirname, "..", "data", "category.json");

/**
 * GET /posts
 * 전체 게시글 조회
 */
router.get("/", async (req, res) => {
  try {
    const posts = await readPosts(DATA_FILE);

    // 최신 글이 위에 오도록 정렬
    const sortedPosts = [...posts].sort((a, b) => b.id - a.id);

    // res.status(200).json(sortedPosts);
    res.status(200).json(posts);
    console.log('posts ::::::',posts)
  } catch (error) {
    res.status(500).json({
      message: "게시글 목록 조회 실패",
    });
  }
});

/**
 * GET /posts/:id
 * 게시글 1개 조회
 */
router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({
        message: "잘못된 ID입니다.",
      });
    }

    const posts = await readPosts();
    const post = posts.find((item) => item.id === id);

    if (!post) {
      return res.status(404).json({
        message: "게시글이 없습니다.",
      });
    }

    res.status(200).json(post);
  } catch (error) {
    res.status(500).json({
      message: "게시글 조회 실패",
    });
  }
});

/**
 * POST /posts
 * 게시글 등록
 */
router.post("/", async (req, res) => {
  try {
    // const { title, content, author } = req.body;

    // if (!title || !content || !author) {
    //   return res.status(400).json({
    //     message: "title, content, author는 필수입니다.",
    //   });
    // }

    console.log('req', req)

    const posts = await readPosts(DATA_FILE);

    const now = new Date().toISOString();

    const newPost = {
      ...req.body,
      data:{
        ...req.body.data,
        createdAt: now,
        updatedAt: now,
      }
      
    };

    posts.push(newPost);
    await writePosts(DATA_FILE, posts);

    res.status(201).json(newPost);
  } catch (error) {
    res.status(500).json({
      message: "게시글 등록 실패",
    });
  }
});

/**
 * PUT /posts/:id
 * 게시글 수정
 */
router.put("/:id", async (req, res) => {
  try {
    const {id, ...rest} = Number(req.params);

    if (Number.isNaN(id)) {
      return res.status(400).json({
        message: "잘못된 ID입니다.",
      });
    }

    const { title, content, author } = req.body;
    const posts = await readPosts(DATA_FILE);

    const index = posts.findIndex((item) => item.id === id);

    if (index === -1) {
      return res.status(404).json({
        message: "게시글이 없습니다.",
      });
    }

    const oldPost = posts[index];

    posts[index] = {
      ...oldPost,
      ...rest,
      updatedAt: new Date().toISOString(),
    };

    await writePosts(DATA_FILE,posts);

    res.status(200).json(posts[index]);
  } catch (error) {
    res.status(500).json({
      message: "게시글 수정 실패",
    });
  }
});

/**
 * DELETE /posts/:id
 * 게시글 삭제
 */
router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({
        message: "잘못된 ID입니다.",
      });
    }

    const posts = await readPosts(DATA_FILE);
    const exists = posts.some((item) => item.id === id);

    if (!exists) {
      return res.status(404).json({
        message: "게시글이 없습니다.",
      });
    }

    const filteredPosts = posts.filter((item) => item.id !== id);

    await writePosts(DATA_FILE, filteredPosts);

    res.status(200).json({
      message: "삭제 완료",
      id,
    });
  } catch (error) {
    res.status(500).json({
      message: "게시글 삭제 실패",
    });
  }
});

export default router;