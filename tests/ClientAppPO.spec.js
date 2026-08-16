// const { test, expect } = require("@playwright/test");
// const { POManager } = require("../pageobjects/POManager");

// test("Client App login", async ({ page }) => {
//   const poManager = new POManager(page);
//   const username = "mihhail.karuzin.est@gmail.com";
//   const password = "FvV9@kqh.TCwnnQ";
//   const productName = "ZARA COAT 3";
//   const products = page.locator(".card-body");
//   const loginPage = poManager.getLoginPage();
//   await loginPage.goTo();
//   await loginPage.validLogin(username, password);
//   const dashboardPage = poManager.getDashboardPage();
//   await dashboardPage.searchProductAddCart(productName);
//   await dashboardPage.navigateToCart();

//   await page.locator("div li").first().waitFor();
//   const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
//   expect(bool).toBeTruthy();
//   await page.locator("text=Checkout").click();
//   await page
//     .locator(".field .input.txt.text-validated")
//     .fill("4542 7777 9292 2293");
//   await page.locator(".field.small .input.txt").first().fill("999");
//   await page.locator(".field .input.txt").nth(2).fill("Garry Potter");
//   await page.locator(".input.ddl").first().selectOption("07");
//   await page.locator(".input.ddl").nth(1).selectOption("27");
//   //await page.pause();
//   await page.locator("[placeholder*='Country']").pressSequentially("ind");
//   const dropdown = page.locator(".ta-results");
//   await dropdown.waitFor();
//   const optionsCount = await dropdown.locator("button").count();
//   for (let i = 0; i < optionsCount; ++i) {
//     const text = await dropdown.locator("button").nth(i).textContent();
//     if (text === " India") {
//       await dropdown.locator("button").nth(i).click();
//       break;
//     }
//   }

//   expect(page.locator(".user__name [type='text']").first()).toHaveText(
//     username,
//   );
//   await page.locator(".action__submit").click();
//   await expect(page.locator(".hero-primary")).toHaveText(
//     " Thankyou for the order. ",
//   );
//   const orderId = await page
//     .locator(".em-spacer-1 .ng-star-inserted")
//     .textContent();
//   console.log(orderId);
//   await page.locator("button[routerlink*='myorders']").click();
//   await page.locator("tbody").waitFor();
//   const rows = await page.locator("tbody tr");
//   for (let i = 0; i < (await rows.count()); ++i) {
//     const rawOrderId = await rows.nth(i).locator("th").textContent();
//     if (orderId.includes(rawOrderId)) {
//       await rows.nth(i).locator("button").first().click();
//       break;
//     }
//   }
//   const orderIdDetails = await page.locator(".col-text.-main").textContent();
//   expect(orderId.includes(orderIdDetails)).toBeTruthy();

//   // await page.pause();

//   //Zara Coat 3
// });

const { test, expect } = require("@playwright/test");
const { customtest } = require("../utils/test-base");
const { POManager } = require("../pageobjects/POManager");
//Json ->string->js object
const dataset = JSON.parse(
  JSON.stringify(require("../utils/placeorderTestData.json")),
);

for (const data of dataset) {
  test(`@Web Client App login for ${data.productName}`, async ({ page }) => {
    const poManager = new POManager(page);

    // js file - LoginPage, DashboardPage

    const loginPage = poManager.getLoginPage();

    await loginPage.goTo();
    await loginPage.validLogin(data.username, data.password);

    const dashboardPage = poManager.getDashboardPage();

    await dashboardPage.searchProductAddCart(data.productName);
    await dashboardPage.navigateToCart();

    const cartPage = poManager.getCartPage();

    await cartPage.VerifyProductIsDisplayed(data.productName);
    await cartPage.Checkout();

    const ordersReviewPage = poManager.getOrdersReviewPage();

    await ordersReviewPage.searchCountryAndSelect("ind", "India");

    const orderId = await ordersReviewPage.SubmitAndGetOrderId();

    console.log(orderId);

    await page.locator("button[routerlink*='myorders']").click();

    const ordersHistoryPage = poManager.getOrdersHistoryPage();

    await ordersHistoryPage.searchOrderAndSelect(orderId);

    expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
  });
}

customtest(`Client App login`, async ({ page, testDataForOrder }) => {
  const poManager = new POManager(page);

  // js file - LoginPage, DashboardPage

  const loginPage = poManager.getLoginPage();

  await loginPage.goTo();
  await loginPage.validLogin(
    testDataForOrder.username,
    testDataForOrder.password,
  );

  const dashboardPage = poManager.getDashboardPage();

  await dashboardPage.searchProductAddCart(testDataForOrder.productName);
  await dashboardPage.navigateToCart();

  const cartPage = poManager.getCartPage();

  await cartPage.VerifyProductIsDisplayed(testDataForOrder.productName);
  await cartPage.Checkout();
});
