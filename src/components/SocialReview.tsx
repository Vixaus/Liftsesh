import Image from 'next/image'

const SocialReview = ({pfp, name, review}: {pfp: any, name: string, review: string}) => {
  return (
   <figure className='w-[300px] md:w-[360px] h-[176px] md:h-[188px] flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-200 hover:bg-white/[0.05]'>
      <blockquote className='text-[15px] md:text-base leading-relaxed text-white/85 whitespace-normal'>{review}</blockquote>
      <figcaption className='flex items-center gap-3'>
         <Image src={pfp} alt='' width={36} height={36} className='size-9 rounded-full object-cover' />
         <span className='text-sm text-white/60'>{name}</span>
      </figcaption>
   </figure>
  )
}

export default SocialReview
