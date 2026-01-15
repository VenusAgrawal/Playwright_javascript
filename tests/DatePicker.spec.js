import {test, expect} from '@playwright/test'

test ("Select date from calender", async({page})=> {

await page.goto('https://testautomationpractice.blogspot.com/')

// 1. first method- to fill the data in the date input tab
//await page.fill('#datepicker', '01/14/2026')
//await page.locator("//input[@id ='datepicker']").fill("01/14/2026")

//2. second method- use while loop and compare the year, month, date initialised
const year = "2026"
const month = "January"
const date = "14"
await page.click("#datepicker")   // to open the calender

while (true)
{
    const currentyear = await page.locator("//span[@class='ui-datepicker-year']").textContent()
    const currentmonth = await page.locator("//span[@class='ui-datepicker-month']").textContent()

    if (currentyear == year && currentmonth == month)
    {
        break
    }
    await page.locator("//a[@title='Next']").click() // if the condition doesnot match click the next button
   // await page.locator("//a[@title='Prev']").click()    // for selecting previous month
}

const dates = await page.$$("//a[@class='ui-state-default']")  // to get all the dates as array

// to select the particular date using loop
/*
for (const dt of dates)
{
    if( await dt.textContent() == date)
    {
        await dt.click()
        break
    }
}*/

// select date by clicking on particular date
await page.click(`//a[@class='ui-state-default'][text()='${date}']`)
await page.waitForTimeout(3000)
})