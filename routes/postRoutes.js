const express = require("express");
const router = express.Router();
const postController = require("../controllers/postController");
const authMiddleware = require("../middleware/auth");

/**
 * @openapi
 * tags:
 *   name: Posts
 *   description: 게시글 관리 API
 */

/**
 * @openapi
 * /api/posts:
 *   get:
 *     summary: 게시글 목록 조회 (인증 불필요)
 *     tags: [Posts]
 *     responses:
 *       200:
 *         description: 게시글 목록 조회 성공
 */
router.get("/", postController.getPosts);

/**
 * @openapi
 * /api/posts:
 *   post:
 *     summary: 게시글 작성 (JWT 토큰 필요)
 *     tags: [Posts]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, content]
 *             properties:
 *               title:
 *                 type: string
 *                 example: 첫 번째 게시글 제목
 *               content:
 *                 type: string
 *                 example: 게시글 본문 내용입니다.
 *     responses:
 *       201:
 *         description: 게시글 작성 성공
 *       401:
 *         description: 인증 실패 (토큰 없음 또는 만료)
 */
router.post("/", authMiddleware, postController.createPost);

/**
 * @openapi
 * /api/posts/my/saved:
 *   get:
 *     summary: 내가 저장한 게시글 목록 조회 (JWT 토큰 필요)
 *     tags: [Posts]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: 저장된 게시글 목록 조회 성공
 *       401:
 *         description: 인증 실패
 */
// :id 라우터보다 상단에 배치하여 경로 충돌을 방지합니다.
router.get("/my/saved", authMiddleware, postController.getSavedPosts);

/**
 * @openapi
 * /api/posts/{id}:
 *   get:
 *     summary: 게시글 상세 조회 (인증 불필요)
 *     tags: [Posts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: 게시글 ID
 *         example: 65a12345b6789c0012345678
 *     responses:
 *       200:
 *         description: 조회 성공
 *       404:
 *         description: 게시글을 찾을 수 없음
 */
router.get("/:id", postController.getPostById);

/**
 * @openapi
 * /api/posts/{id}:
 *   put:
 *     summary: 게시글 수정 (JWT 토큰 필요 + 작성자 본인 확인)
 *     tags: [Posts]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: 수정할 게시글 ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: 수정된 게시글 제목
 *               content:
 *                 type: string
 *                 example: 수정된 본문 내용입니다.
 *     responses:
 *       200:
 *         description: 수정 성공
 *       401:
 *         description: 인증 실패
 *       403:
 *         description: 권한 없음 (작성자 본인이 아님)
 *       404:
 *         description: 게시글을 찾을 수 없음
 */
router.put("/:id", authMiddleware, postController.updatePost);

/**
 * @openapi
 * /api/posts/{id}:
 *   delete:
 *     summary: 게시글 삭제 (JWT 토큰 필요 + 작성자 본인 확인)
 *     tags: [Posts]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: 삭제할 게시글 ID
 *     responses:
 *       200:
 *         description: 삭제 성공
 *       401:
 *         description: 인증 실패
 *       403:
 *         description: 권한 없음 (작성자 본인이 아님)
 *       404:
 *         description: 게시글을 찾을 수 없음
 */
router.delete("/:id", authMiddleware, postController.deletePost);

/**
 * @openapi
 * /api/posts/{id}/save:
 *   post:
 *     summary: 게시글 저장(스크랩) / 저장 취소 토글 (JWT 토큰 필요)
 *     tags: [Posts]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: 저장/취소 처리할 게시글 ID
 *     responses:
 *       200:
 *         description: 저장 또는 저장 취소 성공
 *       401:
 *         description: 인증 실패
 *       404:
 *         description: 게시글을 찾을 수 없음
 */
router.post("/:id/save", authMiddleware, postController.toggleSavePost);

module.exports = router;
