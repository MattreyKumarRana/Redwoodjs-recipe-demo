import { Link, routes } from '@redwoodjs/router'

import UserRecipes from 'src/components/UserRecipe/UserRecipes'

export const QUERY = gql`
  query FindUserRecipes {
    userRecipes {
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

export const Empty = () => {
  return (
    <div className="rw-text-center">
      No userRecipes yet.{' '}
      <Link to={routes.newUserRecipe()} className="rw-link">
        Create one?
      </Link>
    </div>
  )
}

export const Failure = ({ error }) => (
  <div className="rw-cell-error">{error?.message}</div>
)

export const Success = ({ userRecipes }) => {
  return <UserRecipes userRecipes={userRecipes} />
}
