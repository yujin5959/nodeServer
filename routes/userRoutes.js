const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

/**
 * @openapi
 * tags:
 *   name: Users
 *   description: 유저 관리 관련 API
 */

/**
 * @openapi
 * /api/users:
 *   get:
 *     summary: 전체 유저 목록 조회
 *     description: 저장된 모든 유저의 목록을 배열로 반환합니다.
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: 조회 성공
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/User'
 *       500:
 *         description: 서버 내부 에러
 *
 *   post:
 *     summary: 신규 유저 생성
 *     description: 새로운 유저 정보를 등록합니다.
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *             properties:
 *               name:
 *                 type: string
 *                 example: 홍길동
 *               email:
 *                 type: string
 *                 example: hong@example.com
 *               age:
 *                 type: integer
 *                 example: 25
 *     responses:
 *       201:
 *         description: 유저 생성 성공
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: 필수 파라미터 누락 또는 잘못된 요청
 */
router.get("/", userController.getUsers);
router.post("/", userController.createUser);

/**
 * @openapi
 * /api/users/{id}:
 *   get:
 *     summary: 특정 유저 상세 조회 (ID 기준)
 *     description: URL 경로에 전달된 ID로 특정 유저 한 명의 정보를 가져옵니다.
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: 유저의 고유 MongoDB ID
 *         example: 663cd1234567890abcdef123
 *     responses:
 *       200:
 *         description: 유저 상세 정보 조회 성공
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       404:
 *         description: 해당 ID의 유저를 찾을 수 없음
 */
router.get("/:id", userController.getUserById);

/**
 * @openapi
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: 663cd1234567890abcdef123
 *         name:
 *           type: string
 *           example: 홍길동
 *         email:
 *           type: string
 *           example: hong@example.com
 *         age:
 *           type: integer
 *           example: 25
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: 2026-08-12T10:00:00.000Z
 */

module.exports = router;
