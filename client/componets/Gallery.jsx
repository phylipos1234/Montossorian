import React from 'react'
import Image from 'next/image';

function Gallery() {
  return (
    <div className='flex flex-col items-center w-full mt-20 pb-12 mb-12 px-4 sm:px-6 lg:px-10'>
    <h1 className='text-3xl sm:text-4xl lg:text-5xl font-bold text-[#025D8F]'>Gallery</h1>
    <h3 className='text-2xl sm:text-3xl lg:text-5xl mt-5 pt-5 font-bold font-Poppins opacity-100 text-[#025D8F]'>
      Montessorian School Photo Gallery
    </h3>
  
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 w-full mt-10 gap-4 sm:gap-5 px-4 sm:px-6 lg:px-20'>
  {/* Image 1 */}
  <div className='relative aspect-w-1 aspect-h-1'>
    <img src="/Images/IMG_20240708_155506_306.jpg" alt="Description of image"
      className='w-full h-full object-cover border border-transparent hover:border-[10px] hover:border-blue-500 transition duration-300 ease-in-out' />
    <div className='absolute inset-0 bg-black opacity-0 hover:opacity-50 transition-opacity duration-300 ease-in-out'></div>
  </div>

  {/* Image 2 */}
  <div className='relative aspect-w-1 aspect-h-1'>
    <img src="/Images/IMG_20240708_155506_342.jpg" alt="Description of image"
      className='w-full h-full object-cover border border-transparent hover:border-[10px] hover:border-blue-500 transition duration-300 ease-in-out' />
    <div className='absolute inset-0 bg-black opacity-0 hover:opacity-50 transition-opacity duration-300 ease-in-out'></div>
  </div>

  {/* Image 3 */}
  <div className='relative aspect-w-1 aspect-h-1'>
    <img src="/Images/IMG_20240708_155506_376.jpg" alt="Description of image"
      className='w-full h-full object-cover border border-transparent hover:border-[10px] hover:border-blue-500 transition duration-300 ease-in-out' />
    <div className='absolute inset-0 bg-black opacity-0 hover:opacity-50 transition-opacity duration-300 ease-in-out'></div>
  </div>

  {/* Image 4 */}
  <div className='relative aspect-w-1 aspect-h-1'>
    <img src="/Images/IMG_20240708_155507_105.jpg" alt="Description of image"
      className='w-full h-full object-cover border border-transparent hover:border-[10px] hover:border-blue-500 transition duration-300 ease-in-out' />
    <div className='absolute inset-0 bg-black opacity-0 hover:opacity-50 transition-opacity duration-300 ease-in-out'></div>
  </div>

  {/* Image 5 */}
  <div className='relative aspect-w-1 aspect-h-1'>
    <img src="/Images/photo_2023-08-16_20-28-46.jpg" alt="Description of image"
      className='w-full h-full object-cover border border-transparent hover:border-[10px] hover:border-blue-500 transition duration-300 ease-in-out' />
    <div className='absolute inset-0 bg-black opacity-0 hover:opacity-50 transition-opacity duration-300 ease-in-out'></div>
  </div>

  {/* Image 6 */}
  <div className='relative aspect-w-1 aspect-h-1'>
    <img src="/Images/photo_2024-07-09_17-20-14.jpg" alt="Description of image"
      className='w-full h-full object-cover border border-transparent hover:border-[10px] hover:border-blue-500 transition duration-300 ease-in-out' />
    <div className='absolute inset-0 bg-black opacity-0 hover:opacity-50 transition-opacity duration-300 ease-in-out'></div>
  </div>

  {/* Image 7 */}
  <div className='relative aspect-w-1 aspect-h-1'>
    <img src="/Images/two-students.jpg" alt="Description of image"
      className='w-full h-full object-cover border border-transparent hover:border-[10px] hover:border-blue-500 transition duration-300 ease-in-out' />
    <div className='absolute inset-0 bg-black opacity-0 hover:opacity-50 transition-opacity duration-300 ease-in-out'></div>
  </div>

  {/* Image 8 */}
  <div className='relative aspect-w-1 aspect-h-1'>
    <img src="/Images/photo_2024-08-08_18-49-34 (2).jpg" alt="Description of image"
      className='w-full h-full object-cover border border-transparent hover:border-[10px] hover:border-blue-500 transition duration-300 ease-in-out' />
    <div className='absolute inset-0 bg-black opacity-0 hover:opacity-50 transition-opacity duration-300 ease-in-out'></div>
  </div>
</div>

  </div>
  

  

    
  )
}

export default Gallery