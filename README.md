# Christmas gift card

A small static Christmas card made with HTML, CSS and vanilla JavaScript. No framework, packages or build step required.

## Files

- `index.html` — greeting, gift reveal and native email request form.
- `style.css` — responsive postcard layout and CSS illustrations/animations.
- `script.js` — unwrap/replay behavior, subtle snow and relative confirmation URLs.
- `thanks.html` — destination after a successful FormSubmit redirect.
- `.nojekyll` — tells GitHub Pages to serve the static files directly.

## Run locally

Open this directory in VS Code. Use Live Server, or run `python -m http.server 8000` and open http://localhost:8000. FormSubmit must be tested on a hosted HTTPS site, not a file:// URL.

## Activate email delivery

The form POSTs the recipient's address to FormSubmit (https://formsubmit.co), which sends the submission to Avery's Yahoo account. No login credentials or gift card details are included.

1. Open the hosted site privately and submit a test email.
2. Check the Yahoo inbox (including spam) for FormSubmit's activation message and confirm your address. Do not send the actual gift card yet.
3. Test again and verify the requested email is delivered. FormSubmit may display a verification challenge.
4. In the activation message, FormSubmit provides an anonymous endpoint token. In index.html replace the email address at the end of the form action with that token **before publishing a public GitHub repository**, so the Yahoo address is not exposed in your source.
5. Use the submitted address to forward the original gift card manually.

FormSubmit documentation: https://formsubmit.co/documentation
FAQ: https://formsubmit.co/help

## Publish to GitHub Pages

Create a repository, upload these files at its root, then in the repo settings choose Pages > Deploy from a branch > main > /(root). Save and use the Pages URL. The site's paths are relative so this also works at a repository subpath.

GitHub documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

Important: GitHub Pages is a public static website. The real gift-card code should never be included in this repository. FormSubmit is an external form processor; its privacy policy and spam filtering apply. Share only the website link, not the ZIP file.
