export const QUERY = gql`
  query RecipesQuery($limit: Int!, $offset: Int!) {
    recipes(limit: $limit, offset: $offset) {
      id
      title
      description
      imageUrl
    }
  }
`

export const Loading = () => <div>Loading...</div>

export const Empty = () => <div>Empty</div>

export const Failure = ({ error }) => (
  <div style={{ color: 'red' }}>Error: {error?.message}</div>
)

export const Success = ({ recipes }) => {
  return (
    <div className="grid justify-center gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-5">
      {recipes.map((recipe) => (
        <div
          key={recipe.id}
          className="flex h-[250px] w-[250px] flex-col overflow-hidden border bg-gray-100 transition-transform duration-300 hover:-translate-y-2 hover:opacity-80"
        >
          {recipe.imageUrl && (
            <div className="h-[150px] w-full overflow-hidden">
              <img
                src={recipe.imageUrl}
                alt={recipe.title}
                className="h-full w-full"
              />
            </div>
          )}

          <div className="flex flex-col justify-between px-2 py-3">
            <h2 className="mb-2 text-xl font-bold text-green-700">
              {recipe.title}
            </h2>

            <a
              href={`/recipe-detail/${recipe.id}`}
              className="mt-2 self-start text-green-600 hover:underline"
            >
              View More →
            </a>
          </div>
        </div>
      ))}
    </div>
  )
}
