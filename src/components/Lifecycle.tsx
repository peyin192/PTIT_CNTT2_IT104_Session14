import React, { Component } from 'react'

type InitialState={
  fullName:string;
}

export default class Lifecycle extends Component<{},InitialState> {
  constructor(props:{}){
    super(props);
    this.state={
      fullName:'Hồng Vân',
    }
  }
  componentDidMount(): void {
    console.log("ComponentDidMount được gọi!");
    //Thường dùng để gọi API lấy dữ liệu gắn vào DOM
  }
  changeName=()=>{
    this.setState({fullName : "Nem chua"})
  }
  shouldComponentUpdate(nextProps: Readonly<{}>, nextState: Readonly<InitialState>, nextContext: any): boolean {
    return true 
  }
  componentDidUpdate(prevProps: Readonly<{}>, prevState: Readonly<InitialState>, snapshot?: any): void {
    console.log("Quay về componentDidIpdate");
      
  }
  componentWillUnmount(): void {
      
  }
  render() {
    console.log("Component re-render");
    
    return (
      <div>
        SESSION14_LIFECYCLE & FORM
        {/* 
          Vòng đời 1 class component trải qua 3 giai đoạn 
           1.Mounting(Khởi tạo constructor,state,hiển thị dom ra giao diện) +componentDidMount()
           2.Updating(Khi props hoặc state thay đổi )
           3.Unmounting(Gỡ bỏ khỏi DOM)
       */}
       <p>Họ và tên : {this.state.fullName}</p>
       <button onClick={this.changeName}>Click</button>
      </div>
    )
  }
}
