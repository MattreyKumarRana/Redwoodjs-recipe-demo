import { context } from '@redwoodjs/graphql-server'

import { db } from 'src/lib/db'

export const userRecipes = () => {
  return db.userRecipe.findMany({
    where: {
      userId: context.currentUser.id, // this will now work!
    },
    orderBy: { createdAt: 'desc' },
  })
}

export const userRecipe = ({ id }) => {
  return db.userRecipe.findUnique({
    where: { id },
  })
}

export const createUserRecipe = ({ input }) => {
  return db.userRecipe.create({
    data: {
      ...input,
      userId: context.currentUser.id, // Logged-in user ka ID yahan set karo
    },
  })
}

export const updateUserRecipe = ({ id, input }) => {
  return db.userRecipe.update({
    data: input,
    where: { id },
  })
}

export const deleteUserRecipe = ({ id }) => {
  return db.userRecipe.delete({
    where: { id },
  })
}

export const UserRecipe = {
  user: (_obj, { root }) => {
    return db.userRecipe.findUnique({ where: { id: root?.id } }).user()
  },
}
