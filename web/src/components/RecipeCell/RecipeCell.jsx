export const QUERY = gql`
  query FindRecipeQuery($id: Int!) {
    recipe: recipe(id: $id) {
      id
      title
      description
      steps
      ingredients
      imageUrl
    }
  }
`

export const Loading = () => <div>Loading...</div>

export const Empty = () => <div>Empty</div>

export const Failure = ({ error }) => (
  <div style={{ color: 'green' }}>Error: {error?.message}</div>
)

export const Success = ({ recipe }) => {
  return (
    <article className="prose prose-lg lg:prose-xl mx-auto max-w-5xl px-4 py-10">
      {/* Hero Image */}
      {recipe.imageUrl && (
        <figure className="mb-10">
          <img
            src={recipe.imageUrl}
            alt={recipe.title}
            className="h-[400px] w-full rounded-lg object-cover shadow-sm"
          />
          <figcaption className="mt-2 text-sm text-gray-500">
            A glimpse of the delicious dish
          </figcaption>
        </figure>
      )}

      {/* Title */}
      <h1 className="mb-4 text-5xl font-bold text-green-800">{recipe.title}</h1>

      {/* Description */}
      {recipe.description && (
        <p className="mb-8 text-xl text-gray-700">{recipe.description}</p>
      )}

      {/* Ingredients */}
      {recipe.ingredients && (
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-green-700">
            🧂 Ingredients
          </h2>
          <ul className="list-disc pl-5 text-gray-800">
            {recipe.ingredients.split('\n').map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Steps */}
      {recipe.steps && (
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-green-700">👨‍🍳 Steps</h2>
          <ol className="list-decimal space-y-2 pl-5 text-gray-800">
            {recipe.steps.split('\n').map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </section>
      )}

      {/* Edit Button */}
      <div className="mt-10 border-t pt-6 text-right">
        <a
          href={`/recipes/${recipe.id}/edit`}
          className="inline-block rounded-full bg-green-600 px-6 py-2 font-medium text-white shadow hover:bg-green-700"
        >
          ✏️ Edit Recipe
        </a>
      </div>
    </article>
  )
}
