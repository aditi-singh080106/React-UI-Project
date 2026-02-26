import React from 'react'
import RightCardContent from './RightCardContent'
const RightCard = (props) => {
  return (
    <div className='h-full w-70  rounded-3xl overflow-hidden relative flex shrink-0'>
      <img className='h-full w-full object-cover' src={props.img} ></img>
      
      <RightCardContent tag={props.tag} id={props.id} color={props.color}/>
    </div>
  )
}

export default RightCard
