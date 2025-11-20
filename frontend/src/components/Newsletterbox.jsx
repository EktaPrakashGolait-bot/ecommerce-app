import React from 'react'

const Newsletterbox = () => {

   const onSubmitHandler =(event)=>{
     event.preventDefault();

   }
  return (
    <div className='text-center'>
    <p className='text-1xl font-medium text-gray-800'> Subscribe now & get 20% off</p>
      <p className='text-gray-400 mt-3'>
       an American multinational technology company, engaged in e-commerce, 
      </p>
      <form onSubmit={onSubmitHandler} className='w-full sm:w-1/2 flex item-center gap-3 mx-auto my-6 border pl-3'>
      <input className='w-full sm:flex-1 outline-none text-black-500' type="email" placeholder='Enter your Email' required/> 
      <button type='Submit' className=' bg-green-500 hover:bg-green-600 text-white text-semibold px-4 py-2 rounded'>SubsCribe</button>
      </form>
    </div>
  )
}

export default Newsletterbox
