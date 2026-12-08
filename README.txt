The test 'login.spec.ts' oerforms 3 tests:

-First test starts the web driver, inputs the URL and checks if the URL is reachaple.
--The base URL is configured in 'playright.config.ts'. The test uses the base URL from the config and ads the login page extention.
--Also checks if the tab title matches the one from the test.

-Second test performs a check for the main login page elements:
--Checks if element data-testid for the login email field is visible.
--Checks if the element data-testid for the password field is visible.
--Checks if the element data-testid for the button is visible.

-Third test verifies that incorrect input data for email or password throws an error.
Locates the email and password elements and inputs data than locates the button elements and performs a click action.
The tests goal is to locate the 'invalid username or password' element that only shows if input data is incorrect.
Thus the input data is incorrect and test is successful.


Configuration for screenshots is turned on in playwright.config.ts so it makes a screenshot for every test result.
Screenshots can be check per test in test-results folder.
