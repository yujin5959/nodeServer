const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    // 작성자 (User 모델과 참조 연동)
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: { type: String, required: true },
    content: { type: String, required: true },
    images: [{ type: String }], // 이미지 URL 배열

    // 게시글을 저장(북마크)한 유저들의 ID 목록
    savedBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  { timestamps: true },
);

module.exports = mongoose.model("Post", postSchema);
