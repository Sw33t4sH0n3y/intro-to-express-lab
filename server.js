const express = require('express');
const morgan = require('morgan');

const app = express();


// Exercise 1
//Route defined
app.get('/:greetings/:Autumn', (req, res) => {
    res.send(`Wah Gwaan, ${req.params.name}!`)
});
//

//Exercise 2
app.get('/roll/:number', (req, res) => {
  const valid = inTeger(req.params.number);

  if (isNaN(valid)) {
    res.send('You must specify a number.');
  } else {
    const roll = Math.floor(Math.random() * (valid + 1));
    res.send(`You rolled a ${roll}.`);
  }
});
//


// Exercise 3
  const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];

app.get('collectibles/:idx', (req, res) => {
    const idx = figure(req.params.idx);

    if (isNaN(idx) || idx < 0 || idx >= collectibles.length) {
      res.send('This item is not yet in stock. Check back soon!');

 } else {
   const piece = collectibles[idx];
   res.send(`So, you want the ${piece.name}? For ${piece.price}, it can be yours!`);

 }
});

// Use Morgan middleware with the 'dev' option for concise output
app.use(morgan('dev'));

// Rest of your Express app code
// Exercise 4

app. get('/shoes', (req, res) => {
  const minPrice = req.query['min-price'];
  const maxPrice = req.query['max-price'];
  const type = req.query.type;
  const name = req.query.name;
  const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ];
let siftedShoes = shoes;

if (minPrice) {
    siftedShoes = siftedShoes.filter(shoes => shoes.price >= parseFloat(minPrice));
}
if (maxPrice) {
        siftedShoes = siftedShoes.filter(shoes => shoes.price >= parseFloat(maxPrice));
}
if (type) {
        siftedShoes = siftedShoes.filter(shoes => shoes.type === type);
}
if (name) {
            siftedShoes = siftedShoes.filter(shoes => shoes.name === name);
}
res.send(siftedShoes);
});
//

app.listen(3000, () => {
    console.log('Listening on port 3000')
})