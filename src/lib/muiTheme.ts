'use client'
import { createTheme } from '@mui/material/styles'

// Mirrors the --ls-* tokens in globals.css so MUI widgets and Tailwind markup share one palette.
export const ls = {
   bg: '#111827',
   surface: '#182132',
   raised: '#202b40',
   menu: '#1c2639',
   line: 'rgba(255, 255, 255, 0.08)',
   lineStrong: 'rgba(255, 255, 255, 0.14)',
   ink: '#ecf0f6',
   muted: '#a0adc0',
   subtle: '#7c8aa0',
   accent: '#2563eb',
   accentHover: '#1d4ed8',
   accentInk: '#60a5fa',
   danger: '#f87171',
   success: '#34d399',
   streak: '#fb923c',
}

// Shared look for every x-charts LineChart: quiet axes, faint grid, readable ticks.
export const chartSx = {
   width: '100%',
   height: '100%',
   '& .MuiChartsAxis-line': { stroke: `${ls.line} !important` },
   '& .MuiChartsAxis-tick': { stroke: `${ls.line} !important` },
   '& .MuiChartsAxis-tickLabel': { fill: `${ls.subtle} !important`, fontSize: '12px' },
   '& .MuiChartsGrid-line': { stroke: 'rgba(255, 255, 255, 0.05) !important' },
   '& .MuiChartsLegend-root': { color: `${ls.muted} !important`, fontSize: '13px' },
   '& .MuiChartsLine-root': { strokeWidth: 2.5 },
}

export const chartColors = { primary: ls.accentInk, secondary: ls.success }

export const muiTheme = createTheme({
   // Match Tailwind's breakpoints so `sx={{ md: … }}` and `md:` classes switch together
   breakpoints: {
      values: { xs: 0, sm: 640, md: 768, lg: 1024, xl: 1280 },
   },
   palette: {
      mode: 'dark',
      primary: { main: ls.accent, light: ls.accentInk, dark: ls.accentHover, contrastText: '#fff' },
      error: { main: ls.danger },
      success: { main: ls.success },
      warning: { main: ls.streak },
      background: { default: ls.bg, paper: ls.surface },
      text: { primary: ls.ink, secondary: ls.muted, disabled: ls.subtle },
      divider: ls.line,
   },
   shape: { borderRadius: 12 },
   typography: {
      fontFamily: 'var(--font-roboto), system-ui, sans-serif',
      button: { textTransform: 'none', fontWeight: 600, letterSpacing: 0 },
   },
   components: {
      MuiButton: {
         defaultProps: { disableElevation: true },
         styleOverrides: {
            root: { borderRadius: 12, minHeight: 44, paddingInline: 20, fontSize: 15 },
         },
      },
      MuiPaper: {
         styleOverrides: { root: { backgroundImage: 'none' } },
      },
      MuiPopover: {
         styleOverrides: {
            paper: {
               backgroundColor: ls.menu,
               border: `1px solid ${ls.line}`,
               borderRadius: 12,
               boxShadow: '0 16px 40px -12px rgba(0, 0, 0, 0.6)',
            },
         },
      },
      MuiMenuItem: {
         styleOverrides: {
            root: {
               fontSize: 14,
               minHeight: 40,
               borderRadius: 8,
               margin: '2px 6px',
               '&.Mui-selected': { backgroundColor: 'rgba(37, 99, 235, 0.18)', color: ls.ink },
               '&.Mui-selected:hover': { backgroundColor: 'rgba(37, 99, 235, 0.26)' },
            },
         },
      },
      MuiOutlinedInput: {
         styleOverrides: {
            root: {
               backgroundColor: 'rgba(255, 255, 255, 0.04)',
               borderRadius: 12,
               transition: 'background-color 150ms ease',
               '& .MuiOutlinedInput-notchedOutline': { borderColor: ls.lineStrong },
               '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255, 255, 255, 0.24)' },
               '&.Mui-focused': { backgroundColor: 'rgba(255, 255, 255, 0.06)' },
               '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: ls.accentInk, borderWidth: 1.5 },
               '&.Mui-error .MuiOutlinedInput-notchedOutline': { borderColor: ls.danger },
            },
            input: {
               '&::placeholder': { color: ls.subtle, opacity: 1 },
            },
         },
      },
      MuiFormHelperText: {
         styleOverrides: { root: { marginInline: 2, fontSize: 12.5 } },
      },
      MuiSkeleton: {
         styleOverrides: { root: { backgroundColor: 'rgba(255, 255, 255, 0.06)' } },
      },
      MuiCircularProgress: {
         defaultProps: { size: 32, thickness: 4 },
         styleOverrides: { root: { color: ls.accentInk } },
      },
      MuiTooltip: {
         styleOverrides: {
            tooltip: { backgroundColor: '#0b1120', border: `1px solid ${ls.line}`, fontSize: 12, padding: '6px 10px' },
         },
      },
      MuiAutocomplete: {
         styleOverrides: {
            paper: { backgroundColor: ls.menu, border: `1px solid ${ls.line}`, borderRadius: 12, marginTop: 6 },
            option: { fontSize: 14, borderRadius: 8, margin: '2px 6px' },
            noOptions: { color: ls.muted, fontSize: 14 },
         },
      },
   },
})
