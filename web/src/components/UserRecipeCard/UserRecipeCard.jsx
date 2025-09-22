import React from 'react'

import { Link, routes } from '@redwoodjs/router'
import { useQuery, gql } from '@redwoodjs/web'

const GET_USER_RECIPES_QUERY = gql`
  query UserRecipesQuery {
    userRecipes {
      id
      title
      description
      imageUrl
    }
  }
`

const UserRecipeCard = ({ recipe }) => (
  <div className="group relative flex transform flex-col rounded-xl border border-green-100 bg-white p-6 shadow-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl">
    {/* Image or Placeholder */}
    {recipe.imageUrl ? (
      <div className="card-shine relative">
        <img
          src={recipe.imageUrl}
          alt={recipe.title}
          className="mb-4 h-52 w-full rounded-lg object-cover transition duration-300 group-hover:opacity-90"
        />
        {/* View Button Overlay */}
        <div className="absolute inset-0 hidden items-center justify-center rounded-lg bg-black/40 group-hover:flex">
          <Link
            to={`/user-recipes/${recipe.id}`}
            className="rounded bg-white px-4 py-2 text-sm font-semibold text-green-700 shadow hover:bg-green-100"
          >
            View Recipe
          </Link>
        </div>
      </div>
    ) : (
      <div className="relative mb-4 flex h-52 w-full items-center justify-center rounded-lg bg-green-100 text-sm font-semibold italic text-green-600">
        No Image
        {/* No Image Badge */}
        <span className="absolute right-3 top-3 rounded bg-yellow-200 px-2 py-0.5 text-xs font-bold text-yellow-800 shadow">
          Missing
        </span>
      </div>
    )}

    {/* Title */}
    <h3 className="mb-2 text-xl font-bold text-green-800">{recipe.title}</h3>

    {/* Description */}
    <p className="line-clamp-1 text-sm leading-relaxed text-green-700">
      {recipe.description || 'No description provided.'}
    </p>

    {/* Edit Button */}
    <div className="mt-4">
      <Link
        to={`/user-recipes/${recipe.id}`}
        title="Edit this recipe"
        className="inline-block rounded bg-green-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-700"
      >
        ✏️ Edit
      </Link>
    </div>
  </div>
)

const UserRecipesPage = () => {
  const { data, loading, error } = useQuery(GET_USER_RECIPES_QUERY)

  if (loading)
    return (
      <div className="mt-20 text-center text-lg font-medium text-green-700">
        Loading your leafy recipes... 🌿
      </div>
    )
  if (error)
    return (
      <div className="mt-20 text-center text-lg font-semibold text-red-600">
        Error: {error.message}
      </div>
    )

  if (!data.userRecipes.length)
    return (
      <div className="mt-20 text-center text-lg font-medium text-green-500">
        No recipes yet. Go green and add your first one! 🥗
      </div>
    )

  return (
    <div className="bg-gradient-to-b from-green-50 to-white">
      <div className="mx-auto min-h-screen max-w-7xl bg-gradient-to-b from-green-50 to-white px-6 py-12 sm:px-10 lg:px-12">
        <h1 className="mb-16 text-center text-4xl font-extrabold text-green-800 drop-shadow-sm">
          Your Delicious Recipes 😋
        </h1>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {data.userRecipes.map((recipe) => (
            <UserRecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default UserRecipesPage
