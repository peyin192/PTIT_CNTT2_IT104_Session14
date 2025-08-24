import React, { Component } from 'react';

interface Props {}
interface State {
  company: string;
}

class CompanyInfo extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      company: 'Rikkei Education',
    };
  }

  handleChangeCompany = () => {
    this.setState({
      company: 'Rikkei Soft',
    });
  };

  render() {
    return (
      <div>
        <h2>Company: {this.state.company}</h2>
        <button onClick={this.handleChangeCompany}>Thay đổi công ty</button>
      </div>
    );
  }
}

export default CompanyInfo;
