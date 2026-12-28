import {BasePage} from "../Pages/basepage.js"


export class DashboardPage extends BasePage{

    constructor(page){
        super(page)
        this.page=page
       // this.page = page
        this.Menuicon= page.getByRole('img', {name:"menu"})
        this.SignOut= page.getByRole('button', {name:"Sign out"})
        this.manageIcon = page.getByText('Manage', {exact:true})
        this.manageCategory=page.getByRole('link', { name: 'Manage Categories' })
        this.manageCourses=page.getByRole('link', { name: 'Manage Courses' })
    }
    async logoutFromApplication(){
        await this.Menuicon.click()
        await this.SignOut.click()
    }

    async clickOnManageButton(){
        await this.click(this.manageIcon)
    }

     async clickOnManageCategory()
    {
        const newPage = await this.clickAndWaitForNewPage(this.manageCategory)
        return newPage;
    }

  async clickOnManageCourse()
    {
        await this.click(this.manageCourses)
    } 

}