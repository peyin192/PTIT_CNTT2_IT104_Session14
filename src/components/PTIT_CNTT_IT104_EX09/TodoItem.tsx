import React, { Component } from 'react';

interface Props {
  todo: {
    id: number;
    name: string;
    completed: boolean;
  };
  onToggle: (id: number) => void;
  onEdit: (id: number, name: string) => void;
  onDelete: (todo: { id: number; name: string }) => void;
}

interface State {
  isEditing: boolean;
  newName: string;
}

class TodoItem extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      isEditing: false,
      newName: props.todo.name
    };
  }

  handleCheckbox = () => {
    this.props.onToggle(this.props.todo.id);
  };

  toggleEdit = () => {
    this.setState({ isEditing: true });
  };

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ newName: e.target.value });
  };

  handleSave = () => {
    this.props.onEdit(this.props.todo.id, this.state.newName);
    this.setState({ isEditing: false });
  };

  render() {
    let { todo, onDelete } = this.props;

    return (
      <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <input type="checkbox" checked={todo.completed} onChange={this.handleCheckbox} />
        {this.state.isEditing ? (
          <>
            <input value={this.state.newName} onChange={this.handleChange} />
            <button onClick={this.handleSave}>Lưu</button>
          </>
        ) : (
          <>
            <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
              {todo.name}
            </span>
            <button onClick={this.toggleEdit}>✏️</button>
          </>
        )}
        <button onClick={() => onDelete(todo)}>🗑️</button>
      </li>
    );
  }
}

export default TodoItem;
