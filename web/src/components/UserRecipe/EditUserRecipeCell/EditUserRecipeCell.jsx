import { navigate, routes } from '@redwoodjs/router'

import { useMutation } from '@redwoodjs/web'
import { toast } from '@redwoodjs/web/toast'

import UserRecipeForm from 'src/components/UserRecipe/UserRecipeForm'

export const QUERY = gql`
  query EditUserRecipeById($id: Int!) {
    userRecipe: userRecipe(id: $id) {
      id
      title
      description
      ingredients
      steps
      createdAt
      userId
    }
  }
`

const UPDATE_USER_RECIPE_MUTATION = gql`
  mutation UpdateUserRecipeMutation($id: Int!, $input: UpdateUserRecipeInput!) {
    updateUserRecipe(id: $id, input: $input) {
      id
      title
      description
      ingredients
      steps
      createdAt
      userId
    }
  }
`

export const Loading = () => <div>Loading...</div>

export const Failure = ({ error }) => (
  <div className="rw-cell-error">{error?.message}</div>
)

export const Success = ({ userRecipe }) => {
  const [updateUserRecipe, { loading, error }] = useMutation(
    UPDATE_USER_RECIPE_MUTATION,
    {
      onCompleted: () => {
        toast.success('UserRecipe updated')
        navigate(routes.userRecipes())
      },
      onError: (error) => {
        toast.error(error.message)
      },
    }
  )

  const onSave = (input, id) => {
    updateUserRecipe({ variables: { id, input } })
  }

  return (
    <div className="rw-segment">
      <header className="rw-segment-header">
        <h2 className="rw-heading rw-heading-secondary">
          Edit UserRecipe {userRecipe?.id}
        </h2>
      </header>
      <div className="rw-segment-main">
        <UserRecipeForm
          userRecipe={userRecipe}
          onSave={onSave}
          error={error}
          loading={loading}
        />
      </div>
    </div>
  )
}
