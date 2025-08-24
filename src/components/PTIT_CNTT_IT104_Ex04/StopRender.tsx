import React, { Component } from 'react';

interface Props {}
interface State {
  company: string;
}

class StopRender extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      company: 'Slogan: "Học code để đi làm"',
    };
  }

  handleChangeCompany = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    this.setState({
      company: 'Slogan:"Học code sẽ thành công.Cố lên !!!"',
    });
  };

  render() {
    return (
      <div>
        <h2>Company: {this.state.company}</h2>
        <button onClick={this.handleChangeCompany}>Change state</button>
      </div>
    );
  }
}

export default StopRender;
