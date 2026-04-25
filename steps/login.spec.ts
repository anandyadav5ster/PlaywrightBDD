import{expect} from 'playwright/test';
import {Given, When, Then } from './fixture';
import {admin, invalid} from '../users.json';
import { config } from '../config/env.config';

Given('Open the application', async ({page}) => {
//   await page.goto('https://saucedemo.com');
    console.log('DEBUG: The URL is:', config.url);
    console.log('DEBUG: Full Config Object:', JSON.stringify(config));
    await page.goto(config.url);
});

When('I login with valid credentials', async ({page}) => {
    await page.locator('#user-name').fill(admin.username);
    await page.locator('#password').fill(admin.password);
});

When('Click on login button', async ({page}) => {
   await page.locator('#login-button').click();
});

Then('verify the login successfully', async ({page}) => {
   expect(page).toHaveTitle('Swag Labs');
});

When('Enter wrong credentials', async ({page}) => {
   await page.locator('#user-name').fill(invalid.username);
    await page.locator('#password').fill(invalid.password);
});

Then('verify the login fails with an error', async ({page}) => {
    await expect(await page.locator('h3[data-test="error"]')).toBeVisible();
});
