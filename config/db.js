const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    //Mongoose 를 사용해 MongoDB에 연결
    const conn = await mongoose.connect(process.env.MONGODB_URI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1); // 연결 실패 시 프로세스 종료
  }
};

module.exports = connectDB;
