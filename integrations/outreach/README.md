# Daily outreach system

**Tracker (Google Sheet):** https://docs.google.com/spreadsheets/d/1W9xOw4XuiBnqgEP7fqBozSp7EemVPvnPFaLH8CtEUJY/edit
**Drive folder:** https://drive.google.com/drive/folders/1DVHdGt0s_C8wIBWcbYKv7kHu2KMq8-7K

## How it runs
1. Every weekday morning, a scheduled Claude task:
   - researches 5 B2B service businesses, alternating between Nigeria and international markets
   - audits each website for specific, verified problems
   - writes a personalised Gmail **draft** for each one (nothing is sent automatically)
   - drops a batch CSV into **Inbox (daily lead batches)**
   - drafts follow-ups for any lead whose follow-up is due with no reply
2. `outreach.gs`, which lives inside the tracker sheet, imports each batch into the **Pipeline** tab within the hour.
3. You review the drafts in Gmail and send the ones you're happy with.
4. Type the date in **Sent date** and the follow-up dates fill themselves in.
5. At 8am you get an email listing the follow-ups due that day and the drafts waiting.

## One-time setup (3 minutes)
1. Open the tracker and go to **Extensions → Apps Script**.
2. Paste in `outreach.gs` and click **Save**.
3. Choose **setup** and click **Run**, then approve the permissions. The script needs to read the Drive folders, edit the sheet and email you.

## Your daily routine (15 minutes)
- Open Gmail drafts and read each one. Check the observation still holds on their site, edit anything you'd say differently, then send.
- Put today's date in **Sent date** for each lead you sent.
- When someone replies, set **Status** to **Replied** and add a one-line **Reply summary**. The task stops drafting follow-ups for that lead.
- If someone asks not to be contacted, set **Status** to **Do not contact**. They are never emailed again.
