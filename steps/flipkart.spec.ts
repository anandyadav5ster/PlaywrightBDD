import {Given, When, Then } from './fixture';
import {expect} from 'playwright/test';

Given('launch the application', async ({page}) => {
    await page.goto("https://www.google.com");
});

When('open the flipkart application', async ({page}) => {
 await page.goto("https://www.flipkart.com")
});

Then('validate the homepage', async ({page}) => {
  await expect(page).toHaveURL(/.*flipkart.*/);
});