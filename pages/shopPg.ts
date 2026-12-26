import { Page, expect } from "@playwright/test";
import { BasePage } from "./basePg";

export class ShopPage extends BasePage {

  constructor(page: Page) {
    super(page);
  };
  elements = {
      productlistItems: this.page.getByRole('listitem'),
  }

  async buyProduct(productName: string, quantity: number) {
    for (let i = 0; i < quantity; i++) {
    // const prodEle = this.page.locator('li.product', {hasText: productName});
    // await prodEle.getByRole('link', { name: 'Buy' }).click();
    await this.elements.productlistItems.filter({hasText:productName}).getByRole('link', { name: 'Buy' }).click();
    };
  };

  async validateProductPrice(productName: string, expectedPrice: string) {
    // const prodElePrice = this.page.locator('li.product', {hasText: productName});
    // await expect(prodElePrice.locator('.product-price')).toHaveText(expectedPrice);
    await expect(this.elements.productlistItems.filter({hasText:productName}).locator('.product-price')).toHaveText(expectedPrice);
  };
}