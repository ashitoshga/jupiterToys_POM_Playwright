import { test as base, expect } from '@playwright/test';
import { BasePage } from '../pages/basePg';
import { ContactPage } from '../pages/contactPg';
import { HomePage } from '../pages/homePg';
import { ShopPage } from '../pages/shopPg';
import { CartPage } from '../pages/cartPg';
import { NavigationBar } from '../components/NavBar';

type myFixtures = {
    basePage: BasePage;
    contactPage: ContactPage;
    homePage: HomePage;
    shopPage: ShopPage;
    cartPage: CartPage;
    navigationBarPage: NavigationBar;
}

export const test = base.extend<myFixtures>({
    basePage: async({page}, use)=>{
        const basePg = new BasePage(page);
        await use(basePg);
    },
    navigationBarPage: async({page}, use)=>{
        const navigationBarPage = new NavigationBar(page);
        await use(navigationBarPage);
    },
    contactPage: async({page}, use)=>{
        const contactPg = new ContactPage(page);
        await use(contactPg);
    },
    homePage: async({page}, use)=>{
        const homePg = new HomePage(page);
        await use(homePg);
    },
    shopPage: async({page}, use)=>{
        const shopPg = new ShopPage(page);
        await use(shopPg);
    },
    cartPage: async({page}, use)=>{
        const cartPg = new CartPage(page);
        await use(cartPg);
    }

});

export {expect} from '@playwright/test';