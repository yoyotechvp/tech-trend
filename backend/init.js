const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const connectDB = require('./db');
const User = require('./models/User');

// 加载环境变量
dotenv.config();

// 初始化数据库
const initDatabase = async () => {
  try {
    // 连接数据库
    await connectDB();

    // 检查是否已存在管理员用户
    const existingAdmin = await User.findOne({ username: 'admin' });
    if (existingAdmin) {
      console.log('管理员用户已存在');
      process.exit(0);
    }

    // 创建管理员用户
    const hashedPassword = await bcrypt.hash('123456', 10);
    const adminUser = new User({
      username: 'admin',
      password: hashedPassword,
      role: 'admin',
    });

    await adminUser.save();
    console.log('管理员用户创建成功');
    process.exit(0);
  } catch (error) {
    console.error('初始化数据库失败:', error.message);
    process.exit(1);
  }
};

initDatabase();