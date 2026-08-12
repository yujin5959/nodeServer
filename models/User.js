const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, //필수 입력
  },
  email: {
    type: String,
    required: true, //필수 입력
    unique: true, //중복 허용하지 않음
  },
  age: Number,
  createdAt: {
    type: Date,
    default: Date.now, //기본값 현재 시간
  },
});

module.exports = mongoose.model("User", userSchema);
