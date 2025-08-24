import React, { Component } from 'react';
import TodoForm from './TodoForm';
import TodoItem from './TodoItem';
import ConfirmModal from './confirmModal';

interface Todo {
  id: number;
  name: string;
  completed: boolean;
}

interface State {
  todos: Todo[];
  error: string;
  showModal: boolean;
  deleteTarget: Todo | null;
}

class TodoApp extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      todos: [],
      error: '',
      showModal: false,
      deleteTarget: null
    };
  }

  componentDidMount() {
    let stored = localStorage.getItem('todos');
    if (stored) {
      this.setState({ todos: JSON.parse(stored) });
    }
  }

  saveToLocal = (todos: Todo[]) => {
    localStorage.setItem('todos', JSON.stringify(todos));
  };

  handleAdd = (name: string) => {
    if (!name.trim()) {
      this.setState({ error: 'Tên công việc không được để trống' });
      return;
    }

    let isDuplicate = this.state.todos.some(
      (todo) => todo.name.toLowerCase() === name.trim().toLowerCase()
    );

    if (isDuplicate) {
      this.setState({ error: 'Tên công việc không được trùng' });
      return;
    }

    let newTodo: Todo = {
      id: Date.now(),
      name: name.trim(),
      completed: false
    };

    let newTodos = [...this.state.todos, newTodo];

    this.setState({ todos: newTodos, error: '' });
    this.saveToLocal(newTodos);
  };

  handleToggle = (id: number) => {
    let newTodos = this.state.todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );

    this.setState({ todos: newTodos });
    this.saveToLocal(newTodos);
  };

  handleEdit = (id: number, name: string) => {
    let newTodos = this.state.todos.map((todo) =>
      todo.id === id ? { ...todo, name } : todo
    );

    this.setState({ todos: newTodos });
    this.saveToLocal(newTodos);
  };

  confirmDelete = (todo: Todo) => {
    this.setState({ showModal: true, deleteTarget: todo });
  };

  cancelDelete = () => {
    this.setState({ showModal: false, deleteTarget: null });
  };

  handleDelete = () => {
    if (this.state.deleteTarget) {
      let newTodos = this.state.todos.filter(
        (todo) => todo.id !== this.state.deleteTarget?.id
      );
      this.setState({ todos: newTodos, showModal: false, deleteTarget: null });
      this.saveToLocal(newTodos);
    }
  };

  render() {
    let completedCount = this.state.todos.filter(t => t.completed).length;

    return (
      <div className="todo-app" style={{ maxWidth: 400, margin: '0 auto' }}>
        <h3>Danh sách công việc</h3>
        <TodoForm onAdd={this.handleAdd} error={this.state.error} />
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {this.state.todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={this.handleToggle}
              onEdit={this.handleEdit}
              onDelete={() => this.confirmDelete(todo)}
            />
          ))}
        </ul>
        <div>
          Công việc đã hoàn thành: <b>{completedCount} / {this.state.todos.length}</b>
        </div>

        {this.state.showModal && this.state.deleteTarget && (
          <ConfirmModal
            taskName={this.state.deleteTarget.name}
            onCancel={this.cancelDelete}
            onConfirm={this.handleDelete}
          />
        )}
      </div>
    );
  }
}

export default TodoApp;
