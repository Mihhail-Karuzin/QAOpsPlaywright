# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UIBasicstest.spec.js >> @Web Browser Context-Validating Error login
- Location: tests\UIBasicstest.spec.js:76:1

# Error details

```
Error: page.goto: net::ERR_CONNECTION_TIMED_OUT at https://rahulshettyacademy.com/loginpagePractise/
Call log:
  - navigating to "https://rahulshettyacademy.com/loginpagePractise/", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e6]:
    - heading "This site can’t be reached" [level=1] [ref=e7]
    - paragraph [ref=e8]:
      - strong [ref=e9]: rahulshettyacademy.com
      - text: took too long to respond.
    - generic [ref=e10]:
      - paragraph [ref=e11]: "Try:"
      - list [ref=e12]:
        - listitem [ref=e13]: Checking the connection
        - listitem [ref=e14]:
          - link "Checking the proxy and the firewall" [ref=e15] [cursor=pointer]:
            - /url: "#buttons"
        - listitem [ref=e16]:
          - link "Running Windows Network Diagnostics" [ref=e17] [cursor=pointer]:
            - /url: javascript:diagnoseErrors()
    - generic [ref=e18]: ERR_CONNECTION_TIMED_OUT
  - generic [ref=e19]:
    - button "Reload" [ref=e21] [cursor=pointer]
    - button "Details" [ref=e22] [cursor=pointer]
```

# Test source

```ts
  1   | const { test, expect } = require("@playwright/test");
  2   | 
  3   | test("Browser Context First Playwright test", async ({ browser }) => {
  4   |   // const context = await browser.newContext();
  5   |   // const page = await context.newPage();
  6   |   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  7   |   console.log(await page.title());
  8   | });
  9   | 
  10  | test("Page Playwright test", async ({ browser }) => {
  11  |   const context = await browser.newContext();
  12  |   const page = await context.newPage();
  13  |   const userName = page.locator("#username");
  14  |   const signIn = page.locator("#signInBtn");
  15  |   const cardTitles = page.locator(".card-body a");
  16  | 
  17  |   //await page.goto("https://google.com");
  18  |   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  19  |   //console.log(await page.title());
  20  |   //await expect(page).toHaveTitle("Google");
  21  |   //css
  22  |   await userName.fill("rahulshettyacademyyy ");
  23  |   await page.locator("[type='password']").fill("Learning@830$3mK2");
  24  |   await signIn.click();
  25  |   console.log(await page.locator("[style*='block']").textContent());
  26  |   await expect(page.locator("[style*='block']")).toContainText("Incorrect");
  27  |   await userName.fill("");
  28  |   await userName.fill("rahulshettyacademy");
  29  |   await signIn.click();
  30  |   console.log(await cardTitles.first().textContent());
  31  |   console.log(await cardTitles.nth(1).textContent());
  32  |   const allTitles = await cardTitles.allTextContents();
  33  |   console.log(allTitles);
  34  | });
  35  | 
  36  | test("@Web UI Controls", async ({ page }) => {
  37  |   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  38  |   const userName = page.locator("#username");
  39  |   const signIn = page.locator("#signInBtn");
  40  |   const documentLink = page.locator("[href*='documents-request']");
  41  |   const dropdown = page.locator("select.form-control");
  42  |   await dropdown.selectOption("consult");
  43  |   await page.locator(".radiotextsty").last().click();
  44  |   await page.locator("#okayBtn").click();
  45  |   await expect(page.locator(".radiotextsty").last()).toBeChecked();
  46  |   console.log(await page.locator(".radiotextsty").last().isChecked());
  47  |   await page.locator("#terms").click();
  48  |   await expect(page.locator("#terms")).toBeChecked();
  49  |   await page.locator("#terms").uncheck();
  50  |   expect(await page.locator("#terms").isChecked()).toBeFalsy();
  51  |   await expect(documentLink).toHaveAttribute("class", "blinkingText");
  52  |   //await page.pause();
  53  | });
  54  | 
  55  | test("Child windows hadle", async ({ browser }) => {
  56  |   const context = await browser.newContext();
  57  |   const page = await context.newPage();
  58  |   const userName = page.locator("#username");
  59  |   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  60  |   const documentLink = page.locator("[href*='documents-request']");
  61  | 
  62  |   const [newPage] = await Promise.all([
  63  |     context.waitForEvent("page"), // Purpose listen for any new page.Promises(operations)-pending, rejected, fullfiled
  64  |     documentLink.click(),
  65  |   ]);
  66  | 
  67  |   const text = await newPage.locator(".red").textContent();
  68  |   const arrayText = text.split("@");
  69  |   const domain = arrayText[1].split(" ")[0];
  70  |   console.log(domain);
  71  |   await page.locator("#username").fill(domain);
  72  |   await page.pause();
  73  |   console.log(await page.locator("#username").inputValue());
  74  | });
  75  | 
  76  | test("@Web Browser Context-Validating Error login", async ({ browser }) => {
  77  |   const context = await browser.newContext();
  78  |   const page = await context.newPage();
  79  | 
  80  |   //1 way page having NO css:
  81  |   //page.route("**/*.css", (route) => route.abort());
  82  |   //To NOT load images also:
  83  |   //page.route("**/*.{jpg, png, jpeg}", (route) => route.abort());
  84  |   const userName = page.locator("#username");
  85  |   const signIn = page.locator("#signInBtn");
  86  |   const cardTitles = page.locator(".card-body a");
  87  | 
  88  |   //Purpose-listen for this request calls event to occur
  89  |   page.on("request", (request) => console.log(request.url()));
  90  |   page.on("response", (response) =>
  91  |     console.log(response.url(), response.status()),
  92  |   );
  93  | 
> 94  |   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
      |              ^ Error: page.goto: net::ERR_CONNECTION_TIMED_OUT at https://rahulshettyacademy.com/loginpagePractise/
  95  |   console.log(await page.title());
  96  |   await userName.fill("rahulshettyacademy");
  97  |   await page.locator("[type='password']").fill("Learning@830$3mK2");
  98  |   await signIn.click();
  99  |   //await page.pause();
  100 |   console.log(await cardTitles.first().textContent());
  101 |   console.log(await cardTitles.nth(1).textContent());
  102 |   const allTitles = await cardTitles.allTextContents();
  103 | 
  104 |   console.log(allTitles);
  105 |   // await page.pause();
  106 | });
  107 | 
```