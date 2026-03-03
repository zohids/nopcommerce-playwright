import { Locator, Page } from "@playwright/test";
import { BasePage } from "./base.page";

export class HomePage extends BasePage {
    readonly loginLink: Locator
    readonly registerLink: Locator
    readonly searchInput: Locator
    readonly searchButton: Locator

    constructor(page: Page) {
        super(page)

        this.loginLink = page.locator('//a[text()="Log in"]')
        this.registerLink = page.locator('//a[text()="Register"]')
        this.searchInput = page.locator('#small-searchterms')
        this.searchButton = page.locator('//button[text()="Search"]')
    }

    async open() {
        await this.navigate('/')
    }

    async clickLogin() {
        await this.loginLink.click()
    }

    async clickRegister() {
        await this.registerLink.click()
    }

    async searchProduct(productName: string) {
        await this.searchInput.fill(productName)
        await this.searchButton.click()
    }
}