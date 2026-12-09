import { test, expect } from '@playwright/test';
   
    test('create new request', async ({ page }) => {
        await page.goto('/login');
        await (page.getByTestId('cs-login-email').getByRole('textbox').fill("john@example.com"));
        await (page.getByTestId('cs-login-password').getByRole('textbox').fill('password123'));
        await (page.getByTestId('cs-login-submit').click());
        await expect(page).toHaveURL('/dashboard');

        // Create new request - page one
        await page.getByRole('link', { name: "New Request" }).click();
        await page.getByRole('textbox', { name: 'Request Title' }).fill('test title');
        await page.getByRole('textbox', { name: 'Description' }).fill('test description test description test description test description test description ');
        await page.getByRole('textbox', { name: 'Date of Request' }).fill('2026-12-01');
        await page.getByRole('combobox', { name: '' }).click();
        await page.getByRole('option', { name: 'Waste Management' }).click();
        await page.getByRole('radio', { name: 'High' }).check();
        await page.getByRole('button', { name: 'Next' }).click();
        await expect (page.getByRole('heading', { name: 'Step 2 of 5: Location Details', level: 6 })).toBeVisible();
        
        // Create new request - page two
        await page.getByRole('textbox', { name: 'Street Address' }).fill('on the street');
        await page.getByRole('textbox', { name: 'City' }).fill('City');
        await page.getByRole('textbox', { name: 'Postal Code' }).fill('9000');
        await page.getByRole('textbox', { name: 'Location Description' }).fill('On the streets of the City');
        await page.getByRole('button', { name: 'Next' }).click();
        await expect (page.getByRole('heading', { name: 'Step 3 of 5: Contact Information', level: 6 })).toBeVisible();

});

    test('filter MyRequests by status and check every visible row has a status', async ({page}) => {
        // Log in
        await page.goto('/login');
        await (page.getByTestId('cs-login-email').getByRole('textbox').fill("john@example.com"));
        await (page.getByTestId('cs-login-password').getByRole('textbox').fill('password123'));
        await (page.getByTestId('cs-login-submit').click());
        await expect(page).toHaveURL('/dashboard');

        // Select MyRequests, declare variable that stores roles of type 'combobox', expects to have 5 of that type, clicks on the first - Status.
        // Selects option - Submitted.
        // Selecting the status dropdown without data-testid is hard :(
        await page.getByRole('link', { name: "My Requests" }).click();
        const requestCategories = page.getByRole('combobox');
        await expect(requestCategories).toHaveCount(5);
        await requestCategories.first().click();
        await page.getByRole('option', { name: 'Submitted' }).click();

        // Thinking how to select the request grid i found rowgroups is grouping this.
        // Moved the two rowgroups in const so i can select specific one with .nth
        const rowGroup = page.getByRole('rowgroup');
        await expect(rowGroup).toHaveCount(2);

        // Rowgroups start to count from 0 apparently so nth(1) is second rowgroup where the grid of requests is.
        // I put all rows from that rowgroup in a const becuase i can.
        const rows = rowGroup.nth(1).getByRole('row');
        await expect(rows).toHaveCount(7);

        // For loop to go through all rows and look for cells with name 'Submitted' to be visible - the status i selected above.
        for (const row of await rows.all()) {
            await expect(row.getByRole('cell', {name: 'Submitted'})).toBeVisible();
        }

});
