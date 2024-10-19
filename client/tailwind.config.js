/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './componets/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}', 
    './app/*.{js,ts,jsx,tsx}', 
  ],
  theme: {
    extend: {
      colors: {
        'astglobalcolor0':`var(--e-global-color-astglobalcolor0)`, // Replace with your actual color value
      },
      fontFamily:{
        "Poppins":['Poppins', "sans-serif"],
        "Space":['Space Grotesk', "sans-serif"],
        "Montserrat":["Montserrat","sans-serif"],
        "Oswald":["Oswald","sans-serif"],
        "Playwrite":["Playwrite BE VLG","cursive"],
        
        
      }

    },
  },
  plugins: [],
}
