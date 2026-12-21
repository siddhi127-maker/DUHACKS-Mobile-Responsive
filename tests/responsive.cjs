/* eslint-disable @typescript-eslint/no-require-imports -- Standalone CommonJS browser test runner. */
/* npm run build, then PLAYWRIGHT_MODULE=/path/to/playwright node tests/responsive.cjs
   Or install Playwright locally: npm install --no-save playwright */
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
(async () => {
 const server = spawn(process.execPath, ['node_modules/next/dist/bin/next','start','--port','3001','--hostname','127.0.0.1'], {stdio:'ignore'});
 const browser = await chromium.launch({...(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});
 const results = []; const errors=[];
 try {
  await new Promise(r=>setTimeout(r,1500));
  const page=await browser.newPage();
  page.on('pageerror',e=>errors.push(e.message));
  for(const [width,height] of [[280,653],[320,568],[360,800],[390,844],[430,932],[600,800],[768,1024],[820,1180],[844,390],[1024,768],[1280,720],[1440,900],[1920,1080],[2560,1440]]) {
   await page.setViewportSize({width,height});
   await page.goto('http://127.0.0.1:3001', {waitUntil:'networkidle'});
   if(await page.locator('#skip').isVisible()) await page.locator('#skip').click();
   await page.waitForTimeout(800);
   await page.evaluate(()=>document.querySelectorAll('.rv').forEach(e=>e.classList.add('in2')));
   const layout=await page.evaluate(()=>{
    const offenders=[];
    for(const el of document.querySelectorAll('h1,h2,h3,p,button,input,select,summary,.rwd-spot,.gc .nm,nav,.pn')) {
     if(el.closest('#intro,svg,#tm') || !el.getClientRects().length) continue;
     const r=el.getBoundingClientRect(); const s=getComputedStyle(el);
     if(s.visibility==='hidden'||s.display==='none') continue;
     if(r.right>innerWidth+2||r.left< -2) offenders.push({tag:el.tagName,cls:el.className,text:el.textContent.slice(0,40),left:r.left,right:r.right});
    }
    return {overflow:document.documentElement.scrollWidth>innerWidth,offenders,flow:document.querySelector('.hero').dataset.contentFlow};
   });
   if(width<=1180) {
    await page.locator('#mb').click();
    if(!await page.locator('#mn .mn-sponsor').isVisible()) throw Error('Mobile sponsor action missing');
    await page.locator('#mn .mn-sponsor').click();
   } else await page.locator('.nav-sponsor-btn').click();
   const dialog=page.locator('.ps-modal-card');
   await dialog.waitFor();
   const modal=await dialog.evaluate(el=>({width:el.clientWidth,scrollWidth:el.scrollWidth,height:el.clientHeight,viewportHeight:innerHeight}));
   await page.locator('.sponsor-form button[type=submit]').scrollIntoViewIfNeeded();
   if(!await page.locator('.sponsor-form button[type=submit]').isVisible()) throw Error('Sponsor submit inaccessible');
   await page.keyboard.press('Escape');
   await page.locator('#tracks').scrollIntoViewIfNeeded();
   await page.locator('.pn-actions .btn').click();
   await page.locator('.ps-modal-card').waitFor();
   const trackModal=await page.locator('.ps-modal-card').evaluate(el=>el.scrollWidth<=el.clientWidth+1);
   await page.keyboard.press('Escape');
   for(const selector of ([390,1440].includes(width) ? ['#team .fl button','#tracks .sel button'] : [])) {
    const buttons=page.locator(selector);
    for(let i=0;i<await buttons.count();i++) await buttons.nth(i).click();
   }
   const names=await page.locator('#team .gc .nm').evaluateAll(els=>els.every(e=>e.scrollWidth<=e.clientWidth+1 && e.scrollHeight<=e.clientHeight+1));
   // Grow copy at runtime, representing future content and large text.
   const stress=await page.evaluate(()=>{
    document.querySelector('.pn-ps-desc').textContent += ' Future extended description '.repeat(40);
    document.querySelector('.gc .fn').textContent='AVeryLongFutureMemberName';
    document.querySelector('.gc .pos').textContent='Technical Development and Infrastructure Coordination Lead';
    document.querySelector('.podium-meta .m').textContent='₹10,00,000 plus sponsor credits and equipment';
    return ['.pn-card-body','.gc .nm','.podium-meta'].every(sel=>{
     const e=document.querySelector(sel);return e.scrollWidth<=e.clientWidth+1 && e.scrollHeight<=e.clientHeight+1;
    });
   });
   await page.evaluate(()=>scrollTo(0,0));
   if([390,1440].includes(width)) await page.screenshot({path:`../../responsive-${width}.png`,fullPage:true});
   const pass=!layout.overflow&&!layout.offenders.length&&modal.scrollWidth<=modal.width+1&&modal.height<=height&&trackModal&&names&&stress;
   results.push({width,height,pass,...layout,modal,trackModal,names,stress});
   console.log(JSON.stringify(results.at(-1)));
  }
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.setViewportSize({width:320,height:568});
  await page.reload({waitUntil:'networkidle'});
  if(await page.locator('#skip').isVisible()) await page.locator('#skip').click();
  await page.waitForTimeout(800);
  const reducedMotion=await page.locator('.hero-copy-rest').evaluate(el=>getComputedStyle(el).opacity==='1');
  if(!reducedMotion) throw Error('Reduced motion hides hero copy');
  await page.setViewportSize({width:844,height:390});
  await page.waitForTimeout(300);
  if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)) throw Error('Rotation overflow');
  fs.writeFileSync('tests/responsive-results.json' ,JSON.stringify({results,errors,reducedMotion,rotation:true},null,2));
  if(results.some(r=>!r.pass)||errors.length) process.exitCode=1;
 } finally {await browser.close();server.kill();}
})();
