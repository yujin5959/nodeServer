const post = require("../models/Post");
const jwt = require("jsonwebtoken");

// 게시글 수정
exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post)
      return res.status(404).json({ error: "게시글을 찾을 수 없습니다." });

    // JWT로 전달된 req.user.userId와 게시글 작성자가 일치하는지 검증
    if (post.author.toString() !== req.user.userId) {
      return res
        .status(403)
        .json({ error: "본인의 게시글만 수정할 수 있습니다." });
    }

    post.title = req.body.title || post.title;
    post.content = req.body.content || post.content;
    await post.save();

    res.status(200).json({ message: "게시글 수정 완료", post });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.toggleSavePost = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.user.userId;

    const post = await Post.findById(postId);
    if (!post)
      return res.status(404).json({ error: "게시글을 찾을 수 없습니다." });

    // 이미 저장되어 있는지 확인
    const isSaved = post.savedBy.includes(userId);

    if (isSaved) {
      // 이미 저장되어 있으면 배열에서 제거 (저장 취소)
      post.savedBy.pull(userId);
      await post.save();
      return res.status(200).json({ message: "저장이 취소되었습니다." });
    } else {
      // 안 되어 있으면 배열에 추가 (저장)
      post.savedBy.push(userId);
      await post.save();
      return res.status(200).json({ message: "게시글을 저장했습니다." });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getSavedPosts = async (req, res) => {
  try {
    // savedBy 배열에 내 userId가 포함되어 있는 게시글 조회
    const savedPosts = await Post.find({ savedBy: req.user.userId }).populate(
      "author",
      "name email",
    ); // 작성자 이름, 이메일 함께 가져오기

    res.status(200).json(savedPosts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
