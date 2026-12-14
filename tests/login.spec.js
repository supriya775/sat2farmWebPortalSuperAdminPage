const {test,expect}=require('@playwright/test');
const Loginpage=require('../pages/Loginpage');
test('Login test', async({page})=>{
    const loginpage=  new Loginpage(page);
    await loginpage.open();
    await loginpage.NavigatorLogin("1111199990","test@9990");
    await expect(page).toHaveURL("https://www.sat2farm.com/superAdmin.php");
});