
import {BasePage} from "../Pages/basepage.js"


export class LoginPage extends BasePage
{

    constructor(page)
    {
        super(page)
        this.page=page
        this.usernameField=page.getByRole('textbox',{name:"Enter Email"})
        this.passwordField=page.getByRole('textbox',{name:"Enter Password"})
        this.loginButton=page.getByRole('button',{name:"Sign in"})
    }
    async loginToApplication(username,password)
    {
        await this.fill(this.usernameField,username)
        await this.fill(this.passwordField,password)
        await this.click(this.loginButton)
    }

}