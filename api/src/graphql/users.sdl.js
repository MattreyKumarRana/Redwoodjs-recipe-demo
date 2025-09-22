export const schema = gql`
  type User {
    id: String!
    email: String!
    userRecipes: [UserRecipe]!
  }
`
