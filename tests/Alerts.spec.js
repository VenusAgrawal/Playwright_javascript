import {test, expect}  from '@playwright/test'

test ("Alerts with OK", async({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/")

//dialog window handler-enabling alert handling
page.on('dialog', async dialog=>{
    // to verfiy the type of alert
    expect (dialog.type()).toContain('alert')
    // to verify message of the alert
    expect(dialog.message()).toContain('I am an alert box!')
    // close the dialog
    await dialog.accept()
})

await page.click("//button[@id='alertBtn']")

})