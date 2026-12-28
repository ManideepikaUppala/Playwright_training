
import {test,expect} from "../../fixture/fixture.js"
import {CategoryPage} from "../../Pages/catagorypage.js"
import data from "../../data/json/course.json"

import {CoursePage} from "../../Pages/coursepage.js"




test.describe("manage category - create edit delete category",()=>{
   
    test("Category all actions test", async ({page,loggedInUser,dashboardPage,coursepage})=>
    {
        //flow - run the test > fixture will be loaded as Hooks browser, context , page , loggedInUser , dashboardPage

        // now we are doing steps
       
        await dashboardPage.clickOnManageButton();
        // await dashboardPage.clickOnManageCategory();
        await dashboardPage.clickOnManageCourse();
        await coursepage.clickOnAddNewCourse();

        

        console.log("test is passed");



    });

});