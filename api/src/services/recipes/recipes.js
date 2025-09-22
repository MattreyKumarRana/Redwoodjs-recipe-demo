import { db } from 'src/lib/db'

// export const recipes = () => {
//   return db.recipe.findMany()
// }

// Made a change
export const recipes = ({ limit, offset }) => {
  return db.recipe.findMany({
    take: limit || 5, // default 5 recipes
    skip: offset || 0,
    orderBy: { createdAt: 'desc' },
  })
}

export const recipe = ({ id }) => {
  return db.recipe.findUnique({
    where: { id },
  })
}

export const createRecipe = ({ input }) => {
  return db.recipe.create({
    data: input,
  })
}

export const updateRecipe = ({ id, input }) => {
  return db.recipe.update({
    data: input,
    where: { id },
  })
}

export const deleteRecipe = ({ id }) => {
  return db.recipe.delete({
    where: { id },
  })
}
