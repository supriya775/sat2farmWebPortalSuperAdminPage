const {expect}= require('@playwright/test');


class Superadmindetails{
    constructor(page)
    {
        this.page=page;
        this.adminDetails=page.getByText("Admin Details",{exact:true});
        this.adminfirstname=page.locator("//div[@id='franchdata']//p[normalize-space()='Testing z']");
        this.farmerfirstname=page.locator("//div[@id='farm_details_section']//p[normalize-space()='test1 s']");
        this.farmerheading=page.getByText("Farmers",{exact:true});
        this.myfarmsheading=page.getByText("My Farms",{exact:true});

    }

    async verifyAdminDetails(){
        await expect(this.adminDetails).toBeVisible({
              timeout: 30000
        });
        await expect(this.adminDetails).toHaveText("Admin Details");

    }

    async adminClick(){
        await this.adminfirstname.click();
        await expect(this.farmerheading).toBeVisible({
            timeout:30000
        });
        await expect(this.farmerheading).toHaveText("Farmers");
    }

    async farmerClick(){
        await this.farmerfirstname.click();
        await expect(this.myfarmsheading).toBeVisible({
            timeout:30000
        });
        await expect(this.myfarmsheading).toHaveText("My Farms");
    }

}
module.exports=Superadmindetails;