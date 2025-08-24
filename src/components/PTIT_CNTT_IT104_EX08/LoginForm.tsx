import React, { Component } from 'react';

interface State {
  email: string;
  password: string;
  message: string;
}

class LoginForm extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      email: '',
      password: '',
      message: '',
    };
  }

  handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ email: e.target.value });
  };

  handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ password: e.target.value });
  };

  handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    let { email, password } = this.state;

    if (!email || !password) {
      this.setState({ message: 'Vui lòng nhập đầy đủ thông tin!' });
      return;
    }

    let users = JSON.parse(localStorage.getItem('users') || '[]');

    let matchedUser = users.find(
      (user: any) => user.email === email && user.password === password
    );

    if (matchedUser) {
      this.setState({ message: 'Đăng nhập thành công!' });
    } else {
      this.setState({ message: 'Đăng nhập thất bại. Sai email hoặc mật khẩu.' });
    }
  };

  render() {
    let { email, password, message } = this.state;

    return (
      <div style={{ maxWidth: '400px', margin: '0 auto' }}>
        <h2>Đăng nhập</h2>
        {message && (
          <p style={{ color: message.includes('thành công') ? 'green' : 'red' }}>
            {message}
          </p>
        )}
        <form onSubmit={this.handleSubmit}>
          <div>
            <label>Email:</label>
            <br />
            <input
              type="email"
              name="email"
              value={email}
              onChange={this.handleEmailChange}
            />
          </div>
          <div>
            <label>Mật khẩu:</label>
            <br />
            <input
              type="password"
              name="password"
              value={password}
              onChange={this.handlePasswordChange}
            />
          </div>
          <br />
          <button type="submit">Đăng nhập</button>
        </form>
      </div>
    );
  }
}
export default LoginForm;

