import React, { Component, createRef } from 'react';

interface State {
  name: string;
  email: string;
  password: string;
  address: string;
  message: string;
}

class RegisterForm extends Component<{}, State> {
  nameInput = createRef<HTMLInputElement>();

  constructor(props: {}) {
    super(props);
    this.state = {
      name: '',
      email: '',
      password: '',
      address: '',
      message: '',
    };
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let { name, value } = e.target;
    this.setState({ [name]: value } as Pick<State, keyof State>);
  };

  handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    let { name, email, password, address } = this.state;
    if (!name || !email || !password) {
      this.setState({ message: 'Vui lòng nhập đầy đủ thông tin bắt buộc!' });
      return;
    }
    let users = JSON.parse(localStorage.getItem('users') || '[]');

   let emailExists = users.some((user: any) => user.email === email);
    if (emailExists) {
      this.setState({ message: 'Email đã được sử dụng!' });
      return;
    }
   let newUser = { name, email, password, address };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    this.setState({
      name: '',
      email: '',
      password: '',
      address: '',
      message: 'Đăng ký tài khoản thành công!',
    }, () => {
      this.nameInput.current?.focus();
    });
  };

  render() {
    let {name,email,password,address,message} =this.state;
    return (
      <div style={{ maxWidth: '400px', margin: '0 auto' }}>
        <h2>Đăng ký tài khoản</h2>
        {message && <p style={{ color: 'green' }}>{message}</p>}
        <form onSubmit={this.handleSubmit}>
          <div>
            <label>Tên sinh viên:</label>
            <br />
            <input
              type="text"
              name="name"
              value={name}
              onChange={this.handleChange}
              ref={this.nameInput}
              autoFocus
            />
          </div>
          <div>
            <label>Email:</label>
            <br />
            <input
              type="email"
              name="email"
              value={email}
              onChange={this.handleChange}
            />
          </div>
          <div>
            <label>Mật khẩu:</label>
            <br />
            <input
              type="password"
              name="password"
              value={password}
              onChange={this.handleChange}
            />
          </div>
          <div>
            <label>Địa chỉ:</label>
            <br />
            <input
              type="text"
              name="address"
              value={address}
              onChange={this.handleChange}
            />
          </div>
          <br />
          <button type="submit">Đăng ký</button>
        </form>
      </div>
    );
  }
}

export default RegisterForm;
