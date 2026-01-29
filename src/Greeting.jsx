import React from 'react'
import Details from './Details'

export default function Greeting(props) {

  return (
    <div>
      <h1>welcome {props.name}</h1>
      <h2>your details here </h2>
    </div>
  )
}
