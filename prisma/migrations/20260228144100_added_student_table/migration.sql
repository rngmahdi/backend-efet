/*
  Warnings:

  - You are about to drop the column `etudientId` on the `point` table. All the data in the column will be lost.
  - You are about to drop the `etudient` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `studentId` to the `Point` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `point` DROP FOREIGN KEY `Point_etudientId_fkey`;

-- DropIndex
DROP INDEX `Point_etudientId_fkey` ON `point`;

-- AlterTable
ALTER TABLE `point` DROP COLUMN `etudientId`,
    ADD COLUMN `studentId` INTEGER NOT NULL;

-- DropTable
DROP TABLE `etudient`;

-- CreateTable
CREATE TABLE `Student` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `age` INTEGER NOT NULL,
    `email` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `Student_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Point` ADD CONSTRAINT `Point_studentId_fkey` FOREIGN KEY (`studentId`) REFERENCES `Student`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
