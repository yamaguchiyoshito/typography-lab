// Open the contextual editor before interacting with a Lab control.
async function openLabPanel(page,key){
 if(!await page.locator('#labEditor').count())return;
 const b=page.locator('[data-lab-panel="'+key+'"]').first();
 if(await b.getAttribute('aria-expanded')!=='true')await b.click();
}
async function openLabSave(page){
 if(await page.locator('#labSaveMenu').count()&&!await page.locator('#labSaveMenu').evaluate(el=>el.open))await page.locator('#labSaveMenu > summary').click();
}
module.exports={openLabPanel,openLabSave};
