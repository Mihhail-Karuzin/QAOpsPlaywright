const base = require("@playwright/test");
const { APIUtils } = require("./APIUtils.js");
const { request } = require("@playwright/test");

const loginPayLoad = {
  userEmail: "mihhail.karuzin.est@gmail.com",
  userPassword: "FvV9@kqh.TCwnnQ",
};

const orderPayLoad = {
  orders: [
    {
      country: "Cuba",
      productOrderedId: "6960eac0c941646b7a8b3e68",
    },
  ],
};

exports.customtest = base.test.extend({
  authenticatedPage: async ({ browser }, use) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/client");

    await page.locator("#userEmail").fill("mihhail.karuzin.est@gmail.com");

    await page.locator("#userPassword").fill("FvV9@kqh.TCwnnQ");

    await page.locator("[value='Login']").click();

    await page.waitForLoadState("networkidle");

    await use(page);
    //This is TEAR DOWN(like after all)
    await context.close();
  },

  createOrder: async ({}, use) => {
    const apiContext = await request.newContext();

    const apiUtils = new APIUtils(apiContext, loginPayLoad);

    const response = await apiUtils.createOrder(orderPayLoad);

    await use(response);
    await apiContext.dispose();
  },

  testDataForOrder: {
    productName: "ADIDAS ORIGINAL",
  },
});
