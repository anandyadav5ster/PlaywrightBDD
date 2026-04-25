// Generated from: features\test_one.feature
import { test } from "../../steps/fixture.ts";

test.describe('Validate google application', () => {

  test('Open google application', { tag: ['@regression'] }, async ({ Given, When, Then, page }) => { 
    await Given('launch the application', null, { page }); 
    await When('open the flipkart application', null, { page }); 
    await Then('validate the homepage', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\test_one.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":4,"tags":["@regression"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given launch the application","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When open the flipkart application","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then validate the homepage","stepMatchArguments":[]}]},
]; // bdd-data-end