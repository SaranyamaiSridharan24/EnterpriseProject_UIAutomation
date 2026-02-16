
import { Page, expect } from "@playwright/test";
export default class HomePage
{
    private readonly verifyTitleLocator = "Verify";

    constructor (private page: Page)
    {

    }

    async expectVerifyTitleToBeVisible()
    {
        await expect(this.page.getByTitle(this.verifyTitleLocator)).toBeVisible({timeout:15000});
    }

}