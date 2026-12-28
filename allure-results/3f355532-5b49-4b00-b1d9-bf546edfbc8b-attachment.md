# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: smoke/managecatagorytest.spec.js >> manage category - create edit delete category >> Category all actions test
- Location: tests/smoke/managecatagorytest.spec.js:13:5

# Error details

```
TypeError: dashboardPage.logoutFromApplication is not a function
```

# Page snapshot

```yaml
- generic [ref=e1]:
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
              - button "Sign out" [ref=e21] [cursor=pointer]
    - generic [ref=e24]:
      - heading [level=1] [ref=e25]:
        - img "manage course" [ref=e26]
        - text: Manage Courses
      - generic [ref=e27]:
        - textbox "Search by course name, instructor name or category" [ref=e28]
        - combobox [ref=e29]:
          - option "Name"
          - option "Instructor Name"
          - option "Price"
      - generic [ref=e30]:
        - button [ref=e31] [cursor=pointer]:
          - text: Delete Courses
          - img "delete" [ref=e32]
        - button [ref=e33] [cursor=pointer]:
          - text: Activate Courses
          - img "activate" [ref=e34]
        - button [ref=e35] [cursor=pointer]:
          - text: Deactivate Courses
          - img "deactivate" [ref=e36]
        - button [ref=e37] [cursor=pointer]:
          - text: Add New Course
          - img "add" [ref=e38]
    - generic [ref=e41]:
      - generic [ref=e42]:
        - heading "Learn Automation By Mukesh Otwani" [level=3] [ref=e43]
        - heading "©2023 All rights reserved" [level=2] [ref=e44]
      - generic [ref=e45] [cursor=pointer]:
        - link [ref=e46]:
          - /url: https://youtube.com/MukeshOtwani
        - link [ref=e50]:
          - /url: https://twitter.com/MukeshOtwani
        - link [ref=e53]:
          - /url: https://www.linkedin.com/in/mukesh-otwani-93631b99/
        - link [ref=e56]:
          - /url: https://www.facebook.com/groups/256655817858291
  - dialog [active] [ref=e60]:
    - generic [ref=e61]:
      - generic [ref=e62]:
        - generic [ref=e63]: Add New Course
        - button "Close" [ref=e64] [cursor=pointer]
      - generic [ref=e65]:
        - heading "Thumbnail" [level=3] [ref=e66]
        - button "Choose File" [ref=e67]
        - heading "Course Name" [level=3] [ref=e68]
        - textbox [ref=e69]
        - heading "Description" [level=3] [ref=e70]
        - textbox [ref=e71]
        - generic [ref=e72]:
          - generic [ref=e73]:
            - heading "Instructor" [level=3] [ref=e74]
            - textbox [ref=e75]
          - generic [ref=e76]:
            - heading "Price" [level=3] [ref=e77]
            - textbox [ref=e78]: "0"
        - generic [ref=e79]:
          - generic [ref=e80]:
            - heading "Starts From" [level=3] [ref=e81]
            - textbox [ref=e84]: 12/21/2026
          - generic [ref=e85]:
            - heading "Ends On" [level=3] [ref=e86]
            - textbox [ref=e89]: 01/21/2027
        - generic [ref=e91]:
          - heading "Permanent" [level=3] [ref=e92]
          - checkbox [ref=e93]
        - heading "Category" [level=3] [ref=e94]
        - button [ref=e95] [cursor=pointer]:
          - generic [ref=e96]:
            - text: Select Category
            - img "select category" [ref=e97]
      - generic [ref=e98]:
        - button "Cancel" [ref=e99] [cursor=pointer]
        - button "Save" [ref=e100] [cursor=pointer]
```

# Test source

```ts
  1  | import{test as base,expect} from "@playwright/test"
  2  | 
  3  | import {LoginPage} from "../Pages/loginpage"
  4  | import {DashboardPage} from "../Pages/dashboardpage"
  5  | import { CoursePage } from "../pages/coursepage.js";
  6  | 
  7  | const test=base.extend({
  8  |             loginPage:async ({page},use)=>
  9  |             {
  10 |                 const loginPage=new LoginPage(page)
  11 |                 await use(loginPage)
  12 |             }
  13 |             ,
  14 |             loggedInUser:async ({page},use)=>{
  15 |                 
  16 |                 const loginPage=new LoginPage(page)
  17 |                 await loginPage.goto('/login')
  18 |                 await loginPage.loginToApplication("admin@email.com","admin@123")
  19 |                 
  20 |                 await use(loginPage)
  21 | 
  22 |                 const dashboardPage=new DashboardPage(page)
> 23 |                 await dashboardPage.logoutFromApplication()
     |                                     ^ TypeError: dashboardPage.logoutFromApplication is not a function
  24 |                 
  25 |             },
  26 | 
  27 |             dashboardPage: async ({page},use)=>{
  28 |                 const dashboardPage=new DashboardPage(page)
  29 |                 await use(dashboardPage)
  30 |             },
  31 | 
  32 |            coursepage: async ({ page }, use) => {
  33 |            const coursePage = new CoursePage(page);
  34 |            await use(coursePage);
  35 |            },
  36 |             registrationPage: async ({page},use)=>{
  37 |                 const registrationPage=new RegistrationPage(page)
  38 |                 await use(registrationPage)     
  39 |             }
  40 | 
  41 | })
  42 | 
  43 | export {test,expect}
```