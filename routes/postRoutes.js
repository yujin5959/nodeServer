const express = require("express");
const router = express.Router();
const postController = require("../controllers/postController");
const authMiddleware = require("../middleware/auth");

// 1. 게시글 목록 및 상세 조회 (공개)
router.get("/", postController.getPosts);
router.get("/:id", postController.getPostById);

// 2. 게시글 작성 (인증 필요)
router.post("/", authMiddleware, postController.createPost);

// 3. 게시글 수정 및 삭제 (인증 필요 + 작성자 본인 확인)
router.put("/:id", authMiddleware, postController.updatePost);
router.delete("/:id", authMiddleware, postController.deletePost);

// 4. 게시글 따로 저장(스크랩) / 저장 취소 토글 (인증 필요)
router.post("/:id/save", authMiddleware, postController.toggleSavePost);

// 5. 내가 저장한 게시글 목록 조회 (인증 필요)
router.get("/my/saved", authMiddleware, postController.getSavedPosts);

module.exports = router;
