import React from 'react'

export default function Details(props) {
  return (
    <div>

      <h4>Age : {props.age}</h4>
      <h4>Email : {props.mail}</h4>
      <h4>Adhaar : {props.adhaar}</h4>
      <h4>Phone : {props.phone}</h4>
    </div>
  )
}
