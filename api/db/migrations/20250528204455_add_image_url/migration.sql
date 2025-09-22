/*
  Warnings:

  - Added the required column `imageUrl` to the `UserRecipe` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_UserRecipe" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "ingredients" TEXT,
    "steps" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "imageUrl" TEXT NOT NULL,
    "userId" INTEGER NOT NULL,
    CONSTRAINT "UserRecipe_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_UserRecipe" ("createdAt", "description", "id", "ingredients", "steps", "title", "userId") SELECT "createdAt", "description", "id", "ingredients", "steps", "title", "userId" FROM "UserRecipe";
DROP TABLE "UserRecipe";
ALTER TABLE "new_UserRecipe" RENAME TO "UserRecipe";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
