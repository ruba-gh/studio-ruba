// Run from the repository root with Playwright installed and Chromium available:
// node tools/browser-test.cjs
const {chromium}=require('playwright');
const fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
(async()=>{
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const open=name=>page.goto('file://'+path.join(root,name));
 const widths=[320,375,390,768,1024,1440,1920];
 for(const width of widths){await page.setViewportSize({width,height:900});for(const file of fs.readdirSync(root).filter(x=>x.endsWith('.html'))){await open(file);assert.equal(await page.locator('h1').count(),1,file);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),file+' overflow at '+width);assert.equal(await page.locator('main').count(),1)}}
 await page.setViewportSize({width:1440,height:900});await open('work.html');assert.equal(await page.locator('.project:visible').count(),8);await page.locator('[data-filter=brand]').click();assert.equal(await page.locator('.project:visible').count(),1);await page.locator('[data-filter=all]').click();assert.equal(await page.locator('.project:visible').count(),8);
 await open('index.html');await page.locator('#feature-next').click();assert.equal(await page.locator('.feature-slide:visible').count(),1);assert.match(await page.locator('#feature-count').innerText(),/02 \/ 06/);await page.locator('#review-next').click();assert.match(await page.locator('#review-count').innerText(),/02 \/ 05/);
 await open('pricing.html');await page.locator('#reset-estimate').click();await page.locator('[data-package="0"]').click();assert.equal(await page.locator('#estimate-total').innerText(),'180 SAR');await page.locator('#qty-3').fill('2');assert.equal(await page.locator('#estimate-total').innerText(),'780 SAR');await page.locator('#estimate-contact').click();await page.waitForURL(/contact\.html/);assert.match(await page.locator('#estimate-import-text').innerText(),/780 SAR/);await page.locator('#brief button[type=submit]').click();assert.equal(await page.locator('#contact-name').getAttribute('aria-invalid'),'true');await page.locator('#contact-name').fill('Demo');await page.locator('#contact-idea').fill('Demo project');await page.locator('#brief button[type=submit]').click();assert(await page.locator('#copy-dialog').isVisible());assert.match(await page.locator('#copy-output').inputValue(),/780 SAR/);await page.locator('#copy-dialog .close').click();assert.equal(await page.locator('#contact-idea').inputValue(),'Demo project');
 await page.locator('#feedback-name').fill('Demo');await page.locator('#feedback-project').fill('Sample project');await page.locator('#feedback-feedback').fill('Sample feedback');await page.locator('#feedback-form button[type=submit]').click();assert(await page.locator('#copy-dialog').isVisible());await page.locator('#copy-dialog .close').click();
 await open('faq.html');await page.locator('.faq-list summary').first().click();assert(await page.locator('.faq-list details[open]').count()>0);await page.setViewportSize({width:390,height:844});await page.locator('.menu-btn').click();assert.equal(await page.locator('.menu-btn').getAttribute('aria-expanded'),'true');await page.keyboard.press('Escape');assert.equal(await page.locator('.menu-btn').getAttribute('aria-expanded'),'false');
 assert.deepEqual(errors,[]);console.log('112 page/viewport combinations and core interactions passed');await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
