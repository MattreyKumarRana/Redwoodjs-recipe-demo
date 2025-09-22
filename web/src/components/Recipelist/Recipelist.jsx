import { useState } from 'react'

import { useQuery, gql } from '@redwoodjs/web'

import FeaturedHeader from '../FeaturedHeader/FeaturedHeader'

const RECIPES_QUERY = gql`
  query RecipesQuery($limit: Int!, $offset: Int!) {
    recipes(limit: $limit, offset: $offset) {
      id
      title
      description
      imageUrl
    }
  }
`

const LIMIT = 5

const RecipesList = () => {
  const [offset, setOffset] = useState(0)
  const [allRecipes, setAllRecipes] = useState([])
  const [hasMore, setHasMore] = useState(true)

  const [search, setSearch] = useState('')

  const { loading, error, fetchMore } = useQuery(RECIPES_QUERY, {
    variables: { limit: LIMIT, offset: 0 },
    onCompleted: (data) => {
      setAllRecipes(data.recipes)
    },
  })

  const loadMore = async () => {
    const nextOffset = offset + LIMIT
    const { data } = await fetchMore({
      variables: { limit: LIMIT, offset: nextOffset },
    })

    if (data.recipes.length === 0) {
      setHasMore(false)
    } else {
      setOffset(nextOffset)
      setAllRecipes((prev) => [...prev, ...data.recipes])
    }
  }

  const filteredRecipes = allRecipes.filter((recipe) =>
    `${recipe.title} ${recipe.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  if (loading && allRecipes.length === 0) return <div>Loading...</div>
  if (error) return <div style={{ color: 'red' }}>Error: {error.message}</div>
  if (allRecipes.length === 0) return <div>No Recipes Yet.</div>

  return (
    <>
      <FeaturedHeader />
      <div className="mx-auto max-w-7xl p-4">
        {/* Search input */}
        <div className="mb-12 text-center">
          <input
            type="text"
            placeholder="Search recipes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-md rounded-md border border-green-300 px-4 py-2 text-green-700 placeholder-green-400 focus:border-green-500 focus:ring-green-300 sm:text-sm"
          />
        </div>

        <div className="grid justify-center gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredRecipes.map((recipe) => (
            <div
              key={recipe.id}
              className="flex h-[260px] w-[250px] flex-col overflow-hidden rounded-md border bg-green-50 shadow transition duration-300 hover:-translate-y-2 hover:shadow-lg"
            >
              {recipe.imageUrl ? (
                <div className="h-[140px] w-full overflow-hidden">
                  <img
                    src={recipe.imageUrl}
                    alt={recipe.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className="flex h-[140px] items-center justify-center bg-gray-200 text-gray-500">
                  No Image
                </div>
              )}
              <div className="flex flex-col justify-between px-3 py-3">
                <h2 className="truncate text-lg font-semibold text-green-700">
                  {recipe.title}
                </h2>
                <p className="mt-1 line-clamp-2 text-sm text-gray-600">
                  {recipe.description || 'No description'}
                </p>
                <a
                  href={`/recipe-detail/${recipe.id}`}
                  className="mt-2 text-sm text-green-600 hover:underline"
                >
                  View More →
                </a>
              </div>
            </div>
          ))}
        </div>

        {hasMore && (
          <div className="mt-6 flex justify-center">
            <button
              onClick={loadMore}
              className="rounded bg-green-600 px-6 py-2 font-semibold text-white transition hover:bg-green-700"
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </>
  )
}

export default RecipesList
