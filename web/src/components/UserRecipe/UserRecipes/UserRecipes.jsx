import { Link, routes } from '@redwoodjs/router'
import { useMutation } from '@redwoodjs/web'

import { toast } from '@redwoodjs/web/toast'

import { QUERY } from 'src/components/UserRecipe/UserRecipesCell'
import { timeTag, truncate } from 'src/lib/formatters'

const DELETE_USER_RECIPE_MUTATION = gql`
  mutation DeleteUserRecipeMutation($id: Int!) {
    deleteUserRecipe(id: $id) {
      id
    }
  }
`

const UserRecipesList = ({ userRecipes }) => {
  const [deleteUserRecipe] = useMutation(DELETE_USER_RECIPE_MUTATION, {
    onCompleted: () => {
      toast.success('UserRecipe deleted')
    },
    onError: (error) => {
      toast.error(error.message)
    },
    // This refetches the query on the list page. Read more about other ways to
    // update the cache over here:
    // https://www.apollographql.com/docs/react/data/mutations/#making-all-other-cache-updates
    refetchQueries: [{ query: QUERY }],
    awaitRefetchQueries: true,
  })

  const onDeleteClick = (id) => {
    if (confirm('Are you sure you want to delete userRecipe ' + id + '?')) {
      deleteUserRecipe({ variables: { id } })
    }
  }

  return (
    <div className="rw-segment rw-table-wrapper-responsive">
      <table className="rw-table">
        <thead>
          <tr>
            <th>Id</th>
            <th>Title</th>
            <th>Description</th>
            <th>Ingredients</th>
            <th>Steps</th>
            <th>Created at</th>
            <th>User id</th>
            <th>&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          {userRecipes.map((userRecipe) => (
            <tr key={userRecipe.id}>
              <td>{truncate(userRecipe.id)}</td>
              <td>{truncate(userRecipe.title)}</td>
              <td>{truncate(userRecipe.description)}</td>
              <td>{truncate(userRecipe.ingredients)}</td>
              <td>{truncate(userRecipe.steps)}</td>
              <td>{timeTag(userRecipe.createdAt)}</td>
              <td>{truncate(userRecipe.userId)}</td>
              <td>
                <nav className="rw-table-actions">
                  <Link
                    to={routes.userRecipe({ id: userRecipe.id })}
                    title={'Show userRecipe ' + userRecipe.id + ' detail'}
                    className="rw-button rw-button-small"
                  >
                    Show
                  </Link>
                  <Link
                    to={routes.editUserRecipe({ id: userRecipe.id })}
                    title={'Edit userRecipe ' + userRecipe.id}
                    className="rw-button rw-button-small rw-button-blue"
                  >
                    Edit
                  </Link>
                  <button
                    type="button"
                    title={'Delete userRecipe ' + userRecipe.id}
                    className="rw-button rw-button-small rw-button-red"
                    onClick={() => onDeleteClick(userRecipe.id)}
                  >
                    Delete
                  </button>
                </nav>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default UserRecipesList
