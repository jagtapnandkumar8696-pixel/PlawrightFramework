import {Page} from '@playwright/test';
export class LeadRecord {
    page:Page;
    constructor(page:Page)
    {
        this.page=page;
    }
    loc_but_Lead="(//a[text()='Leads'])[1]";
    loc_Txt_SearchFname="(//input[@name='firstname'])[2]";
    loc_link_LastNameSearch="//a[@href='index.php?module=Leads&action=index&viewname=0&query=true&lastname=A']";
   async clickLeadbutton() : Promise <void>
   {
await this.page.click(this.loc_but_Lead);
   }
   
    async clickLastNameSearch() : Promise <void>
   {
    await this.page.click(this.loc_link_LastNameSearch);
   }
   async setFnameSearch(fname:string) : Promise<void>
   {
    await this.page.fill(this.loc_Txt_SearchFname,fname);
   }

}
