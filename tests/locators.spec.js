const {test, expect} = require("@playwright/test")
//another way is to import, same code for above line
//import {test, expect} from "@playwright/test"

test ("locators", async({page})=>{

await page.goto("https://www.demoblaze.com/index.html")
//click on login button
//await page.locator("#login2").click()
//await page.getByText("Log in").click()
await page.click("#login2")

//type user name
//use the css 
//await page.locator("#loginusername").fill("vagrawal")
await page.fill("#loginusername", "vagrawal" )

//type password
await page.fill("#loginpassword", "123456")

//click login button
await page.click("//button[normalize-space()='Log in']")

//verfiy logout button is visible --by xpath
const logoutButton = await page.locator("//a[normalize-space()='Log out']")
await expect(logoutButton).toBeVisible()

await page.close()

})