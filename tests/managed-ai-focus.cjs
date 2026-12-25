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
 const items=page.locator('#faq summary')
 assert.equal(await items.count(),6)
 const active=()=>page.evaluate(()=>[...document.querySelectorAll('#faq summary')].indexOf(document.activeElement))
 let results=[]
 async function capture(f,n,direction){
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))
  const info=await f.evaluate(e=>{
   const b=e.getBoundingClientRect(),s=getComputedStyle(e)
   return {visible:e.matches(':focus-visible'),outline:s.outlineStyle,rect:[b.x,b.y,b.width,b.height],
     center:e.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2))}
  })
  assert(info.visible&&info.center&&info.outline==='solid',JSON.stringify({width,n,info}))
  // Capture without scrolling the active item. Centering would hide clipping.
  const image=await page.screenshot({animations:'disabled'})
  const failure=await page.evaluate(async({rect,png})=>{
   const bytes=Uint8Array.from(atob(png),c=>c.charCodeAt(0))
   const bitmap=await createImageBitmap(new Blob([bytes],{type:'image/png'}))
   const canvas=new OffscreenCanvas(bitmap.width,bitmap.height)
   const ctx=canvas.getContext('2d')
   ctx.drawImage(bitmap,0,0)
   const pixels=ctx.getImageData(0,0,bitmap.width,bitmap.height).data
   const [x,y,w,h]=rect
   const edges=[[x,y,-1,0],[x+w,y,1,0],[x,y,0,-1],[x,y+h,0,1]]
   for(const [a,b,u,v] of edges){
    const length=Math.round(u?h:w)
    for(let j=2;j<length-2;j++){
     let blue=0
     for(let k=1;k<=8;k++){
      const px=Math.round(a+(u?u*k:j)),py=Math.round(b+(v?v*k:j))
      if(px<0||py<0||px>=bitmap.width||py>=bitmap.height)return 'outline clipped'
      const i=4*(py*bitmap.width+px)
      if(pixels[i]===0&&pixels[i+1]===119&&pixels[i+2]===168)blue++
     }
     if(blue!==3)return 'outline obscured or unexpected color'
    }
   }
   return null
  },{rect:info.rect,png:image.toString('base64')})
  assert.equal(failure,null,JSON.stringify({width,n,direction,failure}))
  const role=await state(f,direction==='expanded')
  results.push({width,n,role,direction,...info})
 }
 async function state(f,open){
  const label=(await f.innerText()).trim()
  const ax=(await cdp.send('Accessibility.getFullAXTree')).nodes.filter(x=>!x.ignored&&x.name?.value===label&&x.properties?.some(p=>p.name==='focused'&&p.value.value))
  assert.equal(ax.length,1,label)
  assert.equal(ax[0].properties.find(p=>p.name==='expanded')?.value.value,open)
  return ax[0].role.value
 }
 for(let i=0;i<120&&results.length<12;i++){
  await page.keyboard.press('Tab')
  const n=await active()
  if(n<0)continue
  assert.equal(n,results.length/2)
  const f=items.nth(n)
  await capture(f,n,"forward")
  await page.keyboard.press('Enter')
  await capture(f,n,'expanded')
  await page.keyboard.press('Space')
  await state(f,false)

 }
 assert.equal(results.length,12)
 await page.keyboard.press('Tab')
 for(let n=5;n>=0;n--){
  await page.keyboard.press('Shift+Tab')
  assert.equal(await active(),n)
  await capture(items.nth(n),n,'back')
 }
 return results
}
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true})
 try{
  const data=[]
  for(const reducedMotion of ['reduce','no-preference']) for(const [width,height] of [[568,320],[667,375],[844,390],[320,568],[390,667],[1440,850]]){
   const page=await browser.newPage({viewport:{width,height},reducedMotion,serviceWorkers:'block'})
   data.push(...await check(page,width))
   await page.close()
  }
  assert.equal(data.length,216)
  console.log('FAQ keyboard checks passed',data.length,browser.version())
 }finally{await browser.close()}
})().catch(e=>{console.error(e.stack.slice(0,420));process.exitCode=1})
