import {test} from "@playwright/test"
test ('leaftaps edit lead',async({page})=>{
   await page.goto("http://leaftaps.com/opentaps/control/main")
   //await page.getByText('Username',{exact:true}).fill('democsr2');
   await page.getByRole('textbox',{name:'Username'}).fill('democsr2');
    await page.getByText('Password',{exact :true}).fill('crmsfa');
    await page.locator('//input[@class="decorativeSubmit"]').click();
    await page.waitForTimeout(1000)
    await page.locator('//div[@id="label"]').click();
    await page.locator('//a[@href="/crmsfa/control/leadsMain"]').click();
    await page.waitForTimeout(2000);
    //await page.locator('//a[@id="ext-gen498"]').click()
    //await page.locator('//a[@href="href="/crmsfa/control/createLeadForm"]').click();
    await page.locator('//a[text()="Create Lead"]').click();
    await page.waitForTimeout(40000);
    await page.locator('//table/tbody/tr/td[2]//input[@id="createLeadForm_companyName"]').fill("CTS");
    await page.locator('//input[@id="createLeadForm_firstName"]').fill("Nila");
    await page.locator('//input[@id="createLeadForm_lastName"]').fill("Venkat");
    await page.locator('.smallSubmit').click();
    //await page.locator('//input[@id="ext-gen509"]').click()
    await page.getByRole('link',{name:'Edit'}).click();
    //await page.locator('//a[@id="ext-gen514"]').click();
    //await page.waitForTimeout(30000);
    await page.locator('//input[@id="updateLeadForm_companyName"]').fill("TCS");
    //await page.waitForTimeout(30000);
    await page.locator('//input[@value="Update"]').click();

} )