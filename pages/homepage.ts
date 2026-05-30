import { Page} from '@playwright/test';
export class homepage {
     page:Page
    constructor(page:Page){
        this.page=page;
    }
      loc_lnk_logOut="//a[text()='Logout']";
      loc_lnk_NewLead="//a[text()='New Lead']";
      loc_lnk_Leads="//a[text()='Leads']";
     

async clickNewLead() : Promise<void>
{
    await this.page.click(this.loc_lnk_NewLead);
}
async clickLeads() : Promise<void>
{
    await this.page.click(this.loc_lnk_Leads);
}
async clickLogout() : Promise<void>
{
    await this.page.click(this.loc_lnk_logOut);
}


}