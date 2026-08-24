-- AlterEnum
ALTER TYPE "DocumentStatus" ADD VALUE 'CANCELED';

-- AlterTable
ALTER TABLE "Document" ADD COLUMN "canceledAt" TIMESTAMP(3);