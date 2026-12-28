# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: smoke/loginpagetest.spec.js >> Login Test Scenarios >> Login with valid credentials
- Location: tests/smoke/loginpagetest.spec.js:9:5

# Error details

```
ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor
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