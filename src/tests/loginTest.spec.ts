
import {test} from "@playwright/test";
import LoginPage from "../pages/LoginPage";

test("Login Test", async ({page}) => {

    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.fillUsername("saranyamai24.sridharan.5c610a7f1a3f@agentforce.com");
    await loginPage.fillPassword("October@2017");
    //await loginPage.clickLoginButton();

    const homePage = await loginPage.clickLoginButton();
    await homePage.expectVerifyTitleToBeVisible();



})