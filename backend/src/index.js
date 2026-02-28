import express from 'express';
import cors from 'cors';

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const users = [];

app.post('/api/register', (req, res) => {
  const { fullName, email, password } = req.body;

  if (!fullName || !email || !password) {
    return res.status(400).json({ message: 'Vui lòng nhập đầy đủ thông tin.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: 'Email không hợp lệ.' });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: 'Mật khẩu phải có ít nhất 6 ký tự.' });
  }

  const existedUser = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (existedUser) {
    return res.status(409).json({ message: 'Email đã được đăng ký.' });
  }

  const newUser = {
    id: users.length + 1,
    fullName,
    email,
    password,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);

  return res.status(201).json({
    message: 'Đăng ký thành công!',
    user: {
      id: newUser.id,
      fullName: newUser.fullName,
      email: newUser.email,
      createdAt: newUser.createdAt
    }
  });
});

app.get('/api/users', (_req, res) => {
  const publicUsers = users.map(({ password: _password, ...rest }) => rest);
  res.json(publicUsers);
});

app.listen(port, () => {
  console.log(`Backend chạy tại http://localhost:${port}`);
});
