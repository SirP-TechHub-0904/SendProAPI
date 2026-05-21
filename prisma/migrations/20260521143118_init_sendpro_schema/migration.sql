/*
  Warnings:

  - The primary key for the `rider_applicants` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `alternativePhone` on the `rider_applicants` table. All the data in the column will be lost.
  - You are about to drop the column `approvedAt` on the `rider_applicants` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `rider_applicants` table. All the data in the column will be lost.
  - You are about to drop the column `dateOfBirth` on the `rider_applicants` table. All the data in the column will be lost.
  - You are about to drop the column `deletedAt` on the `rider_applicants` table. All the data in the column will be lost.
  - You are about to drop the column `firstName` on the `rider_applicants` table. All the data in the column will be lost.
  - You are about to drop the column `isDeleted` on the `rider_applicants` table. All the data in the column will be lost.
  - You are about to drop the column `maritalStatus` on the `rider_applicants` table. All the data in the column will be lost.
  - You are about to drop the column `middleName` on the `rider_applicants` table. All the data in the column will be lost.
  - You are about to drop the column `numberOfChildren` on the `rider_applicants` table. All the data in the column will be lost.
  - You are about to drop the column `passportPhotoUrl` on the `rider_applicants` table. All the data in the column will be lost.
  - You are about to drop the column `rejectedAt` on the `rider_applicants` table. All the data in the column will be lost.
  - You are about to drop the column `residentialAddress` on the `rider_applicants` table. All the data in the column will be lost.
  - You are about to drop the column `reviewedAt` on the `rider_applicants` table. All the data in the column will be lost.
  - You are about to drop the column `stateOfOrigin` on the `rider_applicants` table. All the data in the column will be lost.
  - You are about to drop the column `statusReason` on the `rider_applicants` table. All the data in the column will be lost.
  - You are about to drop the column `suspendedAt` on the `rider_applicants` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `rider_applicants` table. All the data in the column will be lost.
  - You are about to drop the column `userId` on the `rider_applicants` table. All the data in the column will be lost.
  - You are about to alter the column `surname` on the `rider_applicants` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(100)`.
  - You are about to alter the column `gender` on the `rider_applicants` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(50)`.
  - You are about to alter the column `nationality` on the `rider_applicants` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(100)`.
  - You are about to alter the column `lga` on the `rider_applicants` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(100)`.
  - You are about to alter the column `landmark` on the `rider_applicants` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(150)`.
  - You are about to alter the column `nin` on the `rider_applicants` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(50)`.
  - You are about to alter the column `bvn` on the `rider_applicants` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(50)`.
  - You are about to alter the column `status` on the `rider_applicants` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(100)`.
  - The primary key for the `roles` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `createdAt` on the `roles` table. All the data in the column will be lost.
  - You are about to alter the column `name` on the `roles` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(100)`.
  - The primary key for the `users` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `createdAt` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `emailVerified` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `fullName` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `isActive` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `lastLoginAt` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `passwordHash` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `phoneNumber` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `phoneVerified` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `roleId` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `users` table. All the data in the column will be lost.
  - You are about to alter the column `email` on the `users` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(150)`.
  - A unique constraint covering the columns `[user_id]` on the table `rider_applicants` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[phone_number]` on the table `users` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `updated_at` to the `rider_applicants` table without a default value. This is not possible if the table is not empty.
  - Added the required column `user_id` to the `rider_applicants` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `id` on the `rider_applicants` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `id` on the `roles` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Added the required column `full_name` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `password_hash` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `phone_number` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `role_id` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `users` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `id` on the `users` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- DropForeignKey
ALTER TABLE "rider_applicants" DROP CONSTRAINT "rider_applicants_userId_fkey";

-- DropForeignKey
ALTER TABLE "users" DROP CONSTRAINT "users_roleId_fkey";

-- DropIndex
DROP INDEX "rider_applicants_userId_key";

-- DropIndex
DROP INDEX "roles_name_key";

-- DropIndex
DROP INDEX "users_phoneNumber_key";

-- AlterTable
ALTER TABLE "rider_applicants" DROP CONSTRAINT "rider_applicants_pkey",
DROP COLUMN "alternativePhone",
DROP COLUMN "approvedAt",
DROP COLUMN "createdAt",
DROP COLUMN "dateOfBirth",
DROP COLUMN "deletedAt",
DROP COLUMN "firstName",
DROP COLUMN "isDeleted",
DROP COLUMN "maritalStatus",
DROP COLUMN "middleName",
DROP COLUMN "numberOfChildren",
DROP COLUMN "passportPhotoUrl",
DROP COLUMN "rejectedAt",
DROP COLUMN "residentialAddress",
DROP COLUMN "reviewedAt",
DROP COLUMN "stateOfOrigin",
DROP COLUMN "statusReason",
DROP COLUMN "suspendedAt",
DROP COLUMN "updatedAt",
DROP COLUMN "userId",
ADD COLUMN     "alternative_phone" VARCHAR(50),
ADD COLUMN     "blood_group" VARCHAR(20),
ADD COLUMN     "can_ride_long_hours" BOOLEAN,
ADD COLUMN     "can_use_google_maps" BOOLEAN,
ADD COLUMN     "can_use_smartphone" BOOLEAN,
ADD COLUMN     "can_work_night" BOOLEAN,
ADD COLUMN     "can_work_weekends" BOOLEAN,
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "date_of_birth" DATE,
ADD COLUMN     "english_level" VARCHAR(100),
ADD COLUMN     "first_name" VARCHAR(100),
ADD COLUMN     "internet_familiarity" VARCHAR(100),
ADD COLUMN     "marital_status" VARCHAR(50),
ADD COLUMN     "middle_name" VARCHAR(100),
ADD COLUMN     "number_of_children" INTEGER,
ADD COLUMN     "owns_smartphone" BOOLEAN,
ADD COLUMN     "passport_photo_url" TEXT,
ADD COLUMN     "preferred_work_location" VARCHAR(150),
ADD COLUMN     "residential_address" TEXT,
ADD COLUMN     "smartphone_type" VARCHAR(100),
ADD COLUMN     "state_of_origin" VARCHAR(100),
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "user_id" UUID NOT NULL,
ADD COLUMN     "work_schedule" VARCHAR(100),
DROP COLUMN "id",
ADD COLUMN     "id" UUID NOT NULL,
ALTER COLUMN "surname" DROP NOT NULL,
ALTER COLUMN "surname" SET DATA TYPE VARCHAR(100),
ALTER COLUMN "gender" SET DATA TYPE VARCHAR(50),
ALTER COLUMN "nationality" SET DATA TYPE VARCHAR(100),
ALTER COLUMN "lga" SET DATA TYPE VARCHAR(100),
ALTER COLUMN "landmark" SET DATA TYPE VARCHAR(150),
ALTER COLUMN "nin" SET DATA TYPE VARCHAR(50),
ALTER COLUMN "bvn" SET DATA TYPE VARCHAR(50),
ALTER COLUMN "status" SET DEFAULT 'DRAFT',
ALTER COLUMN "status" SET DATA TYPE VARCHAR(100),
ADD CONSTRAINT "rider_applicants_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "roles" DROP CONSTRAINT "roles_pkey",
DROP COLUMN "createdAt",
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
DROP COLUMN "id",
ADD COLUMN     "id" UUID NOT NULL,
ALTER COLUMN "name" SET DATA TYPE VARCHAR(100),
ADD CONSTRAINT "roles_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "users" DROP CONSTRAINT "users_pkey",
DROP COLUMN "createdAt",
DROP COLUMN "emailVerified",
DROP COLUMN "fullName",
DROP COLUMN "isActive",
DROP COLUMN "lastLoginAt",
DROP COLUMN "passwordHash",
DROP COLUMN "phoneNumber",
DROP COLUMN "phoneVerified",
DROP COLUMN "roleId",
DROP COLUMN "updatedAt",
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "email_verified" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "full_name" VARCHAR(150) NOT NULL,
ADD COLUMN     "is_active" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "last_login_at" TIMESTAMP(3),
ADD COLUMN     "otp_code" VARCHAR(20),
ADD COLUMN     "otp_expiry" TIMESTAMP(3),
ADD COLUMN     "password_hash" TEXT NOT NULL,
ADD COLUMN     "phone_number" VARCHAR(50) NOT NULL,
ADD COLUMN     "phone_verified" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "role_id" UUID NOT NULL,
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL,
DROP COLUMN "id",
ADD COLUMN     "id" UUID NOT NULL,
ALTER COLUMN "email" SET DATA TYPE VARCHAR(150),
ADD CONSTRAINT "users_pkey" PRIMARY KEY ("id");

-- CreateTable
CREATE TABLE "rider_documents" (
    "id" UUID NOT NULL,
    "rider_id" UUID NOT NULL,
    "document_type" VARCHAR(100) NOT NULL,
    "file_url" TEXT NOT NULL,
    "file_name" VARCHAR(255),
    "verification_status" VARCHAR(100) NOT NULL DEFAULT 'PENDING',
    "uploaded_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "verified_at" TIMESTAMP(3),
    "verified_by" UUID,

    CONSTRAINT "rider_documents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "work_experiences" (
    "id" UUID NOT NULL,
    "rider_id" UUID NOT NULL,
    "company_name" VARCHAR(150),
    "company_address" TEXT,
    "position_held" VARCHAR(150),
    "start_date" DATE,
    "end_date" DATE,
    "reason_for_leaving" TEXT,
    "supervisor_name" VARCHAR(150),
    "supervisor_phone" VARCHAR(50),
    "supervisor_email" VARCHAR(150),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "work_experiences_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "rider_experiences" (
    "id" UUID NOT NULL,
    "rider_id" UUID NOT NULL,
    "has_dispatch_experience" BOOLEAN,
    "years_of_experience" INTEGER,
    "logistics_company" BOOLEAN,
    "restaurant_delivery" BOOLEAN,
    "ecommerce_delivery" BOOLEAN,
    "independent_dispatch" BOOLEAN,
    "ride_hailing_company" BOOLEAN,
    "experience_description" TEXT,
    "known_areas" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "rider_experiences_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "guarantors" (
    "id" UUID NOT NULL,
    "rider_id" UUID NOT NULL,
    "full_name" VARCHAR(150),
    "occupation" VARCHAR(150),
    "office_address" TEXT,
    "residential_address" TEXT,
    "phone_number" VARCHAR(50),
    "email" VARCHAR(150),
    "relationship" VARCHAR(100),
    "years_known" VARCHAR(50),
    "valid_id_url" TEXT,
    "verification_status" VARCHAR(100) NOT NULL DEFAULT 'PENDING',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "guarantors_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "next_of_kin" (
    "id" UUID NOT NULL,
    "rider_id" UUID NOT NULL,
    "full_name" VARCHAR(150),
    "relationship" VARCHAR(100),
    "phone_number" VARCHAR(50),
    "address" TEXT,
    "occupation" VARCHAR(150),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "next_of_kin_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "criminal_declarations" (
    "id" UUID NOT NULL,
    "rider_id" UUID NOT NULL,
    "arrested_before" BOOLEAN,
    "arrest_explanation" TEXT,
    "convicted_before" BOOLEAN,
    "conviction_explanation" TEXT,
    "dismissed_before" BOOLEAN,
    "dismissal_explanation" TEXT,
    "court_case" BOOLEAN,
    "court_case_explanation" TEXT,
    "belongs_to_violent_group" BOOLEAN,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "criminal_declarations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "medical_information" (
    "id" UUID NOT NULL,
    "rider_id" UUID NOT NULL,
    "has_medical_condition" BOOLEAN,
    "medical_condition" TEXT,
    "has_disability" BOOLEAN,
    "disability_details" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "medical_information_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "financial_information" (
    "id" UUID NOT NULL,
    "rider_id" UUID NOT NULL,
    "has_bank_account" BOOLEAN,
    "bank_name" VARCHAR(150),
    "account_number" VARCHAR(50),
    "can_handle_finance" BOOLEAN,
    "handled_customer_payment" BOOLEAN,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "financial_information_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "screening_answers" (
    "id" UUID NOT NULL,
    "rider_id" UUID NOT NULL,
    "why_join_sendpro" TEXT,
    "unique_quality" TEXT,
    "difficult_customer_handling" TEXT,
    "customer_conflict" BOOLEAN,
    "customer_conflict_explanation" TEXT,
    "missing_item_response" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "screening_answers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "interview_assessments" (
    "id" UUID NOT NULL,
    "rider_id" UUID NOT NULL,
    "interviewer_id" UUID NOT NULL,
    "communication_score" INTEGER,
    "smartness_score" INTEGER,
    "attitude_score" INTEGER,
    "area_knowledge_score" INTEGER,
    "honesty_score" INTEGER,
    "professionalism_score" INTEGER,
    "riding_experience_score" INTEGER,
    "appearance_score" INTEGER,
    "total_score" INTEGER,
    "comments" TEXT,
    "recommendation" VARCHAR(100),
    "assessed_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "interview_assessments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "application_status_history" (
    "id" UUID NOT NULL,
    "rider_id" UUID NOT NULL,
    "status" VARCHAR(100) NOT NULL,
    "note" TEXT,
    "changed_by" UUID,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "application_status_history_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "notifications" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "title" VARCHAR(150) NOT NULL,
    "message" TEXT NOT NULL,
    "notification_type" VARCHAR(100),
    "is_read" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "notifications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "blacklist_records" (
    "id" UUID NOT NULL,
    "rider_id" UUID NOT NULL,
    "reason" TEXT NOT NULL,
    "blacklisted_by" UUID NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "blacklist_records_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "audit_logs" (
    "id" UUID NOT NULL,
    "user_id" UUID,
    "action" VARCHAR(150) NOT NULL,
    "entity_name" VARCHAR(150),
    "entity_id" UUID,
    "ip_address" VARCHAR(100),
    "device_info" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "audit_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "interview_schedules" (
    "id" UUID NOT NULL,
    "rider_id" UUID NOT NULL,
    "scheduled_by" UUID NOT NULL,
    "interview_date" TIMESTAMP(3) NOT NULL,
    "location" VARCHAR(150),
    "interview_type" VARCHAR(100),
    "status" VARCHAR(100) NOT NULL DEFAULT 'SCHEDULED',
    "notes" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "interview_schedules_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "otp_verifications" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "otp_code" VARCHAR(20) NOT NULL,
    "otp_type" VARCHAR(100) NOT NULL,
    "expires_at" TIMESTAMP(3) NOT NULL,
    "verified" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "otp_verifications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "file_uploads" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "entity_type" VARCHAR(100),
    "entity_id" UUID,
    "file_url" TEXT NOT NULL,
    "file_type" VARCHAR(100),
    "file_size" BIGINT,
    "uploaded_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "file_uploads_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "rider_experiences_rider_id_key" ON "rider_experiences"("rider_id");

-- CreateIndex
CREATE UNIQUE INDEX "next_of_kin_rider_id_key" ON "next_of_kin"("rider_id");

-- CreateIndex
CREATE UNIQUE INDEX "criminal_declarations_rider_id_key" ON "criminal_declarations"("rider_id");

-- CreateIndex
CREATE UNIQUE INDEX "medical_information_rider_id_key" ON "medical_information"("rider_id");

-- CreateIndex
CREATE UNIQUE INDEX "financial_information_rider_id_key" ON "financial_information"("rider_id");

-- CreateIndex
CREATE UNIQUE INDEX "screening_answers_rider_id_key" ON "screening_answers"("rider_id");

-- CreateIndex
CREATE UNIQUE INDEX "rider_applicants_user_id_key" ON "rider_applicants"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "users_phone_number_key" ON "users"("phone_number");

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "roles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rider_applicants" ADD CONSTRAINT "rider_applicants_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rider_documents" ADD CONSTRAINT "rider_documents_rider_id_fkey" FOREIGN KEY ("rider_id") REFERENCES "rider_applicants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rider_documents" ADD CONSTRAINT "rider_documents_verified_by_fkey" FOREIGN KEY ("verified_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "work_experiences" ADD CONSTRAINT "work_experiences_rider_id_fkey" FOREIGN KEY ("rider_id") REFERENCES "rider_applicants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rider_experiences" ADD CONSTRAINT "rider_experiences_rider_id_fkey" FOREIGN KEY ("rider_id") REFERENCES "rider_applicants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "guarantors" ADD CONSTRAINT "guarantors_rider_id_fkey" FOREIGN KEY ("rider_id") REFERENCES "rider_applicants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "next_of_kin" ADD CONSTRAINT "next_of_kin_rider_id_fkey" FOREIGN KEY ("rider_id") REFERENCES "rider_applicants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "criminal_declarations" ADD CONSTRAINT "criminal_declarations_rider_id_fkey" FOREIGN KEY ("rider_id") REFERENCES "rider_applicants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "medical_information" ADD CONSTRAINT "medical_information_rider_id_fkey" FOREIGN KEY ("rider_id") REFERENCES "rider_applicants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "financial_information" ADD CONSTRAINT "financial_information_rider_id_fkey" FOREIGN KEY ("rider_id") REFERENCES "rider_applicants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "screening_answers" ADD CONSTRAINT "screening_answers_rider_id_fkey" FOREIGN KEY ("rider_id") REFERENCES "rider_applicants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "interview_assessments" ADD CONSTRAINT "interview_assessments_rider_id_fkey" FOREIGN KEY ("rider_id") REFERENCES "rider_applicants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "interview_assessments" ADD CONSTRAINT "interview_assessments_interviewer_id_fkey" FOREIGN KEY ("interviewer_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "application_status_history" ADD CONSTRAINT "application_status_history_rider_id_fkey" FOREIGN KEY ("rider_id") REFERENCES "rider_applicants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "application_status_history" ADD CONSTRAINT "application_status_history_changed_by_fkey" FOREIGN KEY ("changed_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "blacklist_records" ADD CONSTRAINT "blacklist_records_rider_id_fkey" FOREIGN KEY ("rider_id") REFERENCES "rider_applicants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "blacklist_records" ADD CONSTRAINT "blacklist_records_blacklisted_by_fkey" FOREIGN KEY ("blacklisted_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "interview_schedules" ADD CONSTRAINT "interview_schedules_rider_id_fkey" FOREIGN KEY ("rider_id") REFERENCES "rider_applicants"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "interview_schedules" ADD CONSTRAINT "interview_schedules_scheduled_by_fkey" FOREIGN KEY ("scheduled_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "otp_verifications" ADD CONSTRAINT "otp_verifications_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "file_uploads" ADD CONSTRAINT "file_uploads_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
