import React from 'react';
import LeftPage1Content from './LeftPage1Content';
import RightPage1Content from './RightPage1Content';
const Page1Content = (props) => {
  return (
    <div className='pb-10 px-18 h-[90vh]  flex justify-between items-center gap-10'>
      <LeftPage1Content />
      <RightPage1Content users={props.users}/>
    </div>
  )
}

export default Page1Content
