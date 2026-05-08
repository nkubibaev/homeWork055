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

    const basePrice = 30

    const addIngredient = (name: string) => {
        setIngredients(prevState =>
            prevState.map(item =>
                item.name === name
                    ? { ...item, count: item.count + 1 }
                    : item
            )
        );
    };

    const removeOneIngredient = (name: string) => {
        setIngredients(prevState =>
            prevState.map(item =>
                item.name === name && item.count > 0
                    ? { ...item, count: item.count - 1 }
                    : item
            )
        );
    };

    const removeAllIngredients = (name: string) => {
        setIngredients(prevState =>
            prevState.map(item =>
                item.name === name
                    ? { ...item, count: 0 }
                    : item
            )
        );
    };

    const getTotalPrice = () => {
        return ingredients.reduce((acc, item) => {
            const currentIngredient = INGREDIENTS.find(
                ingredient => ingredient.name === item.name
            );

            return currentIngredient
                ? acc + currentIngredient.price * item.count
                : acc;
        }, basePrice);
    };
    return (
        <div className="container">
            <Ingredients
                ingredients={INGREDIENTS}
                currentIngredients={ingredients}
                Add={addIngredient}
                RemoveOne={removeOneIngredient}
                RemoveAll={removeAllIngredients}
            />
            <div className="burgerWrapper">
                <h2>Burger</h2>
                <Burger ingredients={ingredients} />
                <div className="price">
                    Price: {getTotalPrice()} сом</div>
            </div>

        </div>
    );
};

export default App
