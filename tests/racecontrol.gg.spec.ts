import {test, expect} from '@playwright/test';

test('RC-001 The Home Page Shows "The Home of Le Mans Ultimate online Racing"', async ({page}) => {
    await page.goto('https://racecontrol.gg/');
    const tagline = page.getByText('The home of Le Mans Ultimate online racing');

    await expect(tagline).toHaveCSS('font-family', /heebo/i);

})

test('RC-002 Sign in Prompt Shows', async ({page}) => {
    await page.goto('https://racecontrol.gg/schedule');

    const heading = page.getByRole('heading', {name: 'Not Logged In'});

    await expect(heading).toBeVisible();
})

test('RC-003 Find a Race Goes to Schedule', async ({ page}) => {
    await page.goto('https://racecontrol.gg/', {waitUntil: 'domcontentloaded'});
    
    await page.getByRole('link', { name: 'Find a Race'}).click();

    await expect(page).toHaveURL(/schedule/);
})

test('RC-004 Reject All button on Cookies banner closes Cookies Pop Up', async ({page}) => {
    await page.goto('https://racecontrol.gg/');

    const heading = page.getByRole('heading', {name: 'We Use Cookies'}); 

    await expect(heading).toBeVisible();

    await page.getByRole('button', {name: 'Reject All'}).click(); 

    await expect(heading).toBeHidden();
})


test('RC-005 Accept All button on Cookies banner closes Cookies Pop Up', async ({page}) => {
    await page.goto('https://racecontrol.gg/', { waitUntil: 'domcontentloaded' });

    const heading = page.getByRole('heading', {name: 'We Use Cookies'}); 

    await expect(heading).toBeVisible();

    await page.getByRole('button', {name: 'Accept All'}).click(); 

    await expect(heading).toBeHidden();
})

test('RC-006 Clicking Privacy Policy link in the Footer takes the user to the Privacy Policy Page', async ({page}) => {
    await page.goto('https://racecontrol.gg/');

    await page.getByRole('link', {name: 'Privacy Policy'}).click();
    
    await expect(page).toHaveURL(/privacy-policy/);
})

test('RC-007 Clicking Terms link in the Footer takes the user to the Terms and Conditions Page', async ({page}) => {
    await page.goto('https://racecontrol.gg/');

    await page.getByRole('link', {name: 'Terms'}).click();
    
    await expect(page).toHaveURL(/terms-and-conditions/);
})

test.describe('News links on desktop', () => {
    test.use({ viewport: { width: 1440, height: 900 } });

    test('RC-008 Header News Link Opens the News Page', async ({page}) => {
        await page.goto('https://racecontrol.gg');

        await page.getByRole('navigation', {name: 'Main Navigation'})
            .getByRole('link', {name: 'News'})
            .click();

        await expect(page).toHaveURL(/news/);
    })

    test('RC-009 Footer News Link Opens News Page', async ({page}) => {
        await page.goto('https://racecontrol.gg');

        await page.getByRole('link', {name: 'News'}).nth(1).click();

        await expect(page).toHaveURL(/news/);
    })

// This is an automated test for a possible bug  that I found whilst manually checking the footer links.
//  Currently The Tutorial & Guides footer link navigates to News. 
// Expected URL to be updated when I find out the actual planned url rather than an educated guess.     
test('RC-010 Footer Tutorial and Guides Link navigates to the correct page', async ({page}) => {
        await page.goto('https://racecontrol.gg')

        await page.getByRole('link', {name:'Tutorials & Guides'}).click();

        await expect(page).toHaveURL(/User-Guides/); 
    })

    //This test checks what happens when the user reloads the news page. 
test('RC-011 User Presses F5 and refreshes the news page', async ({page}) =>{
    await page.goto('https://racecontrol.gg');

    await page.getByRole('navigation', {name: 'Main Navigation'})
            .getByRole('link', {name: 'News'})
            .click();
    
    await expect(page).toHaveTitle('News | RaceControl');

    const response = await page.reload();

    expect(response?.status()).toBe(200);

})
});

// This test checks that the news page loads when you go straight to the address
test('RC-012 News Page loads when opened from its address', async ({page}) =>{
    const response = await page.goto('https://racecontrol.gg/news');

    expect(response?.status()).toBe(200);
});

