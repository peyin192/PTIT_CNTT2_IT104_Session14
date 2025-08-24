import React, { Component, createRef } from 'react';

interface Props {
  onAdd: (name: string) => void;
  error: string;
}

interface State {
  name: string;
}

class TodoForm extends Component<Props, State> {
  inputRef = createRef<HTMLInputElement>();

  constructor(props: Props) {
    super(props);
    this.state = { name: '' };
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ name: e.target.value });
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    this.props.onAdd(this.state.name);
    this.setState({ name: '' });
    this.inputRef.current?.focus();
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <input
          ref={this.inputRef}
          type="text"
          placeholder="Nhập tên công việc"
          value={this.state.name}
          onChange={this.handleChange}
        />
        <button type="submit">Thêm</button>
        {this.props.error && <div style={{ color: 'red' }}>{this.props.error}</div>}
      </form>
    );
  }
}

export default TodoForm;
