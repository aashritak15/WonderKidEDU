import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			fontFamily: {
				sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
			},
			letterSpacing: {
				headline: '-0.02em',
			},
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				},
                // Wonder Kid EDU specific colors
                wonderkid: {
                    blue: '#5B8DB8',
                    purple: '#7E6390',
                },
                // Pastel palette (solid colors only, no gradients)
                cream: '#FFFBF5',
                sky: { DEFAULT: '#A7C7E7', ink: '#5B8DB8' },
                lavender: '#CDB4DB',
                peach: '#FFD6BA',
                mint: '#C1E1C1',
                butter: '#FFF1B5',
                ink: { DEFAULT: '#3F3D56', muted: '#6B7280' }
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				},
                'float': {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                'wave': {
                    '0%': { transform: 'translateX(0)' },
                    '50%': { transform: 'translateX(-25%)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
                'fadeIn': {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' }
                },
                'typing': {
                    '0%': { width: '0' },
                    '50%': { width: '100%' },
                    '100%': { width: '100%' }
                },
                'rise-in': {
                    '0%': { opacity: '0', transform: 'translateY(12px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                'dot-bounce': {
                    '0%, 80%, 100%': { transform: 'translateY(0)', opacity: '0.4' },
                    '40%': { transform: 'translateY(-4px)', opacity: '1' },
                },
                'blink': {
                    '0%, 100%': { borderColor: 'transparent' },
                    '50%': { borderColor: 'currentColor' }
                }
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
                'float': 'float 6s ease-in-out infinite',
                'wave': 'wave 15s linear infinite',
                'fadeIn': 'fadeIn 1s ease-in forwards',
                'rise-in': 'rise-in 0.5s ease-out both',
                'dot-bounce': 'dot-bounce 1.2s ease-in-out infinite',
                'typing': 'typing 3.5s steps(40, end), blink .75s step-end infinite'
			},
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
