-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_User" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'USER',
    "avatar" TEXT DEFAULT '',
    "ratings" JSONB,
    "averageRating" REAL DEFAULT 0,
    "friendIds" JSONB,
    "bannedUntil" DATETIME,
    "needsOnboarding" BOOLEAN DEFAULT true,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_User" ("avatar", "averageRating", "bannedUntil", "createdAt", "email", "friendIds", "id", "name", "needsOnboarding", "password", "ratings", "role") SELECT "avatar", "averageRating", "bannedUntil", "createdAt", "email", "friendIds", "id", "name", "needsOnboarding", "password", "ratings", "role" FROM "User";
DROP TABLE "User";
ALTER TABLE "new_User" RENAME TO "User";
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
