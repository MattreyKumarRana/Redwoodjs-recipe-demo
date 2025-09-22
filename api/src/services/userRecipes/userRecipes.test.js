import {
  userRecipes,
  userRecipe,
  createUserRecipe,
  updateUserRecipe,
  deleteUserRecipe,
} from './userRecipes'

// Generated boilerplate tests do not account for all circumstances
// and can fail without adjustments, e.g. Float.
//           Please refer to the RedwoodJS Testing Docs:
//       https://redwoodjs.com/docs/testing#testing-services
// https://redwoodjs.com/docs/testing#jest-expect-type-considerations

describe('userRecipes', () => {
  scenario('returns all userRecipes', async (scenario) => {
    const result = await userRecipes()

    expect(result.length).toEqual(Object.keys(scenario.userRecipe).length)
  })

  scenario('returns a single userRecipe', async (scenario) => {
    const result = await userRecipe({ id: scenario.userRecipe.one.id })

    expect(result).toEqual(scenario.userRecipe.one)
  })

  scenario('creates a userRecipe', async (scenario) => {
    const result = await createUserRecipe({
      input: { title: 'String', userId: scenario.userRecipe.two.userId },
    })

    expect(result.title).toEqual('String')
    expect(result.userId).toEqual(scenario.userRecipe.two.userId)
  })

  scenario('updates a userRecipe', async (scenario) => {
    const original = await userRecipe({
      id: scenario.userRecipe.one.id,
    })
    const result = await updateUserRecipe({
      id: original.id,
      input: { title: 'String2' },
    })

    expect(result.title).toEqual('String2')
  })

  scenario('deletes a userRecipe', async (scenario) => {
    const original = await deleteUserRecipe({
      id: scenario.userRecipe.one.id,
    })
    const result = await userRecipe({ id: original.id })

    expect(result).toEqual(null)
  })
})
