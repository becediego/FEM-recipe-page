export default function NutritionTable() {
  const rows = [
    { label: 'Calories', value: '277kcal' },
    { label: 'Carbs',    value: '0g'      },
    { label: 'Protein',  value: '20g'     },
    { label: 'Fat',      value: '22g'     },
  ]

  return (
    <section aria-label="Nutrition">
      <h2 className="section-heading">Nutrition</h2>
      <p className="nutrition__description">
        The table below shows nutritional values per serving without the additional fillings.
      </p>
      <table className="nutrition-table">
        <tbody>
          {rows.map(({ label, value }) => (
            <tr key={label}>
              <td>{label}</td>
              <td className="nutrition-table__value">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
