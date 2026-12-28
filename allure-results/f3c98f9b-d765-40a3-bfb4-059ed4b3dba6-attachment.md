# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e/managecatagorytest.spec.js >> manage category - create edit delete category >> Category all actions test
- Location: tests/e2e/managecatagorytest.spec.js:11:5

# Error details

```
ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor
```

```
ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor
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
        - img "menu" [ref=e10] [cursor=pointer]
        - generic [ref=e11]:
          - generic [ref=e12]:
            - text: Learn Automation Courses
            - img "delete" [ref=e13] [cursor=pointer]
          - generic [ref=e14]:
            - link "Home" [ref=e15] [cursor=pointer]:
              - /url: /
            - link "Practise" [ref=e17] [cursor=pointer]:
              - /url: /practise
  - generic [ref=e20]:
    - img "Login" [ref=e22]
    - generic [ref=e23]:
      - generic [ref=e25]:
        - heading "Sign In" [level=2] [ref=e26]
        - textbox "Enter Email" [ref=e27]: deepika632@gmail.com
        - textbox "Enter Password" [ref=e28]: deepika632
        - button "Sign in" [active] [ref=e29] [cursor=pointer]
        - link "New user? Signup" [ref=e30] [cursor=pointer]:
          - /url: /signup
      - generic [ref=e31]:
        - heading "Connect with us" [level=2] [ref=e32]
        - generic [ref=e33] [cursor=pointer]:
          - link [ref=e34]:
            - /url: https://youtube.com/MukeshOtwani
          - link [ref=e38]:
            - /url: https://twitter.com/MukeshOtwani
          - link [ref=e41]:
            - /url: https://www.linkedin.com/in/mukesh-otwani-93631b99/
          - link [ref=e44]:
            - /url: https://www.facebook.com/groups/256655817858291
          - link [ref=e47]:
            - /url: https://learn-automation/reddit
  - generic [ref=e62]:
    - generic [ref=e63]:
      - heading "Learn Automation By Mukesh Otwani" [level=3] [ref=e64]
      - heading "©2023 All rights reserved" [level=2] [ref=e65]
    - generic [ref=e66] [cursor=pointer]:
      - link [ref=e67]:
        - /url: https://youtube.com/MukeshOtwani
      - link [ref=e71]:
        - /url: https://twitter.com/MukeshOtwani
      - link [ref=e74]:
        - /url: https://www.linkedin.com/in/mukesh-otwani-93631b99/
      - link [ref=e77]:
        - /url: https://www.facebook.com/groups/256655817858291
```

# Test source

```ts
  1  | import {BasePage} from "../Pages/basepage.js"
  2  | 
  3  | 
  4  | 
  5  | 
  6  | 
  7  | export class DashboardPage extends BasePage{
  8  | 
  9  |     constructor(page){
> 10 |         this.page = page
     |         ^ ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor
  11 |         this.Menuicon= page.getByRole('img', {name:"menu"})
  12 |         this.SignOutButton= page.getByRole('button', {name:"Sign out"})
  13 |         this.ManageIcon = page.getByText('Manage', {exact:true})
  14 |         this.ManageCategories = page.getByText('Manage Categories', {exact:true})
  15 |         
  16 | 
  17 |     }
  18 |     async logoutFromApplication(){
  19 |         await this.Menuicon.click()
  20 |         await this.SignOutButton.click()
  21 |     }
  22 | 
  23 |     async clickOnManageButton(){
  24 |         await this.click(this.ManageIcon)
  25 |     }
  26 | 
  27 |     async clickOnManageCategoryButton(){
  28 |         const newPage = await this.clickAndWaitForNewPage(this.ManageCategories)
  29 | 
  30 |     }
  31 | 
  32 | }
```