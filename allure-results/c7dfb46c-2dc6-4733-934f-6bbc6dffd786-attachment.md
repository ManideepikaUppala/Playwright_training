# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: smoke/managecatagorytest.spec.js >> manage category - create edit delete category >> Category all actions test
- Location: tests/smoke/managecatagorytest.spec.js:11:5

# Error details

```
ReferenceError: CoursePage is not defined
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6] [cursor=pointer]:
        - img "logo" [ref=e7]
        - heading "Learn Automation Courses" [level=1] [ref=e8]
      - generic [ref=e9]:
        - button "Cart" [ref=e10] [cursor=pointer]
        - generic [ref=e11]: Manage
        - img "menu" [ref=e12] [cursor=pointer]
        - generic [ref=e13]:
          - generic [ref=e14]:
            - text: Learn Automation Courses
            - img "delete" [ref=e15] [cursor=pointer]
          - generic [ref=e16]:
            - link "Home" [ref=e17] [cursor=pointer]:
              - /url: /
            - link "Practise" [ref=e19] [cursor=pointer]:
              - /url: /practise
            - button "Sign out" [active] [ref=e21] [cursor=pointer]
  - generic [ref=e27]:
    - generic [ref=e28]:
      - heading "Learn Automation By Mukesh Otwani" [level=3] [ref=e29]
      - heading "©2023 All rights reserved" [level=2] [ref=e30]
    - generic [ref=e31] [cursor=pointer]:
      - link [ref=e32]:
        - /url: https://youtube.com/MukeshOtwani
      - link [ref=e36]:
        - /url: https://twitter.com/MukeshOtwani
      - link [ref=e39]:
        - /url: https://www.linkedin.com/in/mukesh-otwani-93631b99/
      - link [ref=e42]:
        - /url: https://www.facebook.com/groups/256655817858291
```

# Test source

```ts
  1  | import{test as base,expect} from "@playwright/test"
  2  | 
  3  | import {LoginPage} from "../Pages/loginpage"
  4  | import {DashboardPage} from "../Pages/dashboardpage"
  5  | 
  6  | const test=base.extend({
  7  |             loginPage:async ({page},use)=>
  8  |             {
  9  |                 const loginPage=new LoginPage(page)
  10 |                 await use(loginPage)
  11 |             }
  12 |             ,
  13 |             loggedInUser:async ({page},use)=>{
  14 |                 
  15 |                 const loginPage=new LoginPage(page)
  16 |                 await loginPage.goto('/login')
  17 |                 await loginPage.loginToApplication("admin@email.com","admin@123")
  18 |                 
  19 |                 await use(loginPage)
  20 | 
  21 |                 const dashboardPage=new DashboardPage(page)
  22 |                 await dashboardPage.logoutFromApplication()
  23 |                 
  24 |             },
  25 | 
  26 |             dashboardPage: async ({page},use)=>{
  27 |                 const dashboardPage=new DashboardPage(page)
  28 |                 await use(dashboardPage)
  29 |             },
  30 | 
  31 |            CoursePage: async ({ page }, use) => {
> 32 |            const coursePage = new CoursePage(page);
     |                               ^ ReferenceError: CoursePage is not defined
  33 |            await use(coursePage);
  34 |            },
  35 |             registrationPage: async ({page},use)=>{
  36 |                 const registrationPage=new RegistrationPage(page)
  37 |                 await use(registrationPage)     
  38 |             }
  39 | 
  40 | 
  41 | })
  42 | 
  43 | export {test,expect}
  44 | 
  45 | 
  46 | 
  47 | 
  48 | 
  49 | 
  50 | 
  51 | 
  52 | 
```