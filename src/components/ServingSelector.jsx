import { servingOptions } from "../data/cakes";

export default function ServingSelector({ cakeTitle, selectedServings, onSelect }) {
  return (
    <div className="serving-selector">
      <p className="serving-selector__label">Kişi sayısı</p>
      <div className="serving-selector__options" role="group" aria-label={`${cakeTitle} için kişi sayısı seç`}>
        {servingOptions.map((servings) => (
          <button
            className={`serving-selector__option${selectedServings === servings ? " is-selected" : ""}`}
            key={servings}
            type="button"
            aria-label={`${servings} kişi`}
            aria-pressed={selectedServings === servings}
            onClick={() => onSelect(servings)}
          >
            {servings}
          </button>
        ))}
      </div>
    </div>
  );
}
