const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  // 1. 요청 헤더(Header)에서 Authorization 값 가져오기
  const authHeader = req.headers.authorization;

  // 2. 토큰 존재 여부 확인 ("Bearer <TOKEN>" 형식인지 체크)
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      error: "인증 토큰이 제공되지 않았거나 형식이 올바르지 않습니다.",
    });
  }

  // 3. "Bearer " 문자열 제거하여 순수 토큰만 추출
  const token = authHeader.split(" ")[1];

  try {
    // 4. JWT 토큰 검증 및 해독
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 5. req 객체에 해독된 유저 정보(userId, email) 추가
    req.user = decoded;

    // 6. 다음 미들웨어 또는 컨트롤러로 이동
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res
        .status(401)
        .json({ error: "토큰이 만료되었습니다. 다시 로그인해 주세요." });
    }
    return res.status(401).json({ error: "유효하지 않은 토큰입니다." });
  }
};
