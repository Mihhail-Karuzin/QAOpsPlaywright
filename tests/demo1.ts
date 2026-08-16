import { expect, type Locator, type Page } from "@playwright/test";

let message1: string = "Hello";
message1 = "2";
console.log(message1);

let age1: number = 20;
console.log(age1);

let isActive: boolean = false;

let numbers1: number[] = [1, 2, 3];

let data: any = "this could be anything";
// if you're don't know data type
data = 42;

// Declaring functions:
function add(a: number, b: number): number {
  return a + b;
}

add(2, 3);

//object:

let user: { name: string; age: number; location: string } = {
  name: "Bob",
  age: 34,
  location: "Delhi",
};
user.location = "Mumbay";

//Class:

class CartPage {
  page: Page;
  cartProducts: Locator;
  productsText: Locator;
  constructor(page: any) {
    this.page = page;
    this.cartProducts = page.locator("div li").first();
    this.productsText = page.locator(".card-body b");
    this.cart = page.locator("[routerlink*='cart']");
    this.orders = page.locator("button[routerlink*='myorders']");
    this.checkout = page.locator("text=Checkout");
  }
}
