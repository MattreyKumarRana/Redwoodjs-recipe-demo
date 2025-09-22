export const schema = gql`
  type UserRecipe {
    id: Int!
    title: String!
    description: String
    ingredients: String
    steps: String
    createdAt: DateTime!
    imageUrl: String
    user: User!
    userId: Int!
  }

  type Query {
    userRecipes: [UserRecipe!]! @requireAuth
    userRecipe(id: Int!): UserRecipe @requireAuth
  }

  input CreateUserRecipeInput {
    title: String!
    description: String
    ingredients: String
    steps: String
    imageUrl: String
    userID: Int
  }

  input UpdateUserRecipeInput {
    title: String
    description: String
    ingredients: String
    steps: String
    imageUrl: String
    userId: Int
  }

  type Mutation {
    createUserRecipe(input: CreateUserRecipeInput!): UserRecipe! @requireAuth
    updateUserRecipe(id: Int!, input: UpdateUserRecipeInput!): UserRecipe!
      @requireAuth
    deleteUserRecipe(id: Int!): UserRecipe! @requireAuth
  }
`
