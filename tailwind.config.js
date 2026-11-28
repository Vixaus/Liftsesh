const token = (name) => `rgb(var(--ls-${name}) / <alpha-value>)`

module.exports = {
    content: [
      './src/app/**/*.{js,ts,jsx,tsx,mdx}',
      './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
      './src/components/**/*.{js,ts,jsx,tsx,mdx}',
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
          roboto: ['var(--font-roboto)'],
        },
        colors: {
          ls: {
            bg: token('bg'),
            surface: token('surface'),
            raised: token('raised'),
            ink: token('ink'),
            muted: token('muted'),
            subtle: token('subtle'),
            accent: token('accent'),
            'accent-hover': token('accent-hover'),
            'accent-ink': token('accent-ink'),
            danger: token('danger'),
            success: token('success'),
            streak: token('streak'),
          },
        },
      },
    },
    plugins: [require("tailwindcss-animate")]
}
