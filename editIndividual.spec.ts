import {test,expect} from "@playwright/test"
test('Edit Individual in Sales Force',async({page})=>{
    await page.goto("https://login.salesforce.com/")
    await page.locator('//a[@class="slds-button slds-button_brand slds-button_stretch gid-username-link gid-button"]').click()
    await page.getByRole('textbox',{name:"username"}).fill("nbswethababuji.2aab05329c0d@agentforce.com")
    await page.locator('//input[@id="Login"]').click()
    await page.getByLabel('Password').fill("Swethakissan@12")
    await page.locator('//input[@id="Login"]').click()
    await page.waitForTimeout(10000)
    await page.locator('.slds-r4').click()
    await page.getByRole('button',{name:"View All Applications"}).click()
    await page.locator('a[data-label="Individuals"] ').click()
    await page.locator('div[class="slds-grid"] a[title="Hari"]').click();
    await page.locator('//div[@title="Edit"]').click()
    await page.locator('//label[text()="Salutation"]').click()
    await page.getByRole('option',{name:"Mr.",exact:true}).click()
    await page.getByPlaceholder('First Name').fill("Venkat")
    //await page.getByRole('button',{name:"Save"}).click()
     await page.locator('button[title="Save"]').click()

    await expect(page.locator('//div[contains(text(),"Venkat")]')).toBeVisible()
})
