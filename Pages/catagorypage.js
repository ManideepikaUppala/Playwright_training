import {BasePage} from "../Pages/basepage.js"



export class CategoryPage extends BasePage 
{

constructor(page)
{
    this.page=page
    this.addNewCategoryButton=page.getByRole('button', {name:"Add New Category"})   
    this.deleteCategoryButton=page.locator("//div[text()='Delete Category']//following::button[text()='Delete']")

}

async clickOnAddNewCategory(categoryName)
{
    const newPage=  await this.acceptDialogAndClick(this.addNewCategoryButton, categoryName)
     return newPage
}












}
