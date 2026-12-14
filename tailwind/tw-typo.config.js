module.exports = {
  content: [
    "./ananas-essig.html",
    "./apfelessig.html",
    "./essig.html",
    "./kraeutermischung-essig.html",
    "./oxymel-gold-essig.html",
    "./traubenessig.html",
    "./weissdorn-essig.html",
    "./components/*.js",
    "./main.js"
],
  ...({theme:{extend:{colors:{earth:'#fbf5eb','earth-light':'#E8E2D8','earth-surface':'#FFFFFF',gold:'#c19768',sage:'#A3B19B',mocha:'#5f3c17',ash:'#2C2623'}}}}),
  plugins: [require('@tailwindcss/typography')]
};
