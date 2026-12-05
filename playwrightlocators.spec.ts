import {test ,expect} from "@playwright/test"
test ('Playwright locators',async({page})=>{
    await page.goto("https://parabank.parasoft.com/parabank/index.htm")
    await page.getByRole('link', {name:'Forgot login info?'}).click();
    await expect (page.getByAltText('ParaBank')).toBeVisible();
    await page.getByText('Locations',{exact:true}).first().click();
    //await expect (page.getByAltText('Search')).toBeVisible();
    await page.locator('svg').nth(1).click();
    //await page.getByRole('button', {name:'search'}).nth(5).click();
    //await page.getByPlaceholder('Search keywords',{exact:true}).first().fill("chennai");
    //await //page.getByRole('textbox',{name:'Search Keywords'}).fill("Chennai");
    await page.locator('input[name="search"]').fill('chennai');
    //await page.locator('//input[class="bg-white w-full p-[5rem_12rem] border border-grey75 placeholder:text-[16rem]"]').fill("Chennai");

})





