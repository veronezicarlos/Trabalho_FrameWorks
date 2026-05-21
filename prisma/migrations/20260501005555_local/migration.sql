/*
  Warnings:

  - You are about to drop the column `type` on the `Local` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Local" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "longitude" REAL NOT NULL,
    "latitude" REAL NOT NULL
);
INSERT INTO "new_Local" ("id", "latitude", "longitude", "name") SELECT "id", "latitude", "longitude", "name" FROM "Local";
DROP TABLE "Local";
ALTER TABLE "new_Local" RENAME TO "Local";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
