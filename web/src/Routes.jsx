// In this file, all Page components from 'src/pages` are auto-imported. Nested
// directories are supported, and should be uppercase. Each subdirectory will be
// prepended onto the component name.
//
// Examples:
//
// 'src/pages/HomePage/HomePage.js'         -> HomePage
// 'src/pages/Admin/BooksPage/BooksPage.js' -> AdminBooksPage
import { Router, Route, Set } from '@redwoodjs/router'

import ScaffoldLayout from 'src/layouts/ScaffoldLayout'
import RecipeLayout from './layouts/RecipeLayout/RecipeLayout'

import { useAuth } from './auth'

const Routes = () => {
  return (
    <Router useAuth={useAuth}>
      <Set wrap={ScaffoldLayout} title="UserRecipes" titleTo="userRecipes" buttonLabel="New UserRecipe" buttonTo="newUserRecipe">
        <Route path="/user-recipes/new" page={UserRecipeNewUserRecipePage} name="newUserRecipe" />
        <Route path="/user-recipes/{id:Int}/edit" page={UserRecipeEditUserRecipePage} name="editUserRecipe" />
        <Route path="/user-recipes/{id:Int}" page={UserRecipeUserRecipePage} name="userRecipe" />
        <Route path="/user-recipes" page={UserRecipeUserRecipesPage} name="userRecipes" />
      </Set>
      <Route path="/login" page={LoginPage} name="login" />
      <Route path="/signup" page={SignupPage} name="signup" />
      <Route path="/forgot-password" page={ForgotPasswordPage} name="forgotPassword" />
      <Route path="/reset-password" page={ResetPasswordPage} name="resetPassword" />
      <Set wrap={ScaffoldLayout} title="Recipes" titleTo="recipes" buttonLabel="New Recipe" buttonTo="newRecipe">
        <Route path="/recipes/new" page={RecipeNewRecipePage} name="newRecipe" />
        <Route path="/recipes/{id:Int}/edit" page={RecipeEditRecipePage} name="editRecipe" />
        <Route path="/recipes/{id:Int}" page={RecipeRecipePage} name="recipe" />
        <Route path="/recipes" page={RecipeRecipesPage} name="recipes" />
      </Set>
      <Set wrap={RecipeLayout}>
        <Route path="/about" page={AboutPage} name="about" />
        <Route path="/" page={RecipePage} name="recipeHome" />
        <Route path="/recipe-detail/{id:Int}" page={SingleRecipePage} name="singleRecipe" />
      </Set>
      <Route notfound page={NotFoundPage} />
    </Router>
  )
}

export default Routes
