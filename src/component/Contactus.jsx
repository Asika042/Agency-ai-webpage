import React, { useState } from 'react'
import Title from './Title'
import assets from '../assets/assets'
import toast from 'react-hot-toast'
import { motion } from 'motion/react'
const Contactus = () => {

    const onSubmit = async (event)=>{
         event.preventDefault();
   
    const formData = new FormData(event.target);

    formData.append("access_key", "958e7859-4ad5-4b28-bcfc-346e06cb7624");

    try {
        
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      toast.success("Form Submitted Successfully")
      event.target.reset();
    } else {
     toast.error(data.message)
    }
        
    } catch (error) {
            toast.error(error.message)
        
    }

    }



  return (
    <motion.div 
    initial = 'hidden'
    whileInView='visible'
    viewport={{once:true}}
    transition={{staggerChildren: 0.2}}
    
    id='contact-us' className='flex flex-col items-center gap-7 pt-30 px-4 sm:px-12 lg:px-24 xl:px-40 text-gray-700 dark:text-white'>
        <Title title='Reach out to us' desc='From strategy to execution, we craft digital solutions that move your business forward.' />
      <motion.form 
      
       initial = {{opacity: 0, y: 30}}
        whileInView={{opacity:1, y:0}}
        transition={{duration: 0.5, delay:0.4}}
        viewport={{once:true}}
      
      onSubmit={onSubmit} className='grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full'>
         <div>
            <p className='mb-2 text-sm font-medium'>Your name</p>
            <div className='flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600'>
                <img  src={assets.person_icon} alt="person icon" />
                <input className='w-full p-3 text-sm outline-none' name='name' type="text" placeholder='Enter your name' required/>
            </div>
         </div>

         <div>
            <p className='mb-2 text-sm font-medium'>Email id</p>
            <div className='flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600'>
                <img  src={assets.email_icon} alt="email icon" />
                <input className='w-full p-3 text-sm outline-none' name='email' type="text" placeholder='Enter your email' required/>
            </div>
         </div>
         <div className='sm:col-span-2'>
            <p className='mb-2 text-sm font-medium'>Message</p>
            <textarea rows={8} placeholder='Enter your message' name='message' required
                                            className='w-full p-3 text-sm outline-none rounded-lg border border-gray-300 dark:border-gray-600 '/>
         </div>
         <button type='submit' className='w-max mb-3 flex gap-2 bg-primary text-white text-sm px-10 py-3 rounded-full cursor-pointer hover:scale-103 transition-all'>
            Submit <img src={assets.arrow_icon} alt="arrow icon" className='w-4' />
         </button>
      </motion.form>
    </motion.div>
  )
}

export default Contactus
