const config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))'
      },
      colors: {
        primary: '#27396B',
        secondary: '#34a6bd',
        colorIcon: '#a1a3a8',
        colorIconHigh: '#424750'
      },
      boxShadow: {
        card: 'rgba(0, 0, 0, 0.24) 0px 3px 8px'
      },
      container: {
        center: true
      },
      dialog: {
        defaultProps: {
          size: 'md',
          dismiss: {},
          animate: {
            unmount: {},
            mount: {}
          },
          className: ''
        },
        valid: {
          sizes: ['xs', 'sm', 'md', 'lg', 'xl', 'xxl']
        },
        styles: {
          base: {
            backdrop: {
              display: 'grid',
              placeItems: 'place-items-center',
              position: 'fixed',
              top: 0,
              left: 0,
              width: 'w-screen',
              height: 'h-screen',
              backgroundColor: 'bg-black',
              backgroundOpacity: 'bg-opacity-60',
              backdropFilter: 'backdrop-blur-sm'
            },
            container: {
              position: 'relative',
              bg: 'bg-white',
              m: 'm-2',
              borderRadius: 'rounded-lg',
              boxShadow: 'shadow-2xl',
              color: 'text-blue-gray-500',
              fontSmoothing: 'antialiased',
              fontFamily: 'font-sans',
              fontSize: 'text-base',
              fontWeight: 'font-light',
              lineHeight: 'leading-relaxed'
            }
          },
          sizes: {
            xs: {
              width: 'w-full md:w-3/5 lg:w-2/5 2xl:w-1/4',
              minWidth:
                'min-w-[80%] md:min-w-[60%] lg:min-w-[40%] 2xl:min-w-[25%]',
              maxWidth:
                'max-w-[80%] md:max-w-[60%] lg:max-w-[40%] 2xl:max-w-[25%]'
            },
            sm: {
              width: 'w-full md:w-2/3 lg:w-2/4 2xl:w-1/3',
              minWidth:
                'min-w-[80%] md:min-w-[66.666667%] lg:min-w-[50%] 2xl:min-w-[33.333333%]',
              maxWidth:
                'max-w-[80%] md:max-w-[66.666667%] lg:max-w-[50%] 2xl:max-w-[33.333333%]'
            },
            md: {
              width: 'w-full md:w-3/4 lg:w-3/5 2xl:w-2/5',
              minWidth:
                'min-w-[90%] md:min-w-[75%] lg:min-w-[60%] 2xl:min-w-[40%]',
              maxWidth:
                'max-w-[90%] md:max-w-[75%] lg:max-w-[60%] 2xl:max-w-[40%]'
            },
            lg: {
              width: 'w-full md:w-5/6 lg:w-3/4 2xl:w-3/5',
              minWidth:
                'min-w-[90%] md:min-w-[83.333333%] lg:min-w-[75%] 2xl:min-w-[60%]',
              maxWidth:
                'max-w-[90%] md:max-w-[83.333333%] lg:max-w-[75%] 2xl:max-w-[60%]'
            },
            xl: {
              width: 'w-full md:w-5/6 2xl:w-3/4',
              minWidth: 'min-w-[95%] md:min-w-[83.333333%] 2xl:min-w-[75%]',
              maxWidth: 'max-w-[95%] md:max-w-[83.333333%] 2xl:max-w-[75%]'
            },
            xxl: {
              display: 'flex',
              flexDirection: 'flex-col',
              width: 'w-screen',
              minWidth: 'min-w-[100vw]',
              maxWidth: 'max-w-[100vw]',
              height: 'h-screen',
              minHeight: 'min-h-[100vh]',
              maxHeight: 'max-h-[100vh]',
              m: 'm-0',
              borderRadius: 'rounded-none'
            }
          }
        }
      }
    }
  },
  plugins: [
    require('@tailwindcss/forms'),
    function ({ addComponents }) {
      addComponents({
        '.dialog-backdrop': {
          display: 'grid',
          'place-items': 'center',
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
          backdropFilter: 'blur(4px)'
        },
        '.dialog-container': {
          position: 'relative',
          backgroundColor: '#ffffff',
          margin: '1rem',
          borderRadius: '0.5rem',
          boxShadow: '0 20px 25px rgba(0, 0, 0, 0.1)'
        },
        '.no-scrollbar': {
          scrollbarWidth: 'none', // Firefox
          '&::-webkit-scrollbar': {
            display: 'none' // Chrome, Safari
          }
        }
      });
    }
  ]
};
export default config;
