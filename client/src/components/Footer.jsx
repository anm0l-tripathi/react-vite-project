import React from 'react'
import { assets } from '../assets/assets'
import {motion} from 'motion/react'

const Footer = () => {
  return (
     <motion.div 
     initial={{opacity:0,y:30}}
     whileInView={{opacity:1,y:0}}
     transition={{duration:0.6}}
     
     className='px-6 md:px-16 lg:px-24 xl:px-32 mt-60 text-sm text-gray-500'>
            <motion.div 
            initial={{opacity:0,y:20}}
            whileInView={{opacity:1,y:0}}
            transition={{duration:0.6,delay:0.2}}
            
            className='flex flex-wrap justify-between items-start  gap-8 pb-6 border-borderColor border-b'>
                <div >
                    <motion.img 

                    initial={{opacity:0}}
                    whileInView={{opacity:1}}
                    transition={{duration:0.5,delay:0.3}}
                    
                    src={assets.logo} alt="logo" className='h-8 md:h-9' />
                    <motion.p 
                    initial={{opacity:0}}
                    whileInView={{opacity:1}}
                    transition={{duration:0.5,delay:0.4}}
                    
                    
                    className='max-w-80 mt-3'>
                        Premium car rental service with a selection of luxury and everyday vehicles for all your driving needs.
                       
                    </motion.p>
                    <motion.div 

                    initial={{opacity:0}}
                    whileInView={{opacity:1}}
                    transition={{duration:0.5,delay:0.5}}
                    
                    
                    className='flex items-center gap-3 mt-6'>
                        <a href="https://www.facebook.com/profile.php?id=100040474216491"><img src={assets.facebook_logo}   className="w-5 h-5" alt="" /></a>

                         <a href="https://www.instagram.com/apna_car_rental81/"><img src={assets.instagram_logo}   className="w-5 h-5" alt="" /></a>

                          <a href="#"><img src={assets.x_logo}   className="w-5 h-5" alt="" /></a>

                           <a href="#"><img src={assets.gmail_logo}   className="w-5 h-5" alt="" /></a>




                       
                    </motion.div>
                </div>
                <motion.div 

                initial={{opacity:0,y:20}}
                whileInView={{opacity:1,y:0}}
                transition={{duration:0.6,delay:0.4}}
                
                className='flex flex-wrap justify-between w-1/2 gap-8'>

                

                <div>
                <h2 className='text-base font-medium text-gray-800 upperCase'>Quick Links</h2>
                    <ul className='mt-3 flex flex-col gap-1.5 '>
                        <li><a href="/">Home</a></li>
                        <li><a href="/cars">Browse Cars</a></li>
                      
        
                        <li>
                            <a href="/my-bookings">My booking</a>
                        </li>
    
                        <li><a href="#">About Us</a></li>
                        
                    </ul>
                </div>


                <div>
                    <h2 className='text-base font-medium text-gray-800 upperCase'>Resources</h2>
                    <ul className='mt-3 flex flex-col gap-1.5 '>
                        <li><a href="#">Help Center</a></li>
                        <li><a href="#">Terms of Services</a></li>
                        <li><a href="#">Privacy Policy</a></li>
                        <li><a href="#">Insurance</a></li>
                        
                    </ul>
                </div>


                <div>
                    <h2 className='text-base font-medium text-gray-800 upperCase'>Contact</h2>
                    <ul className='mt-3 flex flex-col gap-1.5 '>
                        <li>car rental</li>
                        <li>agra uttar pradesh</li>
                        <li>+91 8850348251</li>
                        <li>apna_car_rental81@gmail.com</li>
                        
                    </ul>
                </div>
                </motion.div>

               

            
            </motion.div>
            <hr className='border-gray-300 mt-8' />
            <motion.div 

                initial={{opacity:0,y:10}}
                whileInView={{opacity:1,y:0}}
                transition={{duration:0.6,delay:0.6}}
            
            className='flex flex-col md:flex-row gap-2 items-center justify-between py-5'>
                <p>© {new Date().getFullYear()} Brand. All rights reserved.</p>
                <ul className='flex items-center gap-4'>
                    <li><a href="#">Privacy</a></li>
                    <li>|</li>
                    <li><a href="#">Terms</a></li>
                     <li>|</li>
                    <li><a href="#">Cookies</a></li>
                </ul>
            </motion.div>
        </motion.div>
  )
}

export default Footer
