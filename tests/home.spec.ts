import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/home.page'

test('User can open homepage and see correct title', async ({ page }) => {
    const homePage = new HomePage(page)

    await homePage.open()

    const title = await homePage.getTitle()
     expect(title).toContain('nopCommerce')
})