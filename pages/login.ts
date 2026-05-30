import { Page} from '@playwright/test';
export class loginPage {
     page:Page
    constructor(page:Page){
        this.page=page;
    }
      loc_tb_Usrname="//input[@name='user_name']";
      loc_tb_Password="//input[@name='user_password']";
      loc_btn_Login="//input[@name='Login']";
       loc_img_logo="//img[@src='include/images/vtiger-crm.gif']";
       loc_link_vtiger_Customer_Portal="//a[text()='vtiger Customer Portal']";
       loc_mes_error="//*[contains(text(),'You must specify a valid username and password.')]";

    async login(userid:string,password:string) : Promise<void>
{
    await this.setUserName(userid);  
    await this.setPassword(password);
    await this.clickLogin();    

}
   async setUserName(userid:string) : Promise<void>
   {
    await this.page.fill(this.loc_tb_Usrname,userid);
   }
async setPassword(password:string) :Promise<void>
{
    await this.page.fill(this.loc_tb_Password,password);

}
async clickLogin() : Promise<void>
{
    await this.page.click(this.loc_btn_Login);
}
async verifyLogo() : Promise<boolean>
{
    return await this.page.isVisible(this.loc_img_logo);
}
async clickCustomerPortal() : Promise<void>
{
    await this.page.click(this.loc_link_vtiger_Customer_Portal);
}
async verifyErrorMessage () : Promise<boolean>
{
    return await this.page.isVisible(this.loc_mes_error);
}

}

