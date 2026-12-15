import React from 'react';

/**
 * Subcategory chips for a category page.
 *
 * "الكل" clears the filter; picking a chip narrows the grid to that
 * subcategory. Rendered only when the category actually has subcategories, so
 * a category without them looks exactly as it did before.
 */
export default function SubCategoryChips({ subCategories, selected, onSelect, disabled }) {
  if (!subCategories || subCategories.length === 0) return null;

  return (
    <div className="subcategory-chips" role="group" aria-label="Subcategories">
      <button
        type="button"
        className={`chip ${selected === '' ? 'chip-active' : ''}`}
        aria-pressed={selected === ''}
        disabled={disabled}
        onClick={() => onSelect('')}
      >
        الكل
      </button>
      {subCategories.map((subCategory) => (
        <button
          key={subCategory._id}
          type="button"
          className={`chip ${selected === subCategory._id ? 'chip-active' : ''}`}
          aria-pressed={selected === subCategory._id}
          disabled={disabled}
          onClick={() => onSelect(subCategory._id)}
        >
          {subCategory.name}
        </button>
      ))}
    </div>
  );
}
