import React from 'react'
import Title from './Title'
import assets from '../assets/assets'
import { motion } from 'motion/react'

const Work = () => {

    const workData = [

        {
            title: 'Mobile App Marketing',
            description: 'We turn bold ideas  into powerful digital solutions tha connect, engage...',
            image: assets.work_mobile_app
        },

        {
            title: 'Dashboard Management',
            description: 'We help you execute your plans and deliver results...',
            image: assets.work_dashboard_management
        },
        {
            title: 'Fitness App Promotion',
            description: 'We help you create a marketing strategy that drives results...',
            image: assets.work_fitness_app
        },
    ]



  return (
    <motion.div
     initial = "hidden"
     whileInView="visible"
     transition={{staggerChildren: 0.2}}
     viewport={{once:true}}
    
    id='our-work' className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 dark:text-white text-gray-700'>
      <Title title='Our latest work'  desc='Browse our portfolio of innovative  digital projects that showcase creativity, performance and results' />
      <motion.div 
     initial = {{opacity: 0, y: 30}}
     whileInView={{opacity:1, y:0}}
    transition={{duration: 0.5, delay: .2}}
     viewport={{once:true}}
      
      className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
        {workData.map((work, index)=>(
            <div key={index} className='hover:scale-102 duration-500 transition-all cursor-pointer'>
                <img src={work.image} alt="work image" className='w-full rounded-xl' />
                <h3 className='mt-3 mb-2 text-lg font-semibold'>{work.title}</h3>
                <p className='text-sm opacity-60 w-5/6'>{work.description}</p>
                
            </div>
        ))}
      </motion.div>
    </motion.div>
  )
}

export default Work
