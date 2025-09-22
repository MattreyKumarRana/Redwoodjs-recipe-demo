// Define your own mock data here:
export const standard = (/* vars, { ctx, req } */) => ({
  recipes: [
    {
      __typename: 'Recipe',
      id: 42,
    },
    {
      __typename: 'Recipe',
      id: 43,
    },
    {
      __typename: 'Recipe',
      id: 44,
    },
  ],
})
