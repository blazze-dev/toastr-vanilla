# Contributing

Bug reports, fixes and small improvements are welcome. For a new option or a change in behaviour, open an issue first.

## Set up

You need Node 22 or later and Google Chrome.

```
npm install
npm test
```

Set `TEST_BROWSER` to `msedge`, `firefox` or `webkit` to test another browser. In PowerShell, run `$env:TEST_BROWSER='firefox'` first. Firefox and WebKit also need `npx playwright install firefox webkit` once. Open `demo/index.html` in a browser to try changes by hand. There is no build step.

## Before you open a pull request

- **Stay compatible with toastr.** This project replaces it in existing apps. If behaviour must differ, add it to the table in the README.
- **Add a test** in `test/toastr.spec.js` that fails without your change. Tests use a paused clock, so move time with `page.clock.runFor()`.
- **Update `toastr.d.ts`** if options or methods change.
- **Add no dependencies** without agreeing on it in an issue.
- **Keep the pull request to one change.**

Only submit code you have the right to share. It is released under the MIT license.

## Security

See [SECURITY.md](SECURITY.md).
