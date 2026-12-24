# Security

Please report security problems privately: open the repository's **Security** tab and choose **Report a vulnerability**. Do not open a public issue.

Only the latest version gets fixes.

## Known behaviour

- Messages and titles are escaped by default. With `escapeHtml: false` they are inserted as HTML, so never pass text from users that way.
- `closeHtml` is always inserted as HTML. Never put text from users in it.
- DOM nodes passed as a message are inserted as they are.
