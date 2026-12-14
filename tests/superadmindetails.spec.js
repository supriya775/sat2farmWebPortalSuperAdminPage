const {test,expect}= require('@playwright/test');
const Loginpage=require('../pages/Loginpage');
const Superadmindetails=require('../pages/Superadmindetails');

test("Super Admin Details Page",async({page})=>{
    const loginpage=new Loginpage(page);
    const superadmindetails= new Superadmindetails(page);
  
    await loginpage.open();
    await loginpage.NavigatorLogin("1111199990","test@9990");

    await superadmindetails.verifyAdminDetails();
})
