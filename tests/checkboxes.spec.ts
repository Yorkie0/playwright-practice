import {test, expect} from '@playwright/test';

test('CB-001 Default State on Load', async ({page})=>{
    await page.goto('https://the-internet.herokuapp.com/checkboxes');
    // Expected Box 1 is not ticked
    const box1 = page.getByRole('checkbox').first();
    await expect(box1).not.toBeChecked();

    // Expected Box 2 is ticked
    const box2=page.getByRole('checkbox').nth(1);
    await expect(box2).toBeChecked();


})

test('CB-002 Tick box 1 leaves box 2 ticked', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/checkboxes');
    //Expected Box 1 is ticked
    const box1 = page.getByRole('checkbox').first();
    await box1.check();
    await expect(box1).toBeChecked();
    //Checkbox 2 stays ticked
    const box2 = page.getByRole('checkbox').nth(1);
    await expect(box2).toBeChecked();
})

test('CB-003 Untick Box 2', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/checkboxes');
    //Expected Box 2 is unticked
    const box2 = page.getByRole('checkbox').nth(1);
    await box2.uncheck();
    await expect(box2).not.toBeChecked();
})

test('CB-004 Tick box 1, untick box 1', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/checkboxes');
    //Box 1 is checked, then unchecked, Box1 should remain unchecked
    const box1 = page.getByRole('checkbox').first();
    await box1.check();
    await expect(box1).toBeChecked();
    await box1.uncheck();
    await expect(box1).not.toBeChecked();
})

test('CB-005 Both Checkboxes ticked', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/checkboxes');
    //Checking if both boxes are checked
    const box1 = page.getByRole('checkbox').first();
    await box1.check();
    await expect(box1).toBeChecked();
    const box2 = page.getByRole('checkbox').nth(1);
    await box2.check();
    await expect(box2).toBeChecked();
})

test('CB-006 Both Checkboxes Unticked', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/checkboxes');
    //Checking if Box 1 is unchecked
    const box1 = page.getByRole('checkbox').first();
    await box1.uncheck();
    await expect(box1).not.toBeChecked();
    const box2 = page.getByRole('checkbox').nth(1);
    await box2.uncheck();
    await expect(box2).not.toBeChecked();
})

test('CB-007 State does not persist after reload', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/checkboxes');
    //Check if the state does not persist when the user reloads the page
    const box1 = page.getByRole('checkbox').first();
    await box1.check();
    await expect(box1).toBeChecked();
    await page.goto('https://the-internet.herokuapp.com/checkboxes');
    await expect(box1).not.toBeChecked();
})