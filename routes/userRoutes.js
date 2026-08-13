const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const authMiddleware = require("../middleware/auth"); // JWT 미들웨어 불러오기

/**
 * @openapi
 * tags:
 *   name: Users
 *   description: 회원가입, 로그인 및 유저 관리 API
 */

/**
 * @openapi
 * /api/users/register:
 *   post:
 *     summary: 신규 회원가입 (인증 불필요)
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email, password]
 *             properties:
 *               name:
 *                 type: string
 *                 example: 홍길동
 *               email:
 *                 type: string
 *                 example: hong@example.com
 *               password:
 *                 type: string
 *                 example: password123!
 *               age:
 *                 type: integer
 *                 example: 25
 *     responses:
 *       201:
 *         description: 회원가입 성공
 *       400:
 *         description: 이메일 중복 또는 입력값 오류
 */
router.post("/register", userController.register);

/**
 * @openapi
 * /api/users/login:
 *   post:
 *     summary: 로그인 (JWT 토큰 발급, 인증 불필요)
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 example: hong@example.com
 *               password:
 *                 type: string
 *                 example: password123!
 *     responses:
 *       200:
 *         description: 로그인 성공 (token 반환)
 *       401:
 *         description: 인증 실패
 */
router.post("/login", userController.login);

/**
 * @openapi
 * /api/users:
 *   get:
 *     summary: 전체 유저 목록 조회 (JWT 토큰 필요)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: [] # Swagger UI에 자물쇠 표시 및 토큰 필요 명시
 *     responses:
 *       200:
 *         description: 조회 성공
 *       401:
 *         description: 토큰 없음 또는 만료됨
 */
// authMiddleware를 두 번째 인자로 배치하여 라우트를 보호합니다.
router.get("/", authMiddleware, userController.getUsers);

/**
 * @openapi
 * /api/users/{id}:
 *   get:
 *     summary: 특정 유저 상세 조회 (JWT 토큰 필요)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: 조회 성공
 *       401:
 *         description: 토큰 없음 또는 만료됨
 */
router.get("/:id", authMiddleware, userController.getUserById);

module.exports = router;
