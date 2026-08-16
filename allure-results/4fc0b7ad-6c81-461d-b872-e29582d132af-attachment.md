# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ClientAppPO.spec.js >> @Web Client App login for ZARA COAT 3
- Location: tests\ClientAppPO.spec.js:79:3

# Error details

```
TimeoutError: locator.textContent: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('.col-text')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation [ref=e5]:
    - generic [ref=e7]:
      - link "Automation Automation Practice":
        - /url: ""
        - generic [ref=e8] [cursor=pointer]:
          - heading "Automation" [level=3] [ref=e9]
          - paragraph [ref=e10]: Automation Practice
    - text: 
    - link "Get Shortlisted by Recruiters - Take QA Skill Assessments on TechSmartHire" [ref=e11] [cursor=pointer]:
      - /url: https://techsmarthire.com/
    - list [ref=e12]:
      - listitem [ref=e13] [cursor=pointer]:
        - button " HOME" [ref=e14]:
          - generic [ref=e15]: 
          - text: HOME
      - listitem
      - listitem [ref=e16] [cursor=pointer]:
        - button " ORDERS" [ref=e17]:
          - generic [ref=e18]: 
          - text: ORDERS
      - listitem [ref=e19] [cursor=pointer]:
        - button " Cart" [ref=e20]:
          - generic [ref=e21]: 
          - text: Cart
      - listitem [ref=e22] [cursor=pointer]:
        - button "Sign Out" [ref=e23]:
          - generic [ref=e24]: 
          - text: Sign Out
  - generic [ref=e25]:
    - heading "Your Orders" [level=1] [ref=e26]
    - table [ref=e27]:
      - rowgroup [ref=e28]:
        - row [ref=e29]:
          - columnheader "Order Id" [ref=e30]
          - columnheader "Product Image" [ref=e31]
          - columnheader "Name" [ref=e32]
          - columnheader "Price" [ref=e33]
          - columnheader "Ordered Date" [ref=e34]
          - columnheader "View" [ref=e35]
          - columnheader "Delete" [ref=e36]
      - rowgroup [ref=e37]:
        - row [ref=e38]:
          - rowheader "6a7dd4ca21054ba465d024be" [ref=e39]
          - cell [ref=e40]
          - cell "ZARA COAT 3" [ref=e42]
          - cell "$ 11500" [ref=e43]
          - cell "Thu Aug 13" [ref=e44]
          - cell [ref=e45]:
            - button "View" [ref=e46] [cursor=pointer]
          - cell [ref=e47]:
            - button "Delete" [ref=e48] [cursor=pointer]
        - row [ref=e49]:
          - rowheader "6a7dd49f21054ba465d02457" [ref=e50]
          - cell [ref=e51]
          - cell "ADIDAS ORIGINAL" [ref=e53]
          - cell "$ 11500" [ref=e54]
          - cell "Thu Aug 13" [ref=e55]
          - cell [ref=e56]:
            - button "View" [ref=e57] [cursor=pointer]
          - cell [ref=e58]:
            - button "Delete" [ref=e59] [cursor=pointer]
        - row [ref=e60]:
          - rowheader "6a7d811a85b8849b494723dc" [ref=e61]
          - cell [ref=e62]
          - cell "ZARA COAT 3" [ref=e64]
          - cell "$ 11500" [ref=e65]
          - cell "Thu Aug 13" [ref=e66]
          - cell [ref=e67]:
            - button "View" [ref=e68] [cursor=pointer]
          - cell [ref=e69]:
            - button "Delete" [ref=e70] [cursor=pointer]
        - row [ref=e71]:
          - rowheader "6a7d80da85b8849b4947223c" [ref=e72]
          - cell [ref=e73]
          - cell "ZARA COAT 3" [ref=e75]
          - cell "$ 11500" [ref=e76]
          - cell "Thu Aug 13" [ref=e77]
          - cell [ref=e78]:
            - button "View" [ref=e79] [cursor=pointer]
          - cell [ref=e80]:
            - button "Delete" [ref=e81] [cursor=pointer]
        - row [ref=e82]:
          - rowheader "6a7d80af85b8849b494720bb" [ref=e83]
          - cell [ref=e84]
          - cell "ZARA COAT 3" [ref=e86]
          - cell "$ 11500" [ref=e87]
          - cell "Thu Aug 13" [ref=e88]
          - cell [ref=e89]:
            - button "View" [ref=e90] [cursor=pointer]
          - cell [ref=e91]:
            - button "Delete" [ref=e92] [cursor=pointer]
        - row [ref=e93]:
          - rowheader "6a7d806885b8849b49471f58" [ref=e94]
          - cell [ref=e95]
          - cell "ZARA COAT 3" [ref=e97]
          - cell "$ 11500" [ref=e98]
          - cell "Thu Aug 13" [ref=e99]
          - cell [ref=e100]:
            - button "View" [ref=e101] [cursor=pointer]
          - cell [ref=e102]:
            - button "Delete" [ref=e103] [cursor=pointer]
        - row [ref=e104]:
          - rowheader "6a7d804585b8849b49471e93" [ref=e105]
          - cell [ref=e106]
          - cell "ZARA COAT 3" [ref=e108]
          - cell "$ 11500" [ref=e109]
          - cell "Thu Aug 13" [ref=e110]
          - cell [ref=e111]:
            - button "View" [ref=e112] [cursor=pointer]
          - cell [ref=e113]:
            - button "Delete" [ref=e114] [cursor=pointer]
    - generic [ref=e115]: "* If orders Will be more than 7 your last order will get deleted"
  - generic [ref=e117]:
    - button "Go Back to Shop" [ref=e118] [cursor=pointer]
    - button "Go Back to Cart" [ref=e119] [cursor=pointer]
```

# Test source

```ts
  1  | class OrdersHistoryPage {
  2  |   constructor(page) {
  3  |     this.page = page;
  4  |     this.ordersTable = page.locator("tbody");
  5  |     this.rows = page.locator("tbody tr");
  6  |     this.orderIdDetails = page.locator(".col-text");
  7  |   }
  8  | 
  9  |   async searchOrderAndSelect(orderId) {
  10 |     await this.page.locator("tbody").waitFor();
  11 |     const rows = await this.page.locator("tbody tr");
  12 | 
  13 |     for (let i = 0; i < (await rows.count()); ++i) {
  14 |       const rawOrderId = await rows.nth(i).locator("th").textContent();
  15 | 
  16 |       if (orderId.includes(rawOrderId)) {
  17 |         await rows.nth(i).locator("button").first().click();
  18 |         break;
  19 |       }
  20 |     }
  21 |   }
  22 | 
  23 |   async getOrderId() {
> 24 |     return await this.orderIdDetails.textContent();
     |                                      ^ TimeoutError: locator.textContent: Timeout 10000ms exceeded.
  25 |   }
  26 | }
  27 | 
  28 | module.exports = { OrdersHistoryPage };
  29 | 
```