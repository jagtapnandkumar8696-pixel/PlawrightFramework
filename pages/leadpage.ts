import { Page} from '@playwright/test';
export class leadpage {
     page:Page
    constructor(page:Page){
        this.page=page;
    }
      loc_tb_Lastname="//input[@name='lastname']";
      loc_tb_Company="//input[@name='company']";
      loc_btn_save="//input[@name='button']";
      loc_txt_lastName="//td[text()='Last Name:']//following::td[1]";
      loc_txt_company="//td[text()='Company:']//following::td[1]";

      async setNewLead(lastname:string, company:string) : Promise<void>
      {
        await this.setLastName(lastname);
        await this.setCompany(company);
        await this.clickSave();
      }
  
      async setLastName(lastname:string) : Promise<void>
    {
        await this.page.fill(this.loc_tb_Lastname,lastname)

        
    }
    async setCompany(company:string) : Promise<void>
    {
        await this.page.fill(this.loc_tb_Company,company)
    }
    async clickSave() : Promise<void>
    {
       
        await this.page.locator(this.loc_btn_save).first().click();
    }

    async verifyLastName() : Promise<string|null>

    {
        return await this.page.textContent(this.loc_txt_lastName);
    }

    async verifyCompany() : Promise<string|null>

    {
        return await this.page.textContent(this.loc_txt_company);
    }

}

