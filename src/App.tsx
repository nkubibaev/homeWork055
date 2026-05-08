import './App.css'
import Burger from "./components/burger/Burger.tsx";
import {useState} from "react";
import type {Ingredient, IngredientState} from "./types.ts";
import meatImage from "./assets/photo-meat.jpg";
import cheeseImage from "./assets/photo-cheese.jpg";
import baconImage from "./assets/photo-bacon.jpg";
import saladImage from "./assets/photo-salad.jpg";
import Ingredients from "./components/Ingredients.tsx";

const INGREDIENTS: Ingredient[] = [
    { name: 'Salad', price: 10, image: saladImage },
    { name: 'Cheese', price: 50, image: cheeseImage },
    { name: 'Meat', price: 80, image: meatImage },
    { name: 'Bacon', price: 60, image: baconImage }
];

const App = () => {
    const [ingredients, setIngredients] = useState<IngredientState[]>([
        { name: 'Salad', count: 0 },
        { name: 'Cheese', count: 0 },
        { name: 'Meat', count: 0 },
        { name: 'Bacon', count: 0 },
    ]);

    return (
        <div className="container">
            <Ingredients
                ingredients={INGREDIENTS}
                currentIngredients={ingredients}
            />
            <Burger ingredients={ingredients} />
        </div>
    );
};

export default App
