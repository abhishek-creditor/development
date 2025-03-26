-- CreateTable
CREATE TABLE "ContactModel" (
    "id" SERIAL NOT NULL,
    "first_name" VARCHAR(50) NOT NULL,
    "last_name" VARCHAR(50) NOT NULL,
    "phone" TEXT NOT NULL,
    "email" VARCHAR(100) NOT NULL,
    "message" VARCHAR(300) NOT NULL,

    CONSTRAINT "ContactModel_pkey" PRIMARY KEY ("id")
);
