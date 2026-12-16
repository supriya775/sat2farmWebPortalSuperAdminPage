const logger = require('../utils/logger');
const { expect } = require('@playwright/test');
class Farmfeatures {

    constructor(page) {
        this.page = page;

        this.testfarm = page.locator("//p[contains(text(),'Test2')]");
        this.editbutton = page.getByRole('button', { name: "Edit Details" });

        this.croplist = page.locator('#cropSelect');
        this.cropvarietytextbox = page.locator('#varietyInput');
        this.cropcalenderBtn = page.locator('#sowingDate');

        this.saveBtn = page.getByRole('button', { name: "Save" });
        this.okbtn = page.getByRole('button', { name: "OK" });

        this.weatherBtn = page.locator('#weatherBtn');
        this.cropCalBtn = page.locator('#cropCalBtn');
        this.pestAndDiseaseBtn = page.locator('#pestDiseaseBtn');
        this.soilMoistureBtn = page.locator('#smBtn');
        this.lswiBtn = page.locator('#lswiBtn');
        this.irrigationBtn = page.locator('#irrigationBtn');
        this.imageAdvisoryBtn = page.locator('#imageAdvBtn');
        this.soilReportBtn = page.locator('#soilRepBtn');

        this.weekdays = page.locator("#weekdays");
        this.weatherDetails = page.locator("#weather-details");

        // Verify this ID in Inspect Element
        this.cropcaldata = page.locator("#recommendedActivity");
    }

    // Open farm
    async farmClick() {

        await this.testfarm.waitFor({
            state: 'visible',
            timeout: 60000
        });

        await this.testfarm.scrollIntoViewIfNeeded();

        await this.testfarm.click();

        // Wait until farm details are loaded
        await this.editbutton.waitFor({
            state: 'visible',
            timeout: 60000
        });

        console.log("Farm opened successfully");
    }

    // Edit farm features
    async editfeature() {

        await this.editbutton.click();

        await this.croplist.waitFor({
            state: 'visible',
            timeout: 30000
        });

        await this.croplist.selectOption({
            label: "Banana"
        });

        await this.cropvarietytextbox.waitFor({
            state: 'visible',
            timeout: 30000
        });

        await this.cropvarietytextbox.fill("Banana Variety");

        await this.cropcalenderBtn.fill("2026-12-01");

        await expect(this.saveBtn).toBeVisible({
            timeout: 30000
        });

        await this.saveBtn.click();

        await expect(this.okbtn).toBeVisible({
            timeout: 60000
        });

        await this.okbtn.click();

        console.log("Farm features updated successfully");
    }

    
async weatherFeature() {

    console.log("Waiting for Weather button...");
console.log("Weather count:", await this.weatherBtn.count());

console.log("Weather visible:",
    await this.weatherBtn.isVisible());
console.log("Weather enabled:",
    await this.weatherBtn.isEnabled());
console.log("Current URL:",
    this.page.url());
    await this.weatherBtn.waitFor({
        state: 'visible',
        timeout: 60000
    });
    await this.weatherBtn.scrollIntoViewIfNeeded();
    // Check whether button is enabled
    await expect(this.weatherBtn).toBeEnabled({
        timeout: 60000
    });
    console.log("Weather button is visible and enabled");
    // Click with longer timeout
    await this.weatherBtn.click({
        timeout: 60000
    });
    console.log("Weather button clicked");
    // Wait for weather information
    await expect(this.weatherDetails).toBeVisible({
        timeout: 60000
    });
    await expect(this.weekdays).toBeVisible({
        timeout: 60000
    });
    await this.weatherBtn.scrollIntoViewIfNeeded();
    // Check whether button is enabled
    await expect(this.weatherBtn).toBeEnabled({
        timeout: 60000
    });
    console.log("Weather button for close is visible and enabled");
    // Click with longer timeout
    await this.weatherBtn.click({
        timeout: 60000
    });
    console.log("Weather feature is working fine");
}

    // Crop Calendar feature
    async cropCalFeature() {
    console.log("Opening Crop Calendar...");
    logger.info("Opening Crop Calendar");
    await this.cropCalBtn.waitFor({
        state: 'visible',
        timeout: 30000
    });
    await this.cropCalBtn.click();
    console.log("Crop Calendar clicked. Waiting for  API data...");
    logger.info("Crop Calendar clicked. Waiting for API data");
    // Wait until API response updates the recommended activity
    await this.page.waitForFunction(() => {
        const element = document.querySelector('#recommendedActivity');
        return element &&
               element.innerText.trim().length > 0 &&
               getComputedStyle(element).display !== 'none' &&
               getComputedStyle(element).visibility !== 'hidden';
    }, { timeout: 120000 });
    await expect(this.cropcaldata).toBeVisible();
    await expect(this.cropcaldata).not.toBeEmpty();
    console.log("Crop Calendar data loaded successfully");
    logger.info("Crop Calendar data loaded successfully");
    await this.cropCalBtn.waitFor({
        state: 'visible',
        timeout: 30000
    });
    await this.cropCalBtn.scrollIntoViewIfNeeded();
    await this.cropCalBtn.click();
    console.log("Crop Calendar clicked. Closed successfully");
    logger.info("Crop Calendar clicked. Closed successfully");
}
}

module.exports = Farmfeatures;
