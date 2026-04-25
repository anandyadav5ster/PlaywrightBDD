// Generated from: features\login.feature
import { test } from "../../steps/fixture.ts";

test.describe('Validate login functionality', () => {

  test.beforeEach('Background', async ({ Given, page }, testInfo) => { if (testInfo.error) return;
    await Given('Open the application', null, { page }); 
  });
  
  test('Verify login with valid credentials', { tag: ['@smoke', '@valid'] }, async ({ When, Then, And, page }) => { 
    await When('I login with valid credentials', null, { page }); 
    await And('Click on login button', null, { page }); 
    await Then('verify the login successfully', null, { page }); 
  });

  test('Verify login with incorrect password', { tag: ['@smoke', '@invalidcredentials'] }, async ({ When, Then, And, page }) => { 
    await When('Enter wrong credentials', null, { page }); 
    await And('Click on login button', null, { page }); 
    await Then('verify the login fails with an error', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":8,"tags":["@smoke","@valid"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Open the application","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"When I login with valid credentials","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"And Click on login button","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"Then verify the login successfully","stepMatchArguments":[]}]},
  {"pwTestLine":16,"pickleLine":20,"tags":["@smoke","@invalidcredentials"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Open the application","isBg":true,"stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":22,"keywordType":"Action","textWithKeyword":"When Enter wrong credentials","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":23,"keywordType":"Action","textWithKeyword":"And Click on login button","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":24,"keywordType":"Outcome","textWithKeyword":"Then verify the login fails with an error","stepMatchArguments":[]}]},
]; // bdd-data-end