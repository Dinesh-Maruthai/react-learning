import React from 'react'
import Greeting from './Greeting'
import Details from './Details'

export default function App(props) {
  
  let name = "dinesh"
  let age = 21
  let mailId = "dinesh@gmail"
  const adhaar = "8382 9211 9022"
  const phone = "9500517520"

  return (
    <div>
      
      <Greeting name = {name} />
      <Details  age={age} mail={mailId} adhaar = {adhaar} phone = {phone}/>

      <Greeting name = {"harish"} />
      <Details
      age = {23}
      mail = {"harish@123"}
      adhaar = {"3232 4321 5432"}
      phone = {"1234556231"}
      ></Details>

      <Greeting name = {"raghul"} />
      <Details
      age = {22}
      mail = {"raghul@123"}
      adhaar = {"4323 4332 6543"}
      phone = {"9832543254"}
      ></Details>

      <Greeting name = {"marco"} />
      <Details
      age = {33}
      mail = {"marco@123"}
      adhaar = {"5432 4321 3234"}
      phone = {"983234332"}
      ></Details>
      
      <Greeting name = {"berlin"} />
      <Details
      age = {28}
      mail = {"berlin@123"}
      adhaar = {"3246 4721 5432"}
      phone = {"6593845343"}
      ></Details>
    </div>
  )
}
