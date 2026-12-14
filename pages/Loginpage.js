class Loginpage {
constructor(page)
{
    this.page=page;
    this.username=page.getByPlaceholder("Username");
    this.password=page.getByPlaceholder("Password");
    this.submitButton=page.locator("#submit");

}

async open()
{
    await this.page.goto("https://www.sat2farm.com/index.php",{
        waitUntil:"domcontentloaded",
        timeout:60000
    });

}

async NavigatorLogin(Username,Password)
{
    await this.username.fill(Username);
    await this.password.fill(Password);
    await this.submitButton.click();
}
}
module.exports=Loginpage;