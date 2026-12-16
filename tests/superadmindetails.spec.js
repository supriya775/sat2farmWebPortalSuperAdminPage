
const { test, expect } = require('@playwright/test');
const Loginpage = require('../pages/Loginpage');
const Superadmindetails = require('../pages/Superadmindetails');
const Farmfeatures = require('../pages/Farmfeatures');

test.describe("Super Admin Login and Farm features", () => {

    test("Complete Super Admin Farm Workflow", async ({ page }) => {

        test.setTimeout(240000);

        const loginpage = new Loginpage(page);
        const superadmindetails = new Superadmindetails(page);
        const farmfeatures = new Farmfeatures(page);

        // STEP 1: Login
        await loginpage.open();

        await loginpage.NavigatorLogin(
            "1111199990",
            "test@9990"
        );

        // STEP 2: Verify Admin Details
        await superadmindetails.verifyAdminDetails();

        // STEP 3: Admin Click
        await superadmindetails.adminClick();

        await expect(page).toHaveURL(
            "https://www.sat2farm.com/admin.php",
            { timeout: 60000 }
        );

        // STEP 4: Farmer Click
        await superadmindetails.farmerClick();

        await expect(page).toHaveURL(
            "https://www.sat2farm.com/user.php",
            { timeout: 60000 }
        );

        // STEP 5: Open Farm
        await farmfeatures.farmClick();

        // STEP 6: Edit Farm Features
        await farmfeatures.editfeature();
        //open farm 
        await farmfeatures.farmClick();

        // STEP 7: Weather Feature
        await farmfeatures.weatherFeature();

        // STEP 8: Crop Calendar Feature
        await farmfeatures.cropCalFeature();

        console.log("Complete Super Admin Farm Workflow Passed");

    });

});
