/*
  Warnings:

  - You are about to drop the column `title` on the `report` table. All the data in the column will be lost.
  - Added the required column `date` to the `Report` table without a default value. This is not possible if the table is not empty.
  - Added the required column `time` to the `Report` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `Report` DROP COLUMN `title`,
    ADD COLUMN `contact` VARCHAR(191) NULL,
    ADD COLUMN `date` VARCHAR(191) NOT NULL,
    ADD COLUMN `landmark` VARCHAR(191) NULL,
    ADD COLUMN `name` VARCHAR(191) NULL,
    ADD COLUMN `time` VARCHAR(191) NOT NULL,
    MODIFY `status` VARCHAR(191) NOT NULL DEFAULT 'Pending';

-- AlterTable
ALTER TABLE `User` MODIFY `role` VARCHAR(191) NOT NULL DEFAULT 'User';

