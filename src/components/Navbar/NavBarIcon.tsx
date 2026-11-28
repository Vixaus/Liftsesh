// React
import React from 'react'

interface Template{
    Icon: React.ElementType
    TextIcon?: string
    active?: boolean
}

const NavBarIcon = ({Icon, TextIcon, active = false} : Template) => {

  const ComponentIcon = Icon

  return (
    <span className={`group flex flex-col items-center justify-center gap-1 w-14 py-2 rounded-xl transition-colors duration-150
                      ${active ? 'bg-ls-accent/15 text-white' : 'text-ls-muted hover:bg-white/[0.06] hover:text-ls-ink'}`}>
      <ComponentIcon sx={{ fontSize: { xs: 24, md: 24 } }} className={active ? 'text-ls-accent-ink' : ''}/>
      {TextIcon && <span className='text-[11px] font-medium leading-none'>{TextIcon}</span>}
    </span>
  )
}

export default NavBarIcon
