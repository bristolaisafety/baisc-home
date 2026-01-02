# Bristol Artificial Intelligence Safety Centre (BAISC) Website

A static website for BAISC / EA Bristol with an interactive event calendar system.

## Structure

```
baiscWebsite/
├── index.html          # Main page (Landing, About, Events, Get Involved)
├── styles.css          # All styles
├── script.js           # Calendar, events, and interactivity
├── events/             # Individual event pages
│   └── [event-slug].html
└── README.md
```

## Deploy to GitHub Pages

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/baisc-website.git
git push -u origin main
```

Then go to **Settings → Pages** and enable Pages from the main branch.

## Connect Forms

To make the newsletter form functional, use services like:

- [Formspree](https://formspree.io/)
- [Mailchimp](https://mailchimp.com/)

Example with Formspree:
```html
<form action="https://formspree.io/f/yourformid" method="POST">
    <input type="email" name="email" required>
    <button type="submit">Subscribe</button>
</form>
```

## License

MIT License
