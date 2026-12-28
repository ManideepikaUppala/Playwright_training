# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: smoke/managecatagorytest.spec.js >> manage category - create edit delete category >> Category all actions test
- Location: tests/smoke/managecatagorytest.spec.js:13:5

# Error details

```
TypeError: _coursepage.CoursePage.clickOnAddNewCourse is not a function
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
```

# Test source

```ts
  1  | 
  2  | import {test,expect} from "../../fixture/fixture.js"
  3  | import {CategoryPage} from "../../Pages/catagorypage.js"
  4  | import data from "../../data/json/course.json"
  5  | 
  6  | import {CoursePage} from "../../Pages/coursepage.js"
  7  | 
  8  | 
  9  | 
  10 | 
  11 | test.describe("manage category - create edit delete category",()=>{
  12 |    
  13 |     test("Category all actions test", async ({page,loggedInUser,dashboardPage,coursepage})=>
  14 |     {
  15 |         //flow - run the test > fixture will be loaded as Hooks browser, context , page , loggedInUser , dashboardPage
  16 | 
  17 |         // now we are doing steps
  18 |        
  19 |         await dashboardPage.clickOnManageButton();
  20 |         // await dashboardPage.clickOnManageCategory();
  21 |         await dashboardPage.clickOnManageCourse();
> 22 |         await CoursePage.clickOnAddNewCourse();
     |                          ^ TypeError: _coursepage.CoursePage.clickOnAddNewCourse is not a function
  23 | 
  24 | 
  25 | 
  26 |     });
  27 | 
  28 | });
```