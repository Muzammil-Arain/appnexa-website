# APPNEXA Website

Premium static marketing site for **APPNEXA**, a mobile app development studio.

**Stack:** HTML5 · CSS3 · Vanilla JavaScript · GSAP · Lucide · EmailJS · Google Fonts · Firebase Hosting

## Local preview

From the project root:

```bash
npx --yes serve .
```

Or with Python:

```bash
python -m http.server 5500
```

Then open `http://localhost:3000` (`serve`) or `http://localhost:5500`.

## Configuration

This is a **static** site. A `.env` file is **not** loaded in the browser.

### WhatsApp (already wired)

Edit [`js/config.js`](js/config.js):

- `whatsappNumber` — `923100012746`
- `whatsapp` — `https://wa.me/923100012746`
- `whatsappMessage` — prefilled chat text
- `phoneDisplay` — `0310-0012746`

All WhatsApp buttons (floating icon, hero, contact, pricing, footer, 404) read from this file.

### EmailJS contact form

The inquiry form uses the official EmailJS browser SDK (`@emailjs/browser`).  
**Email delivery is not live until you add your EmailJS credentials.**

#### 1. Create an EmailJS account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/) and sign up.
2. Open the [EmailJS dashboard](https://dashboard.emailjs.com/).

#### 2. Connect an email service

1. Open **Email Services**.
2. Click **Add New Service** (Gmail, Outlook, or another supported provider).
3. Connect the inbox that should **receive** inquiries.
4. Copy the **Service ID** (example: `service_xxxxxxx`).

#### 3. Create an email template

1. Open **Email Templates** → **Create New Template**.
2. Set the **To** field to your business email (this is `CONTACT_EMAIL`).
3. Set **Reply To** to `{{customer_email}}`.
4. Use this subject:

```text
New Project Inquiry – APPNEXA Website
```

5. Use this body (variable names must match exactly):

```text
New project inquiry from the APPNEXA website.

Customer Name: {{customer_name}}
Customer Email: {{customer_email}}
Phone Number: {{phone_number}}
Project Type: {{project_type}}
Budget Range: {{budget_range}}
Project Description:
{{project_description}}

Submission Date and Time: {{submitted_at}}
```

6. Save the template and copy the **Template ID** (example: `template_xxxxxxx`).

#### 4. Copy your Public Key

1. Open **Account → General**.
2. Copy the **Public Key**.
3. Do **not** copy or use a Private Key in this website.

#### 5. Add the configuration values

**Option A (recommended):** paste values into [`js/config.js`](js/config.js):

```js
email: 'your_business_email@example.com',
emailjs: {
  publicKey: 'YOUR_PUBLIC_KEY',
  serviceId: 'YOUR_SERVICE_ID',
  templateId: 'YOUR_TEMPLATE_ID',
},
```

**Option B:** copy [`js/emailjs.local.example.js`](js/emailjs.local.example.js) to `js/emailjs.local.js`, fill it in, then uncomment this line in `index.html`:

```html
<script src="js/emailjs.local.js" defer></script>
```

`js/emailjs.local.js` is gitignored so credentials are not committed.

The names in [`.env.example`](.env.example) (`EMAILJS_PUBLIC_KEY`, `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `CONTACT_EMAIL`) are documentation only. They are **not** injected into the site.

#### 6. Test the contact form

1. Serve the site locally.
2. Submit the form with a real email address.
3. Check the EmailJS dashboard **Logs**.
4. Confirm the message arrives in the recipient inbox (and spam if needed).

Until step 6 succeeds, treat email as **not verified**.

## Firebase Hosting

This site uses **Hosting only**. Do not enable Auth, Firestore, Functions, or other products for this project.

### Emulate locally

```bash
npx -y firebase-tools@latest emulators:start --only hosting
```

### Deploy (only after approval)

```bash
npx -y firebase-tools@latest deploy --only hosting
```

Production URL: `https://appnexa-website.web.app`

## Project structure

```
index.html                 Main page
404.html                   Custom not-found page
css/                       Styles
js/config.js               Central WhatsApp + EmailJS public config
js/contact.js              Contact form + EmailJS send
js/main.js                 Nav, WhatsApp links
js/emailjs.local.example.js  Local EmailJS override template
assets/images/logo.png     Brand logo (from favicon/android-chrome-192.png)
.env.example               Credential name reference (not loaded by the browser)
```

## Notes

- Brand logo/favicon: `favicon/android-chrome-192.png` (also copied to `assets/images/logo.png`).
- Do not add an EmailJS private key to any frontend file.
- Do not deploy until you explicitly approve it.
