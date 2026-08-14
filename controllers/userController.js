const User = require("../models/User");
const jwt = require("jsonwebtoken");

// 1. register 함수
exports.register = async (req, res) => {
  try {
    const { name, email, password, age } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "이미 가입된 이메일입니다." });
    }

    const newUser = await User.create({ name, email, password, age });
    const userResponse = newUser.toObject();
    delete userResponse.password;

    res.status(201).json({ message: "회원가입 성공", user: userResponse });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// 2. login 함수
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 이메일이나 비밀번호가 비어있으면 400 에러 반환
    if (!email || !password) {
      return res
        .status(400)
        .json({ error: "이메일과 비밀번호를 모두 입력해 주세요." });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(401)
        .json({ error: "이메일 또는 비밀번호가 일치하지 않습니다." });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ error: "이메일 또는 비밀번호가 일치하지 않습니다." });
    }

    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    res.status(200).json({ message: "로그인 성공", token });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 3. getUsers 함수
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 4. getUserById 함수
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "유저를 찾을 수 없습니다." });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
