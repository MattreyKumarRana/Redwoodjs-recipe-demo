import { Link, routes } from '@redwoodjs/router'
import { Metadata } from '@redwoodjs/web'
import RecipeCell from 'src/components/RecipeCell'

const SingleRecipePage = ({ id }) => {
  return (
    <>
      <Metadata title="SingleRecipe" description="SingleRecipe page" />
      <div className="bg-gray-100 p-16">
        <RecipeCell id={parseInt(id)} />
      </div>
    </>
  )
}

export default SingleRecipePage
