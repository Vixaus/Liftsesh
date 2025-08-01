export const hoverMui = (colorHover: React.ReactNode, colorActive: React.ReactNode) => ({
   transition: 'all 0.2s ease-in-out',
  '&:hover, .group:hover &, &:focus, .group:focus': {
    backgroundColor: colorHover,
  },
  '&:active, .group:active &': {
    backgroundColor: colorActive,
  },
})
