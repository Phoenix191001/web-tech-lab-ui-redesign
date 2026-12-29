# Web Tech final lab

A revision and practice site for the Web Technologies final: lessons, notes, exam questions, MCQs, and labs for Express, JavaScript, HTML/CSS and React.

Visitors sign up or log in first. Accounts are stored with Supabase Auth. It is a static site with no build step.

| File | What it does |
| --- | --- |
| `index.html` | The lab |
| `login.html` | Sign up and log in page |
| `guard.js` | Sends visitors who are not logged in to the login page |
| `config.js` | Supabase URL and publishable (public) key |
| `supabase-js.js` | Supabase JavaScript library, version 2.121.0 |
| `supabase/001_profiles.sql` | Creates the `profiles` table, its access rules and the sign-up trigger |
| `offline/` | Single-file version of the lab that opens without an account |

To run it locally: `npx serve`, then open the address it prints.
