import React, { Component } from 'react'
type User={
    id:string,
    name:string,
    cost:string,
    count:number
}
type InitialState ={
    user:User
}
export default class ProductForm extends Component<{},InitialState> {
    constructor(props: {}) {
        super(props);
        this.state = {
        user:{
          id:"",
          name:"",
          cost:"",
          count:0,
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
            id:value,
            name:value,
            cost:value,
            [name]: name === "count" ? Number(value) : value
        }
       })
    }

  render() {
    return (
      <div style={{margin:"10px" ,padding:"50px",textAlign:"left",backgroundColor:"#f0f0f0",display:"flex",flexDirection:"column",alignItems:"center"}}>
       <form action="" onSubmit={this.handleSubmit}>
        <h3>Thêm mới sản phẩm</h3>

        <label htmlFor="">Mã sản phẩm</label>
        <br />
        <input 
        type="text" 
        onChange={this.handleChange}
        name="id"/>
        <br />

        <label htmlFor="">Tên</label>
        <br />
        <input 
        type="text" 
        onChange={this.handleChange}
        name="name"/>
        <br />

        <label htmlFor="">Giá</label>
        <br />
        <input 
        type="text" 
        onChange={this.handleChange} 
        name="cost"/>
        <br />

        <label htmlFor="">Số lượng</label>
        <br />
        <input 
        type="number" 
        onChange={this.handleChange}
        name="count"/>
        <br /><br />
        <button style={{backgroundColor:"#0000ff",color:"white",padding:"5px",width:"170px",height:"30px",display:"flex",textAlign:"center",justifyContent:"center"}}>Đăng nhập</button>
       </form>
      </div>
    )
  }
}
