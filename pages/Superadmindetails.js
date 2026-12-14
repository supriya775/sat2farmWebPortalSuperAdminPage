const {expect}= require('@playwright/test');


class Superadmindetails{
    constructor(page)
    {
        this.page=page;
        this.adminDetails=page.getByText("Admin Details",{exact:true});
        this.adminfirstname=page.locator("//div[@id='franchdata']//p[normalize-space()='Testing z']");
    }

    async verifyAdminDetails(){
        await expect(this.adminDetails).toBeVisible({
              timeout: 30000
        });
        await expect(this.adminDetails).toHaveText("Admin Details");

    }

    async adminclick(){
        await this.adminfirstname.click();
    }

}
module.exports=Superadmindetails;