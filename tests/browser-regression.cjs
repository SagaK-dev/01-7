const { webkit } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const path = require('node:path');
const fs = require('node:fs');
const http = require('node:http');
const assert = require('node:assert/strict');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'));
const server = http.createServer((req,res)=>{res.writeHead(200,{'content-type':'text/html; charset=utf-8'});res.end(html)});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const url='http://127.0.0.1:'+server.address().port+'/';
 const browser=await webkit.launch({headless:true});
 try {
  for(const [width,height] of [[320,568],[375,812],[812,375],[1280,800]]){
   const page=await browser.newPage({viewport:{width,height},hasTouch:width<500});
   const errors=[],external=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.on('request',r=>{if(!r.url().startsWith(url))external.push(r.url())});
   await page.goto(url);
   await page.evaluate(()=>localStorage.setItem('pulse-grid-best','Infinity'));
   await page.reload();
   assert.equal(await page.locator('#best').innerText(),'0');
   await page.clock.install();
   await page.locator('#start').click();
   if(width<500)await page.locator('.cell.target').tap();else await page.locator('.cell.target').click();
   assert.equal(await page.locator('#score').innerText(),'10');
   await page.locator('#stop').click();
   assert.match(await page.locator('#status').innerText(),/途中終了.*記録対象外/);
   assert.equal(await page.locator('#best').innerText(),'0');
   await page.locator('#start').click();
   await page.locator('.cell.target').focus();await page.keyboard.press('Enter');
   assert.equal(await page.locator('#score').innerText(),'10');
   await page.clock.fastForward(31000);
   assert.equal(await page.locator('#time').innerText(),'0.0');
   assert.equal(await page.locator('#meter').evaluate(el=>el.style.width),'0%');
   assert.match(await page.locator('#status').innerText(),/^終了！/);
   assert.equal(await page.locator('#best').innerText(),'10');
   assert.equal(await page.evaluate(()=>localStorage.getItem('pulse-grid-best')),'10');
   await page.locator('#start').click();
   await page.evaluate(()=>{Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))});
   assert.match(await page.locator('#status').innerText(),/非表示.*記録対象外/);
   assert.equal(await page.locator('#best').innerText(),'10');
   assert.deepEqual(errors,[]);
   assert.deepEqual(external,[]);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'horizontal overflow');
   console.log('PASS '+width+'x'+height);
   await page.close();
  }
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
