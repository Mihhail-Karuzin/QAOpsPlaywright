const { test, expect } = require("@playwright/test");

test("Client App login", async ({ page }) => {
  const email = "mihhail.karuzin.est@gmail.com";
  const productName = "ZARA COAT 3";
  const products = page.locator(".card-body");
  await page.goto("https://rahulshettyacademy.com/client");
  await page.getByPlaceholder("email@example.com").fill(email);
  await page.getByPlaceholder("enter your passsword").fill("FvV9@kqh.TCwnnQ");
  await page.getByRole("button", { name: "login" }).click();
  await page.waitForLoadState("networkidle");
  await page.locator(".card-body b").first().waitFor();
  //   const titles = await page.locator(".card-body b").allTextContents();
  //   console.log(titles);
  await page
    .locator(".card-body")
    .filter({ hasText: "ZARA COAT 3" })
    .getByRole("button", { name: " Add To Cart" })
    .click();

  await page
    .getByRole("listitem")
    .getByRole("button", { name: "Cart" })
    .click();

  await page.locator("div li").first().waitFor();

  await expect(page.getByText("ZARA COAT 3")).toBeVisible();
  await page.getByRole("button", { name: "Checkout" }).click();

  await page
    .locator(".field .input.txt.text-validated")
    .fill("4542 7777 9292 2293");
  await page.locator(".field.small .input.txt").first().fill("999");
  await page.locator(".field .input.txt").nth(2).fill("Garry Potter");
  await page.locator(".input.ddl").first().selectOption("07");
  await page.locator(".input.ddl").nth(1).selectOption("27");
  //await page.pause();
  await page.getByPlaceholder("Select Country").pressSequentially("ind");
  await page.getByRole("button", { name: "India" }).nth(1).click();

  await page.getByText("PLACE ORDER").click();
  await expect(page.getByText(" Thankyou for the order. ")).toBeVisible();
});
