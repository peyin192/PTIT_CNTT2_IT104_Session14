import React, { Component } from 'react'
type User={
    email:string,
    password:string
}
type InitialState ={
    user:User
}
export default class New_Form extends Component<{},InitialState> {
    constructor(props: {}) {
        super(props);
        this.state = {
        user:{
          email:"",
          password:"",  
        },
    }
}
    handleSubmit=(event: React.FormEvent<HTMLFormElement>)=>{
        event.preventDefault();
       
    }
    handleChange=(event:React.ChangeEvent<HTMLInputElement>)=>{
       console.log("1111",event.target.name);
       console.log("Thông tin cá nhân",this.state.user);
       
       const {name,value}=event.target;
       this.setState({
        user:{
            ...this.state.user,
            email:value,
            password:value
        }
       })
    }

  render() {
    return (
      <div>
       <form action="" onSubmit={this.handleSubmit}>
        <h1>Form đăng nhập 2</h1>
        <label htmlFor="">Email</label>
        <input 
        type="text" 
        onChange={this.handleChange}
        name="email"/>
        <br />
        <label htmlFor="">Password</label>
        <input 
        type="text" 
        onChange={this.handleChange} 
        name="password"/>
        <br />
        <button>Đăng nhập</button>
       </form>
      </div>
    )
  }
}
