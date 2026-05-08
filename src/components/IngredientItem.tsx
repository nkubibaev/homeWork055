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
        <div className="ingredientCard">
            <div className="ingredientInfo" onClick={Add}>
                <img src={ingredient.image} alt={ingredient.name}/>
                <div className="ingredientName">
                    {ingredient.name}<small> {ingredient.price}сом</small>
                </div>
            </div>

            <div className="count">
                x{count}
            </div>

            <div className="buttons">
                <button className="counter" onClick={RemoveOne}>
                    -1
                </button>
                <button className="counter" onClick={RemoveAll}>
                    <i className="bi bi-trash"></i> all
                </button>
            </div>
        </div>
    );
};

export default IngredientItem;