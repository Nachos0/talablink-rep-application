# TalabLink · Sales rep applications

[View the Arabic page](https://repsapply-tl.vercel.app/)

This is the page people use to apply to sell [TalabLink](https://github.com/Nachos0/talablink). It explains the role and how commissions are paid, then takes the applicant through a short form.

The [API route](src/app/api/apply/route.ts) checks the answers on the server and forwards them to Google Sheets. It accepts both a regular form submission and JSON.

## Local setup

Run `npm ci` and `npm run dev`, then visit [localhost:3000](http://localhost:3000).

You can preview the page without Google Sheets. To test submissions, set `GOOGLE_SHEETS_WEBHOOK_URL` in `.env.local` to your own test webhook and restart the server. Use made-up details for testing.
