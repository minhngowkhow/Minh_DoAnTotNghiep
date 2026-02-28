## Demo đăng ký tài khoản với Node.js + React

### 1) Chạy backend
```bash
cd backend
npm install
npm start
```

Backend chạy ở `http://localhost:4000` với endpoint:
- `POST /api/register`
- `GET /api/users`

### 2) Chạy frontend
```bash
cd frontend
npm install
npm run dev -- --host 0.0.0.0 --port 5173
```

Mở trình duyệt tại `http://localhost:5173` để thử form đăng ký.
