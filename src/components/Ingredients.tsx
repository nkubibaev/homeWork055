import IngredientItem from './IngredientItem.tsx';
import type { Ingredient, IngredientState } from '../types.ts';

interface Props {
    ingredients: Ingredient[];
    currentIngredients: IngredientState[];
    Add: (name: string) => void;
    RemoveOne: (name: string) => void;
    RemoveAll: (name: string) => void;
}

const Ingredients = ({
                         ingredients,
                         currentIngredients,
                         Add,
                         RemoveOne,
                         RemoveAll,
                     }: Props) => {
    return (
        <div className="ingredientsWrapper">
            <h2>Ingredients</h2>

            {ingredients.map(ingredient => {
                const currentIngredient = currentIngredients.find(
                    item => item.name === ingredient.name
                );

                return (
                    <IngredientItem
                        key={ingredient.name}
                        ingredient={ingredient}
                        count={currentIngredient?.count || 0}
                        Add={() => Add(ingredient.name)}
                        RemoveOne={() => RemoveOne(ingredient.name)}
                        RemoveAll={() => RemoveAll(ingredient.name)}
                    />
                );
            })}
        </div>
    );
};

export default Ingredients;