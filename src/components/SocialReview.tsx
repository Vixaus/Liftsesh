import Image from 'next/image'

const SocialReview = ({pfp, name, review}: {pfp: any, name: string, review: string}) => {
  return (
   <div className='relative hover:bg-gray-800 transition-all duration-300 w-[400px] h-[200px] bg-gray-900 rounded-xl flex flex-col p-6 border border-white/10'>
      <span className='md:text-xl text-white text-base'>{review}</span>
      <div className='absolute bottom-3 left-3 flex items-center gap-2'>
         <div className='size-12 rounded-full overflow-hidden'>
            <Image placeholder='blur' src={pfp} alt='logo' width={100} height={100} className='object-cover' />
         </div>
         <span className='md:text-xl text-white/80 text-base'>{name}</span>
      </div>
   </div>
  )
}

export default SocialReview