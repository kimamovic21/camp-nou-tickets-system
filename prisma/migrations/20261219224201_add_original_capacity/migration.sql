/*
  Warnings:

  - Added the required column `originalCapacity` to the `StadiumSection` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "StadiumSection" ADD COLUMN     "originalCapacity" INTEGER NOT NULL;
