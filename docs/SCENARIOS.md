# Scenarios and sources

Every call is fictional. Organisations, names and numbers are made up, and no real person's case is copied. The sources below show that each trick is in use in India.

**Checked on 30 December 2026 from web search results.** The full pages have not all been read, so open a source before quoting a figure or date from it.

| Call | Trick being practised | Sources |
| --- | --- | --- |
| Parcel and fake police | A parcel "problem" is passed to a fake officer, then "digital arrest", secrecy and a transfer | [PIB, Dec 2026](https://pib.gov.in/PressReleasePage.aspx?PRID=2355644), [PIB, Home Affairs alert, 2024](https://pib.gov.in/PressReleasePage.aspx?PRID=2020570), [Tribune on the I4C advisory](https://www.tribuneindia.com/news/india/cbi-ed-dont-nab-via-video-calls-advisory-to-curb-digital-arrest/) |
| Bank KYC call | Threat of a blocked account, then an OTP or link | [RBI, Feb 2024](https://www.rbi.org.in/scripts/BS_PressReleaseDisplay.aspx?prid=57244), [RBI, 2021](https://rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=52216) |
| Money sent by mistake | A sad story, then a PIN or a "return" payment | [PhonePe on when to enter a PIN](https://www.phonepe.com/blog/trust-and-safety/jumped-deposit-scams-know-when-to-enter-your-upi-pin/), [Moneylife](https://www.moneylife.in/article/fraud-alert-upi-is-fast-and-convenient-and-mdash-but-one-careless-tap-can-cost-you-dearly/81497.html) |
| Electricity cut tonight | Power cut threat, then an app install or a tiny payment | [Free Press Journal, Bhopal](https://www.freepressjournal.in/bhopal/2-consumers-lose-more-than-135-lakh-in-electricity-bill-scams-in-bhopal), [Tribune, Tata Power-DDL warning](https://www.tribuneindia.com/news/delhi/tata-power-ddl-warns-consumers-against-rising-cyber-frauds-linked-to-fake-billing-messages/) |
| Job with a fee | Easy work and high pay, then a "refundable" fee | [Sanchar Saathi, fake job calls](https://sancharsaathi.gov.in/SancharSaathiDocuments/KeepYourselfAwareDocuments/FakeJobCalls.pdf), [Deccan Chronicle](https://www.deccanchronicle.com/nation/beware-of-fake-rbi-recruitment-scam-demanding-registration-fees-1966635) |
| Ration card call | A surprise benefit, then an OTP or link | No source recorded yet |

## Notes

- Search results say person-to-person UPI "collect" requests were to stop from 1 October 2025. The UPI call therefore centres on "sent by mistake" and paying money back. One line still mentions a request, because scammers may keep using the word.
- Still to research and build: fake government app, card reward points, cloned family voice, pension or life certificate, and two genuine calls.

## How a call is built

`src/data/parts.json` holds shared turns (opening, claim, pressure, each kind of trap). `src/data/calls.json` holds each call's own lines and may replace any part. After editing, run `npm run check:calls`. It checks that every line exists in three languages, every path has 6 to 8 turns, and long numbers are masked.
