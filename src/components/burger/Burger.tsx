import './Burger.css';
import type { IngredientState } from '../../types';
import type { JSX } from "react";


interface Props {
    ingredients: IngredientState[];
}

const Burger = ({ ingredients }: Props) => {
    const renderIngredients = () => {
        const result: JSX.Element[] = [];
        ingredients.forEach(item => {
            for (let i = 0; i < item.count; i++) {
                result.push(
                    <div
                        key={item.name + i}
                        className={item.name}
                    ></div>
                );
            }
        });

        if (result.length === 0) {
            return <p>Add ingredients</p>;
        }

        return result;
    };

    return (
        <div className="Burger">
            <div className="BreadTop">
                <div className="Seeds1"></div>
                <div className="Seeds2"></div>
            </div>
            {renderIngredients()}
            <div className="BreadBottom"></div>
        </div>
    );
};

export default Burger;