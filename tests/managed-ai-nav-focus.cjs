const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const {chromium}=require(process.env.PLAYWRIGHT_PATH || 'playwright')
// After node build.mjs, run node tests/managed-ai-focus.cjs from the site root.
// Requires Playwright and Chrome. Set PLAYWRIGHT_PATH to an installed module if needed.
const dist=path.resolve('dist')
assert(fs.existsSync(path.join(dist,'managed-ai.html')), 'Run node build.mjs first')
async function check(page,width){
 const cdp=await page.context().newCDPSession(page)
 await cdp.send('Accessibility.enable')
 await page.route('**/*',r=>{
  const u=new URL(r.request().url())
  if(u.origin!=='https://local.invalid')return r.abort()
  const file=path.resolve(dist,u.pathname==='/managed-ai'?'managed-ai.html':u.pathname.slice(1))
  if(!file.startsWith(dist+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile())return r.abort()
  return r.fulfill({path:file})
 })
 await page.goto('https://local.invalid/managed-ai')
 const key=k=>page.keyboard.press(k)
 const toggle=page.locator('#nav-toggle')
 assert(await toggle.isVisible())
 for(let i=0;i<10&&!await toggle.evaluate(t=>t===document.activeElement);i++)await key('Tab')
 assert(await toggle.evaluate(t=>t===document.activeElement))
 await key('Enter')
 assert.equal(await toggle.getAttribute('aria-expanded'),'true')
 let visited=0,obscured=[]
 for(let i=0;i<70;i++){
  await key('Tab')
  await page.waitForTimeout(90)
  const info=await page.evaluate(()=>{
   const a=document.activeElement,r=a.getBoundingClientRect(),t=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)
   return {label:a.textContent.trim().slice(0,25),menu:!!a.closest('#primary-nav'),faq:a.matches('#faq summary'),center:a.contains(t),block:t?.closest('#primary-nav')?.id,open:document.querySelector('#nav-toggle').ariaExpanded}
  })
  if(info.menu)visited++
  else assert.equal(info.open,'false','Menu must close when focus leaves it')
  if(!info.center)obscured.push(info)
  if(info.faq){assert.equal(visited,4);assert.deepEqual(obscured,[]);console.log({width,visited,open:info.open,faq:info.center,obscured:obscured.length},obscured.slice(0,2));return}
 }
 throw Error('FAQ not reached')
}
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true})
 try{for(const [width,height] of [[390,667],[568,320]]) {
 const page=await browser.newPage({viewport:{width,height},serviceWorkers:'block'})
 await check(page,width);await page.close()
 }}finally{await browser.close()}
})().catch(e=>{console.error(e.message);process.exitCode=1})
