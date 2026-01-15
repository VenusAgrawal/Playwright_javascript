const {test, expect} = require("@playwright/test")

test("Assertions test", async({page})=>{

await page.goto("https://demo.nopcommerce.com/register")

//assertion for verifying the URL- 
await expect(page).toHaveURL("https://demo.nopcommerce.com/register")

//to verify the title of the page
await expect(page).toHaveTitle('nopCommerce demo store. Register')

// to verify that the web element is visible
await expect(page.getByAltText('nopCommerce demo store')).toBeVisible()

// to verify element is enabled/disabled
const searchElement = await page.locator('#small-searchterms')
await expect(searchElement).toBeEnabled()

// to verify radio button/ checkbox is checked
const femaleRadioButton = await page.locator('#gender-female')
// perform click action first on the radio button
femaleRadioButton.click()
await expect(femaleRadioButton).toBeChecked()

// to verify that the status of already checked radio button/ checkbox
const newsletter = await page.locator('#NewsLetterSubscriptions_0__IsActive')
await expect(newsletter).toBeChecked

// to verify the DOM attribute of the element
const registerButton = await page.locator('#register-button')
await expect(registerButton).toHaveAttribute('type', 'submit')

// the element is matching the text, full text should be given
await expect(await page.locator('.page-title h1')).toHaveText('Register') // full test

// the element is matching the paet of the text, partial text 
await expect(await page.locator('.page-title h1')).toContainText('Reg') // partial text

// to check the element have some value eg. the input have some value
const emailinputbox = await page.locator('#Email')
emailinputbox.fill('venus@abc.com')
await expect(emailinputbox).toHaveValue('venus@abc.com')

// to verify list of elements length, eg. used in dropdowns
const options = await page.locator('#customerCurrency option')
await expect(options).toHaveCount(2)
})