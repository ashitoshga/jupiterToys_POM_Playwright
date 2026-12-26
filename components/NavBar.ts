import { Page } from '@playwright/test';

export class NavigationBar {

    constructor(private readonly page: Page){};

    private link (name: string){
        return this.page.getByRole('link', {name});
    };

    async openShopPage(){
        await this.link('Shop').first().click();
    };

    async openContactPage(){
        await this.link('Contact').click();
    };
    async openCartPage(){
        await this.link('Cart').click();
    };


}