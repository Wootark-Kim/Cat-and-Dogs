import express from "express";
import pkg from "cat-facts";
import dogFacts from "dog-facts";
const { random, all } = pkg;
dogFacts.random()
dogFacts.all

const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));

app.listen(3000, () => {
   console.log('server started');
});

app.get('/', (req, res) => {
   res.render('index')
});

app.get('/catImg', async(req, res) => {
   let response = await fetch("https://api.thecatapi.com/v1/images/search");
   let data = await response.json();
   let catImg = data[0].url;
   res.render('catImg', {catImg});
});

app.get('/catFacts', (req, res) => {
   let fact = random();
   res.render('catFacts', {fact})
});

app.get('/dogImg', async(req, res) => {
   let response = await fetch("https://dog.ceo/api/breeds/image/random");
   let data = await response.json();
   let dogImg = data.message;
   res.render('dogImg', {dogImg});
});

app.get('/dogFacts', (req, res) => {
   let fact2 = dogFacts.random();
   res.render('dogFacts', {fact2})
});