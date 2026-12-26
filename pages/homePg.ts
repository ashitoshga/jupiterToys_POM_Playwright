import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./basePg";

export class HomePage extends BasePage {

  constructor(page: Page) {
    super(page);
  }

  elements = {
    homePageTitleEle: this.page.getByRole('heading', {level:1}),
    contactLink: this.page.getByRole('link', { name: 'Contact' }),
    shopLink: this.page.getByRole('link', { name: 'Shop' , exact: true }),
    cartLink: this.page.getByRole('link', { name: 'Cart' }),
    loginLink: this.page.getByRole('link', { name: 'Login' }),
    homeLink: this.page.getByRole('link', { name: 'Home' })
  };

  async homePageTitle():Promise<Locator> {
    return this.elements.homePageTitleEle;
  }

  async clickOnContactLink() {
    await this.elements.contactLink.click();
  }

  async clickOnShopLink() {
    await this.elements.shopLink.click();
  }

  async clickOnCartLink() {
    await this.elements.cartLink.click();
  }

  async clickOnLoginLink() {
    await this.elements.loginLink.click();
  }

  async clickOnHomeLink() {
    await this.elements.homeLink.click();
  }
}