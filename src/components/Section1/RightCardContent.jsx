import React from 'react'
import { MoveRight } from 'lucide-react'
const RightCardContent = (props) => {
  return (
    <div>
      <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
        <h2 className='bg-white h-12 w-12 rounded-full flex justify-center items-center font-bold text-xl'>{props.id}</h2>
        <div  >
            <p className='text-xl  text-white mb-14 leading-relaxed text-shadow-2xs'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            <div className='flex justify-between'>
                <button style={{backgroundColor:props.color}} className=' font-medium px-8 py-2 rounded-full text-lg text-white ' >{props.tag}</button>
                <button style={{backgroundColor:props.color}}  className=' font-medium px-3 py-2 rounded-full text-lg text-white'><MoveRight size={30} strokeWidth={5} /></button>
            </div>
        </div>
      </div>
    </div>
  )
}

export default RightCardContent
