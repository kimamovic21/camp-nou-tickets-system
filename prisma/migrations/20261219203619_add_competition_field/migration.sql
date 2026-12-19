-- CreateEnum
CREATE TYPE "Competition" AS ENUM ('LEAGUE', 'CHAMPIONS_LEAGUE', 'CUP', 'SUPERCUP', 'OTHERS');

-- AlterTable
ALTER TABLE "Match" ADD COLUMN     "competition" "Competition" NOT NULL DEFAULT 'LEAGUE';
