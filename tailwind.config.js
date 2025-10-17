module.exports = {
    darkMode: ['class'],
    content: [
      './src/app/**/*.{js,ts,jsx,tsx,mdx}',
      './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
      './src/components/**/*.{js,ts,jsx,tsx,mdx}',
      "./node_modules/@tremor/**/*.{js,ts,jsx,tsx}",
    ],
    safelist: [
      // Width classes ที่ต้องการใช้
      'w-[50px]', 'w-[75px]', 'w-[100px]', 'w-[125px]', 'w-[150px]', 
      'w-[175px]', 'w-[200px]', 'w-[250px]', 'w-[300px]', 'w-[350px]',
      'w-[400px]', 'w-[450px]', 'w-[500px]', 'w-[600px]', 'w-[700px]',
      'w-[800px]', 'w-[900px]', 'w-[1000px]',
      // Min/Max width classes
      'min-w-[50px]', 'min-w-[75px]', 'min-w-[100px]', 'min-w-[125px]', 'min-w-[150px]',
      'min-w-[175px]', 'min-w-[200px]', 'min-w-[250px]', 'min-w-[300px]',
      'max-w-[50px]', 'max-w-[75px]', 'max-w-[100px]', 'max-w-[125px]', 'max-w-[150px]',
      'max-w-[175px]', 'max-w-[200px]', 'max-w-[250px]', 'max-w-[300px]',
    ],
    theme: {
    	extend: {
    		fontFamily: {
    			roboto: [
    				'var(--font-roboto)'
    			]
    		},
    		colors: {
    			primary: {
    				'50': '#e3f2fd',
    				'100': '#bbdefb',
    				'200': '#90caf9',
    				'300': '#64b5f6',
    				'400': '#42a5f5',
    				'500': '#2196f3',
    				'600': '#1e88e5',
    				'700': '#1976d2',
    				'800': '#1565c0',
    				'900': '#0d47a1',
    				DEFAULT: 'hsl(var(--primary))',
    				foreground: 'hsl(var(--primary-foreground))'
    			},
    			secondary: {
    				'50': '#e8f5e8',
    				'100': '#c8e6c9',
    				'200': '#a5d6a7',
    				'300': '#81c784',
    				'400': '#66bb6a',
    				'500': '#4caf50',
    				'600': '#43a047',
    				'700': '#388e3c',
    				'800': '#2e7d32',
    				'900': '#1b5e20',
    				DEFAULT: 'hsl(var(--secondary))',
    				foreground: 'hsl(var(--secondary-foreground))'
    			},
    			accent: {
    				'50': '#fff3e0',
    				'100': '#ffe0b2',
    				'200': '#ffcc80',
    				'300': '#ffb74d',
    				'400': '#ffa726',
    				'500': '#ff9800',
    				'600': '#fb8c00',
    				'700': '#f57c00',
    				'800': '#ef6c00',
    				'900': '#e65100',
    				DEFAULT: 'hsl(var(--accent))',
    				foreground: 'hsl(var(--accent-foreground))'
    			},
    			dark: {
    				'50': '#fafafa',
    				'100': '#f5f5f5',
    				'200': '#eeeeee',
    				'300': '#e0e0e0',
    				'400': '#bdbdbd',
    				'500': '#9e9e9e',
    				'600': '#757575',
    				'700': '#616161',
    				'800': '#424242',
    				'900': '#212121'
    			},
    			background: 'hsl(var(--background))',
    			foreground: 'hsl(var(--foreground))',
    			card: {
    				DEFAULT: 'hsl(var(--card))',
    				foreground: 'hsl(var(--card-foreground))'
    			},
    			popover: {
    				DEFAULT: 'hsl(var(--popover))',
    				foreground: 'hsl(var(--popover-foreground))'
    			},
    			muted: {
    				DEFAULT: 'hsl(var(--muted))',
    				foreground: 'hsl(var(--muted-foreground))'
    			},
    			destructive: {
    				DEFAULT: 'hsl(var(--destructive))',
    				foreground: 'hsl(var(--destructive-foreground))'
    			},
    			border: 'hsl(var(--border))',
    			input: 'hsl(var(--input))',
    			ring: 'hsl(var(--ring))',
    			chart: {
    				'1': 'hsl(var(--chart-1))',
    				'2': 'hsl(var(--chart-2))',
    				'3': 'hsl(var(--chart-3))',
    				'4': 'hsl(var(--chart-4))',
    				'5': 'hsl(var(--chart-5))'
    			}
    		},
    		animation: {
    			float: 'float 6s ease-in-out infinite',
    			'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
    			'bounce-slow': 'bounce 2s infinite',
    			'spin-slow': 'spin 3s linear infinite',
    			'fade-in': 'fadeIn 0.5s ease-in-out',
    			'slide-up': 'slideUp 0.3s ease-out',
    			'slide-down': 'slideDown 0.3s ease-out'
    		},
    		keyframes: {
    			float: {
    				'0%, 100%': {
    					transform: 'translateY(0px)'
    				},
    				'50%': {
    					transform: 'translateY(-10px)'
    				}
    			},
    			fadeIn: {
    				'0%': {
    					opacity: '0'
    				},
    				'100%': {
    					opacity: '1'
    				}
    			},
    			slideUp: {
    				'0%': {
    					transform: 'translateY(20px)',
    					opacity: '0'
    				},
    				'100%': {
    					transform: 'translateY(0)',
    					opacity: '1'
    				}
    			},
    			slideDown: {
    				'0%': {
    					transform: 'translateY(-20px)',
    					opacity: '0'
    				},
    				'100%': {
    					transform: 'translateY(0)',
    					opacity: '1'
    				}
    			}
    		},
    		backdropBlur: {
    			xs: '2px'
    		},
    		boxShadow: {
    			modern: '0 8px 32px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.1)',
    			glow: '0 0 20px rgba(66, 165, 245, 0.4), 0 0 40px rgba(25, 118, 210, 0.2)',
    			'glow-lg': '0 0 30px rgba(66, 165, 245, 0.6), 0 0 60px rgba(25, 118, 210, 0.3)'
    		},
    		backgroundImage: {
    			'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
    			'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
    			'gradient-primary': 'linear-gradient(135deg, #42a5f5 0%, #1976d2 100%)',
    			'gradient-secondary': 'linear-gradient(135deg, #66bb6a 0%, #388e3c 100%)',
    			'gradient-accent': 'linear-gradient(135deg, #ffa726 0%, #f57c00 100%)',
    			'gradient-dark': 'linear-gradient(135deg, #424242 0%, #212121 100%)'
    		},
    		borderRadius: {
    			lg: 'var(--radius)',
    			md: 'calc(var(--radius) - 2px)',
    			sm: 'calc(var(--radius) - 4px)'
    		}
    	}
    },
    plugins: [require("tailwindcss-animate")]
}
