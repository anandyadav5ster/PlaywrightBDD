@smoke
Feature: Validate login functionality

  Background:
    Given Open the application

  @valid
  Scenario: Verify login with valid credentials
    # Given Open the application
    When I login with valid credentials
    And Click on login button
    Then verify the login successfully


# Examples:
#     | username      | password     |
#     | standard_user | secret_sauce |    

  @invalidcredentials
  Scenario: Verify login with incorrect password
    # Given Open the application
    When Enter wrong credentials
    And Click on login button
    Then verify the login fails with an error

