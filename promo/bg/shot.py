from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1080,'height':1920});pg.goto('file:///home/claude/nooralfurqan-/promo/bg/bg2.html');pg.wait_for_timeout(1200)
    pg.screenshot(path='/home/claude/nooralfurqan-/promo/bg/noor_bg2.png');pg.evaluate("document.documentElement.style.setProperty('--nm','block')");pg.screenshot(path='/home/claude/nooralfurqan-/promo/bg/noor_bg2_name.png');b.close()
