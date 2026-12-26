import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "./basePg";
import { toCents } from "../utils/money";

const COLUMN = { price: 1, subTotal: 3 } as const;

export class CartPage extends BasePage {
  readonly total: Locator;

  constructor(page: Page) {
    super(page);
    this.total = this.page.locator('.total');
  }

  elements = {
    table: this.page.getByRole('table'),
    rows: this.page.locator('tr.cart-item'),
    row: this.page.getByRole('table').getByRole('row'),
    columns: this.page.locator('tr.cart-item>td'),
    column: this.page.getByRole('table').getByRole('cell'),
  };

  cell(product: string, column: keyof typeof COLUMN): Locator {
    return this.page.locator('tr.cart-item').filter({hasText: product}).getByRole('cell').nth(COLUMN[column]);
  };

  async totalCents():Promise<number>{
    return toCents(await this.total.innerText());
  };

  async validateProductPriceOnCartPg(product: string, expectedPrice: string) {
    const priceCell = this.elements.row.filter({hasText:product}).getByRole('cell').nth(1);
    await expect(priceCell).toContainText(expectedPrice);
    //const item = this.elements.column.within(this.elements.row.filter({hasText:product}));
    // const row = this.page.locator(`tr:has-text("${product}")`);
    // await expect(row.locator('td').nth(1)).toContainText(expectedPrice);
  }

  async validateSubtotalProductPrice(productName: string, expectedSubtotal: string) {
    // const row = this.page.locator(`tr:has-text("${productName}")`);
    // await expect(row.locator('td').nth(3)).toContainText(expectedSubtotal);
    const subTotalCell = this.elements.row.filter({hasText:productName}).getByRole('cell').nth(3);
    await expect(subTotalCell).toHaveText(expectedSubtotal);

    const subTotalValue = await subTotalCell.textContent();
    const subtotalNumber = Number(subTotalValue?.replace('$', ''));
    const expectedSubTotalNum = Number(expectedSubtotal.replace('$', ''));
    expect(subtotalNumber).toBe(expectedSubTotalNum);
    return subtotalNumber;

    };

  async validateTotalPrice(expectedTotal: number) {
    
    const total = await this.page.locator('.total').textContent();
    const totalValue = Number(total?.replace('Total: ', '').replace('$', ''));
    expect(totalValue).toBe(expectedTotal);
  }
  
}