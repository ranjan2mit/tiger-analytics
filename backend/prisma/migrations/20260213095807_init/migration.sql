-- CreateTable
CREATE TABLE "ProductPricing" (
    "id" SERIAL NOT NULL,
    "storeId" TEXT NOT NULL,
    "sku" TEXT NOT NULL,
    "productName" TEXT NOT NULL,
    "price" DECIMAL(10,2) NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ProductPricing_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ProductPricing_storeId_idx" ON "ProductPricing"("storeId");

-- CreateIndex
CREATE INDEX "ProductPricing_sku_idx" ON "ProductPricing"("sku");

-- CreateIndex
CREATE INDEX "ProductPricing_date_idx" ON "ProductPricing"("date");
