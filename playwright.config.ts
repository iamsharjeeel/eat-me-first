import {defineConfig} from "@playwright/test";
export default defineConfig({
  testDir:"./e2e",
  fullyParallel:true,
  reporter:"list",
  use:{baseURL:"http://127.0.0.1:4173",browserName:"chromium",viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true,trace:"retain-on-failure",screenshot:"only-on-failure"},
  webServer:{command:"npm run dev -- --host 127.0.0.1 --port 4173",url:"http://127.0.0.1:4173",reuseExistingServer:!process.env.CI,timeout:30_000}
});
