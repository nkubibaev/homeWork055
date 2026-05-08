import type { Ingredient } from '../types.ts';

interface Props {
    ingredient: Ingredient;
    count: number;
    Add: () => void;
    RemoveOne: () => void;
    RemoveAll: () => void;
}

const IngredientItem = ({
                            ingredient,
                            count,
                            Add,
                            RemoveOne,
                            RemoveAll,
                        }: Props) => {
    return (
        <div className="IngredientCard">
            <img src={ingredient.image} alt={ingredient.name}/>
            <h3>{ingredient.name}</h3>
            <p>Price: {ingredient.price} сом</p>
            <p>Count: {count}</p>
            <div className="Buttons">
                <button onClick={Add}>
                    Add +
                </button>

                <button onClick={RemoveOne}>
                    Delete -1
                </button>

                <button onClick={RemoveAll}>
                    Delete -all
                </button>
            </div>
        </div>
    );
};

export default IngredientItem;