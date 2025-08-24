import React, { Component } from 'react';
type Props = {};
type State = {
  userName: string;
};

class Exercise01 extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      userName: 'Trần Anh Dũng'
    };
  }
  componentDidMount() {
    console.log('Component đã mount');
  }
  render() {
    return (
      <div>
        <h1>Xin chào, tôi là {this.state.userName}</h1>
      </div>
    );
  }
}
export default Exercise01;