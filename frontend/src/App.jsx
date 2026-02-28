import { useState } from 'react';

const initialForm = {
  fullName: '',
  email: '',
  password: ''
};

export default function App() {
  const [formData, setFormData] = useState(initialForm);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const onChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('http://localhost:4000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Đăng ký thất bại.');
      }

      setMessage(`✅ ${data.message}`);
      setFormData(initialForm);
    } catch (error) {
      setMessage(`❌ ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container">
      <form className="card" onSubmit={onSubmit}>
        <h1>Đăng ký tài khoản</h1>

        <label htmlFor="fullName">Họ và tên</label>
        <input
          id="fullName"
          name="fullName"
          value={formData.fullName}
          onChange={onChange}
          placeholder="Nguyễn Văn A"
          required
        />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={onChange}
          placeholder="example@email.com"
          required
        />

        <label htmlFor="password">Mật khẩu</label>
        <input
          id="password"
          name="password"
          type="password"
          value={formData.password}
          onChange={onChange}
          placeholder="Ít nhất 6 ký tự"
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Đang đăng ký...' : 'Tạo tài khoản'}
        </button>

        {message && <p className="message">{message}</p>}
      </form>
    </main>
  );
}
