import UserRecipe from 'src/components/UserRecipe/UserRecipe'

export const QUERY = gql`
  query FindUserRecipeById($id: Int!) {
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

export const Loading = () => <div>Loading...</div>

export const Empty = () => <div>UserRecipe not found</div>

export const Failure = ({ error }) => (
  <div className="rw-cell-error">{error?.message}</div>
)

export const Success = ({ userRecipe }) => {
  return <UserRecipe userRecipe={userRecipe} />
}
