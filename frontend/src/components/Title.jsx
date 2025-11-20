import React from 'react'

const Title = ({text1,text2}) => {
  return (
    <div className='inline-flex flex-col items-center gap-2 text-center'> 
    <p className='text-gary-500 front-semibold text-lg'>{text1}{text2}</p>
    <p className='md:w-11 bg-gray-700'></p> 
    </div>
  )
}

export default Title
