const express = require('express');

const app = express();

app.use(express.urlencoded({ extended: true }));

let recipes = [];


app.get('/', (req, res) => {

    let html = `
    <h1>Recipe Book</h1>

    <h2>Add Recipe</h2>

    <form method="POST" action="/add">
        Recipe Name:
        <input type="text" name="name"><br><br>

        Ingredients:
        <input type="text" name="ingredients"><br><br>

        <button type="submit">Add Recipe</button>
    </form>

    <h2>All Recipes</h2>
    `;

    recipes.forEach((recipe, index) => {
        html += `
        <hr>
        <b>Name:</b> ${recipe.name}<br>
        <b>Ingredients:</b> ${recipe.ingredients}<br><br>

        <form method="POST" action="/delete/${index}">
            <button type="submit">Delete</button>
        </form>
        `;
    });

    res.send(html);
});


app.post('/add', (req, res) => {

    const recipe = {
        name: req.body.name,
        ingredients: req.body.ingredients
    };

    recipes.push(recipe);

    res.redirect('/');
});


app.post('/delete/:id', (req, res) => {

    const id = req.params.id;

    recipes.splice(id, 1);

    res.redirect('/');
});


app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});