import { test, expect } from "../fixtures/Fixture";
import { products, testData } from "../test-data/testData";
import { formatPrice } from "../utils/money";

test.describe('Shop Tests Suite', () => {
  test('TestCase 1 - cart shows correct prices, subtotals and total', {tag: ['@smoke'] }, async ({ page, navigationBarPage, shopPage, cartPage })=>{
      await page.goto('/');
      await navigationBarPage.openShopPage();
      for(const {name, quantity } of products){
        await shopPage.buyProduct(name, quantity);
      };

      await navigationBarPage.openCartPage();
      for(const {name, priceCents, quantity} of products){
        await expect(cartPage.cell(name, 'price')).toHaveText(formatPrice(priceCents));
        await expect(cartPage.cell(name, 'subTotal')).toHaveText(formatPrice(priceCents*quantity));
      };

      const expected = products.reduce((sum, p)=> sum + p.priceCents*p.quantity, 0);
      await expect.poll(()=> cartPage.totalCents()).toBe(expected);
  });

  test('TestCase 2 - verify error message for invalid and valid data', {tag: ['@smoke', '@regression'] }, async ({ homePage, contactPage }) => {

    await homePage.navigateToHomePage();
    await expect(await homePage.homePageTitle()).toHaveText('Jupiter Toys');
    await homePage.clickOnContactLink();
    await contactPage.submitContactForm();
    await contactPage.validateErrorMessage();
    
    await contactPage.fillContactForm(testData.contactForm.forename, testData.contactForm.email, testData.contactForm.message);
    await contactPage.validateErrorMessageRemoved();
    
    await contactPage.submitContactForm();
    await contactPage.getSuccessMessage(testData.contactForm.forename);
  });

//test.describe.configure({ mode: 'default' });
test.setTimeout(60000); 

    //Run the test 4 times
  for(let i=1; i<5; i++) {
  test('Test Case 3 - Running test for ' + (i) + ' ' +'time' , {tag: '@regression'}, async ({homePage, contactPage}) => {
    await homePage.navigateToHomePage();
    await homePage.clickOnContactLink();
    await contactPage.fillContactForm(testData.contactForm.forename, testData.contactForm.email, testData.contactForm.message);
    await contactPage.submitContactForm();
    await contactPage.getSuccessMessage(testData.contactForm.forename);
  });
  };

  test('TestCase 4 - Buy products and verify total', {tag: '@regression'}, async ({homePage, cartPage, shopPage}) => {
    await homePage.navigateToHomePage();
    await homePage.clickOnShopLink();
    await shopPage.buyProduct('Stuffed Frog', 2);
    await shopPage.buyProduct('Fluffy Bunny', 5);
    await shopPage.buyProduct('Valentine Bear', 3);
    await shopPage.validateProductPrice('Valentine Bear', '$14.99');
    await homePage.clickOnCartLink();
    //product price for each product
    await cartPage.validateProductPriceOnCartPg('Stuffed Frog', '$10.99');
    await cartPage.validateProductPriceOnCartPg('Fluffy Bunny', '$9.99');
    await cartPage.validateProductPriceOnCartPg('Valentine Bear', '$14.99');
    //subtotal price for each product
    const subTotal1 = await cartPage.validateSubtotalProductPrice('Stuffed Frog', '$21.98');
    const subTotal2 = await cartPage.validateSubtotalProductPrice('Fluffy Bunny', '$49.95');
    const subTotal3 = await cartPage.validateSubtotalProductPrice('Valentine Bear', '$44.97');
    //total price
    const expectedTotal = subTotal1 + subTotal2 + subTotal3;
    await cartPage.validateTotalPrice(expectedTotal);
  });
});
