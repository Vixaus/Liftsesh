import { grey } from '@mui/material/colors';

type Shade = 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900;

export const hoverScaleMui = (shadeHover: Shade, shadeActive: Shade) => ({
   transition: 'all 0.2s ease-in-out',
  '&:hover, .group:hover &, &:focus, .group:focus': {
    backgroundColor: grey[shadeHover],
  },
  '&:active, .group:active &': {
    backgroundColor: grey[shadeActive]
  },
})
