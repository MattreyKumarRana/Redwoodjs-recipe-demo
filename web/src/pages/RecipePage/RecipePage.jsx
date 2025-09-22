// import { Link, routes } from '@redwoodjs/router'

import { Metadata } from '@redwoodjs/web'

// import RecipesCell from 'src/components/RecipesCell'
import HowItWorks from 'src/components/HowItWorks'
import RecipeHero from 'src/components/RecipeHero'
import RecipesList from 'src/components/Recipelist'
import UserRecipeCard from 'src/components/UserRecipeCard'

const RecipePage = () => {
  return (
    <>
      <Metadata title="Recipe" description="Recipe page" />
      <RecipeHero />
      <HowItWorks />
      <div className="container mx-auto px-12 py-20">
        <RecipesList />
      </div>
      <UserRecipeCard />
    </>
  )
}

export default RecipePage
