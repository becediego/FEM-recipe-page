import PreparationTime from './PreparationTime.jsx'
import IngredientsList from './IngredientsList.jsx'
import InstructionsList from './InstructionsList.jsx'
import NutritionTable from './NutritionTable.jsx'

export default function RecipeCard() {
  return (
    <article className="recipe-card">
      <figure className="recipe-card__hero">
        <img
          src="/assets/images/image-omelette.jpeg"
          alt="A golden omelette filled with greens, served on a white plate"
          width="616"
          height="428"
        />
      </figure>

      <div className="recipe-card__content">
        <h1 className="recipe-card__title">Simple Omelette Recipe</h1>
        <p className="recipe-card__description">
          An easy and quick dish, perfect for any meal. This classic omelette combines beaten
          eggs cooked to perfection, optionally filled with your choice of cheese, vegetables,
          or meats.
        </p>

        <PreparationTime />

        <IngredientsList />

        <hr />

        <InstructionsList />

        <hr />

        <NutritionTable />
      </div>
    </article>
  )
}
