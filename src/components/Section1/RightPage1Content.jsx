import React from 'react'
import RightCard from './RightCard'

const RightPage1Content = (props) => {
  return (
    <div id="right" className='h-full w-3/4  p-6'>
      <div className='flex flex-nowrap overflow-x-auto gap-10 h-full w-full rounded-4xl'>
        {props.users.map((user,idx) => {
          return <RightCard key={idx} id={idx+1} img={user.img} intro={user.intro} tag={user.tag} color={user.color}/>
        })}
      </div>
    </div>
  )
}

export default RightPage1Content
