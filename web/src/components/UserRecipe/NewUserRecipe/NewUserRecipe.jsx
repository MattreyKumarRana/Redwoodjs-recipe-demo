import { navigate, routes } from '@redwoodjs/router'
import { NavLink } from '@redwoodjs/router'
import { useMutation } from '@redwoodjs/web'
import { toast } from '@redwoodjs/web/toast'

import UserRecipeForm from 'src/components/UserRecipe/UserRecipeForm'

const CREATE_USER_RECIPE_MUTATION = gql`
  mutation CreateUserRecipeMutation($input: CreateUserRecipeInput!) {
    createUserRecipe(input: $input) {
      id
    }
  }
`

const NewUserRecipe = () => {
  const [createUserRecipe, { loading, error }] = useMutation(
    CREATE_USER_RECIPE_MUTATION,
    {
      onCompleted: () => {
        toast.success('UserRecipe created')
        navigate(routes.userRecipes())
      },
      onError: (error) => {
        toast.error(error.message)
      },
    }
  )

  const onSave = (input) => {
    createUserRecipe({ variables: { input } })
  }

  return (
    <div className="rw-segment">
      <header className="mb-6 mt-8 flex items-center justify-between rounded-lg bg-gradient-to-r from-orange-100 via-yellow-50 to-orange-100 p-4 shadow-sm">
        <h2 className="text-2xl font-bold text-orange-700 drop-shadow-sm">
          New User Recipe 🍲
        </h2>
        <NavLink
          to="/"
          className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-blue-100 to-blue-200 px-4 py-2 text-sm font-medium text-blue-800 shadow-sm transition duration-300 hover:from-blue-200 hover:to-blue-300 hover:text-blue-900"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back
        </NavLink>
      </header>
      <div className="rw-segment-main">
        <UserRecipeForm onSave={onSave} loading={loading} error={error} />
      </div>
    </div>
  )
}

export default NewUserRecipe
