// Field styling lives in the global MUI theme (src/lib/muiTheme.ts).
// This keeps the per-field size consistent wherever it is spread into `sx`.
export const muiTextArea = {
    '& .MuiInputBase-input': {
        fontSize: '15px',
    },
    '& .MuiFormHelperText-root': {
        fontSize: '12.5px',
    },
}
