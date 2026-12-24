// TEST_BROWSER: chrome (default) or msedge use the installed browser.
// firefox or webkit need "npx playwright install firefox webkit" first.
const browser = process.env.TEST_BROWSER || 'chrome';

module.exports = {
    testDir: 'test',
    fullyParallel: true,
    forbidOnly: Boolean(process.env.CI),
    timeout: 15000,
    use: ['firefox', 'webkit'].includes(browser) ? { browserName: browser } : { channel: browser }
};
