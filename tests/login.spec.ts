
import { test, expect } from '@playwright/test';
import { getTestData } from '../utilities/jsonreader';
import { getCSVTestData } from '../utilities/csvreader';
import { loginPage } from '../pages/login';
import { homepage } from '../pages/homepage';
import { leadpage } from '../pages/leadpage';
import  { LeadRecord } from '../pages/LeadRecord';

let login:loginPage;
let home:homepage;
let lead:leadpage;
let leadrecord:LeadRecord;

test('Verify title TC01', async ({ page }) => {
  await page.goto('/');
  //const data = getTestData('Verify title TC01');
  const data1=await getCSVTestData('testData/Book1.csv','Verify title TC01');
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(data1.title);
  await page.close();
});

test('Verify Logo TC02',async({page})=>
{
await page.goto('/');
 login=new loginPage(page);
 const isLogoVisible = await login.verifyLogo();
 await expect(isLogoVisible).toBe(true);
 await page.close();
});

test('Invalid login TC03',async({page})=>{
  await page.goto('/');
  const data=getTestData('Invalid login TC03')
  login=new loginPage(page);
  await page.waitForTimeout(5000);
  await login.login(data.username,data.password);
    await page.waitForTimeout(2000);
  const erorrMessage=await login.verifyErrorMessage();
  await page.waitForTimeout(2000);
  await expect(erorrMessage).toBe(true);
  await page.close();
});
test('Valid login TC04',async({page})=>{
  await page.goto('/');
  const data=getTestData('Valid login TC04')
  login=new loginPage(page);
  await page.waitForTimeout(5000);
  await login.login (data.username,data.password);
  home=new homepage(page);
  await page.waitForTimeout(2000);
  home.clickLogout();
    await page.waitForTimeout(2000);
 const isLogoVisible = await login.verifyLogo();
 await expect(isLogoVisible).toBe(true);
 await page.close();

});
test('CreateNewLead TC05',async({page})=>{
await page.goto ('/');
const data=getTestData('CreateNewLead TC05');
login=new loginPage(page);
await page.waitForTimeout(2000);
await login.login (data.username,data.password);
home=new homepage(page);
await page.waitForTimeout(2000);
await home.clickNewLead();
lead=new leadpage(page);
await page.waitForTimeout(2000);
await lead.setNewLead(data.lastname, data.company);
await page.waitForTimeout(2000);
const lastName = await lead.verifyLastName();
await expect(lastName).toBe(data.lastname);
await page.waitForTimeout(2000);
const company = await lead.verifyCompany();
await expect(company).toBe(data.company);
});

test('Search Lead TC06',async ({page})=>{
await page.goto('/');
login=new loginPage(page);
const data=getTestData('CreateNewLead TC06');
await login.login(data.username,data.password);
//home=new homepage(page);
await page.waitForTimeout(2000);
//await home.clickNewLead()
//const data1=getTestData('CreateNewLead TC06')
leadrecord=new LeadRecord(page);
await page.waitForTimeout(3000);
await leadrecord.clickLeadbutton();
await page.waitForTimeout(2000);
await leadrecord.setFnameSearch(data.firstname);
await leadrecord.clickLastNameSearch();
await page.waitForTimeout(2000);




})
