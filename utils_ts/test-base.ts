import { test as baseTest } from "@playwright/test";

interface testDataForOrder {
  username: string;
  password: string;
  productName: string;
}
export const customTest = baseTest.extend<{
  testDataForOrder: testDataForOrder;
}>({
  testDataForOrder: {
    username: "mihhail.karuzin.est@gmail.com",
    password: "FvV9@kqh.TCwnnQ",
    productName: "ADIDAS ORIGINAL",
  },
});
