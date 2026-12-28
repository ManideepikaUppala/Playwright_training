import{test as base,expect} from "@playwright/test"

import {LoginPage} from "../Pages/loginpage"
import {DashboardPage} from "../Pages/dashboardpage"
import { CoursePage } from "../pages/coursepage.js";

const test=base.extend({
            loginPage:async ({page},use)=>
            {
                const loginPage=new LoginPage(page)
                await use(loginPage)
            }
            ,
            loggedInUser:async ({page},use)=>{
                
                const loginPage=new LoginPage(page)
                await loginPage.goto('/login')
                await loginPage.loginToApplication("admin@email.com","admin@123")
                
                await use(loginPage)

              //  const dashboardPage=new DashboardPage(page)
               // await dashboardPage.logoutFromApplication()
                
            },

            dashboardPage: async ({page},use)=>{
                const dashboardPage=new DashboardPage(page)
                await use(dashboardPage)
            },

           coursepage: async ({ page }, use) => {
           const coursePage = new CoursePage(page);
           await use(coursePage);
           },
            registrationPage: async ({page},use)=>{
                const registrationPage=new RegistrationPage(page)
                await use(registrationPage)     
            }

})

export {test,expect}