export const schema = gql`
  type Recipe {
    id: Int!
    title: String!
    description: String!
    ingredients: String!
    steps: String!
    imageUrl: String!
    createdAt: DateTime!
  }

  type Query {
    recipes(limit: Int!, offset: Int!): [Recipe!]! @requireAuth
    # recipes: [Recipe!]! @requireAuth
    recipe(id: Int!): Recipe @requireAuth
  }

  input CreateRecipeInput {
    title: String!
    description: String!
    ingredients: String!
    steps: String!
    imageUrl: String!
  }

  input UpdateRecipeInput {
    title: String
    description: String
    ingredients: String
    steps: String
    imageUrl: String
  }

  type Mutation {
    createRecipe(input: CreateRecipeInput!): Recipe! @requireAuth
    updateRecipe(id: Int!, input: UpdateRecipeInput!): Recipe! @requireAuth
    deleteRecipe(id: Int!): Recipe! @requireAuth
  }
`
