import React, { Component } from 'react';

interface State {
  gender: string;
  submitted: boolean;
}

class GenderForm extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      gender: '',
      submitted: false,
    };
  }

  handleGenderChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ gender: event.target.value });
  };

  handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    this.setState({ submitted: true });
  };

  render() {
    const { gender, submitted } = this.state;

    return (
      <div>
        <form onSubmit={this.handleSubmit}>
          <p>Giới tính:</p>
          <label>
            <input
              type="radio"
              name="gender"
              value="Nam"
              checked={gender === 'Nam'}
              onChange={this.handleGenderChange}
            />
            Nam
          </label>
          <br />
          <label>
            <input
              type="radio"
              name="gender"
              value="Nữ"
              checked={gender === 'Nữ'}
              onChange={this.handleGenderChange}
            />
            Nữ
          </label>
          <br />
          <label>
            <input
              type="radio"
              name="gender"
              value="Khác"
              checked={gender === 'Khác'}
              onChange={this.handleGenderChange}
            />
            Khác
          </label>
          <br />
          <button type="submit">Submit</button>
        </form>
        {submitted ? (
          <div style={{ marginTop: '20px' }}>
            <p>Giới tính đã chọn: {gender}</p>
          </div>
        ) : null}
      </div>
    );
  }
}

export default GenderForm;
