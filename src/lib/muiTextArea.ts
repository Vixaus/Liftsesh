export const muiTextArea = {
    '& .MuiOutlinedInput-root': {
        'fieldset': {
            borderColor: 'rgba(255, 255, 255, 0.2)',
            borderWidth: '1px',
        },
        '&:hover fieldset': {
            borderColor: 'rgba(66, 165, 245, 0.5)',
            borderWidth: '1px',
        },
        '&.Mui-focused fieldset': {
            borderColor: '#42a5f5',
            borderWidth: '2px',
        },
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(10px)',
        borderRadius: '0.75rem',
        transition: 'all 0.2s ease-out',
    },
    '& .MuiInputBase-input': {
        color: 'white',
        fontSize: {
         xs: '0.9rem',
         md: '1.1rem'
      },
      '&::placeholder': {
         color: 'rgba(255, 255, 255, 0.6)',
         opacity: 1,
      }
    },
    '& .MuiInputLabel-root': {
        color: 'rgba(255, 255, 255, 0.7)',
        '&.Mui-focused': {
            color: '#42a5f5',
        }
    },
    '& .MuiFormHelperText-root': {
        color: 'rgba(255, 255, 255, 0.6)',
        fontSize: '0.8rem',
    }
}
