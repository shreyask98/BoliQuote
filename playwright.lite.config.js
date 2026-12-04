import base from './playwright.journey.config.js';
export default {...base,testDir:'tests/lite',outputDir:'test-results/lite-artifacts',reporter:[['list'],['json',{outputFile:'test-results/lite-results.json'}]],webServer:{...base.webServer,env:{...base.webServer.env,VITE_ENABLE_PHASE5:'false'}}};
