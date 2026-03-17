import fs from "node:fs/promises";


/**
 * posts.json 파일 읽기
 */
export async function readPosts(dir) {
  try {
    const file = await fs.readFile(dir, "utf-8");
    const posts = JSON.parse(file);

    if (!Array.isArray(posts)) {
      return [];
    }

    return posts;
  } catch (error) {
    // 파일이 없으면 빈 배열 반환
    if (error.code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

/**
 * posts.json 파일 저장
 */
export async function writePosts(dir, posts) {
  await fs.writeFile(dir, JSON.stringify(posts, null, 2), "utf-8");
}

/**
 * 다음 게시글 ID 만들기
 */
export function getNextId(posts) {
  if (posts.length === 0) {
    return 1;
  }

  return Math.max(...posts.map((post) => post.id)) + 1;
}