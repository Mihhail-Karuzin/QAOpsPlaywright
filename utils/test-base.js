const base = require("@playwright/test");

exports.customtest = base.test.extend({
  testDataForOrder: {
    username: "mihhail.karuzin.est@gmail.com",
    password: "FvV9@kqh.TCwnnQ",
    productName: "ADIDAS ORIGINAL",
  },
});
