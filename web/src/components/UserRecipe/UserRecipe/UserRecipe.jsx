import { Link, routes, navigate } from '@redwoodjs/router'
import { useMutation } from '@redwoodjs/web'

import { toast } from '@redwoodjs/web/toast'

import { timeTag } from 'src/lib/formatters'

const DELETE_USER_RECIPE_MUTATION = gql`
  mutation DeleteUserRecipeMutation($id: Int!) {
    deleteUserRecipe(id: $id) {
      id
    }
  }
`

const UserRecipe = ({ userRecipe }) => {
  const [deleteUserRecipe] = useMutation(DELETE_USER_RECIPE_MUTATION, {
    onCompleted: () => {
      toast.success('UserRecipe deleted')
      navigate(routes.userRecipes())
    },
    onError: (error) => {
      toast.error(error.message)
    },
  })

  const onDeleteClick = (id) => {
    if (confirm('Are you sure you want to delete userRecipe ' + id + '?')) {
      deleteUserRecipe({ variables: { id } })
    }
  }

  return (
    <>
      <div className="rw-segment">
        <header className="rw-segment-header">
          <h2 className="rw-heading rw-heading-secondary">
            UserRecipe {userRecipe.id} Detail
          </h2>
        </header>
        <table className="rw-table">
          <tbody>
            <tr>
              <th>Id</th>
              <td>{userRecipe.id}</td>
            </tr>
            <tr>
              <th>Title</th>
              <td>{userRecipe.title}</td>
            </tr>
            <tr>
              <th>Description</th>
              <td>{userRecipe.description}</td>
            </tr>
            <tr>
              <th>Ingredients</th>
              <td>{userRecipe.ingredients}</td>
            </tr>
            <tr>
              <th>Steps</th>
              <td>{userRecipe.steps}</td>
            </tr>
            <tr>
              <th>Created at</th>
              <td>{timeTag(userRecipe.createdAt)}</td>
            </tr>
            <tr>
              <th>User id</th>
              <td>{userRecipe.userId}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <nav className="rw-button-group">
        <Link
          to={routes.editUserRecipe({ id: userRecipe.id })}
          className="rw-button rw-button-blue"
        >
          Edit
        </Link>
        <button
          type="button"
          className="rw-button rw-button-red"
          onClick={() => onDeleteClick(userRecipe.id)}
        >
          Delete
        </button>
      </nav>
    </>
  )
}

export default UserRecipe
