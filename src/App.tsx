import React, { Component } from 'react'
import Lifecycle from './components/Lifecycle'
import Form from './components/Form'
import New_Form from './components/New_Form'
import ProductForm from './components/PTIT_CNTT_IT104_EX05/ProductForm'
import Exercise01 from './components/PTIT_CNTT_IT104_Ex01/Excercise01'
import Notification from './components/PTIT_CNTT_IT104_EX02/Notification'
import CompanyInfo from './components/PTIT_CNTT_IT104_EX03/Ex03'
import StopRender from './components/PTIT_CNTT_IT104_Ex04/StopRender'
import GenderForm from './components/PTIT_CNTT_IT104_EX06/Ex06'
import RegisterForm from './components/PTIT_CNTT_IT104_EX07/Register'
import LoginForm from './components/PTIT_CNTT_IT104_EX08/LoginForm'
import TodoApp from './components/PTIT_CNTT_IT104_EX09/TodoApp'

export default class App extends Component {
  render() {
    return (
      <div>
        {/* <Lifecycle></Lifecycle>
        <hr />
        <Form></Form>
        <hr />
        <New_Form></New_Form>
        <hr /> */}
        {/* <ProductForm></ProductForm> */}
        {/* <Exercise01></Exercise01> */}
        {/* <Notification></Notification> */}
        {/* <CompanyInfo></CompanyInfo> */}
        {/* <StopRender></StopRender> */}
        {/* <GenderForm></GenderForm> */}
        {/* <RegisterForm></RegisterForm> */}
        {/* <LoginForm></LoginForm> */}
        <TodoApp></TodoApp>
      </div>
    )
  }
}

