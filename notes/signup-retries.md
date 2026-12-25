# What if a signup succeeds but the response never arrives?

A driver submits an application from a phone. The database saves it, but the connection drops before the confirmation appears. Pressing **Submit** again should leave the team with one application to review.

[Open KBI](https://github.com/alnevillehall/kbi) · [Try the interface](https://kbi-three.vercel.app)

## Follow one request

1. **Browser.** The [React form](https://github.com/alnevillehall/kbi/blob/60d2eaeab2c64285aafe06137f8132693c759d40/app/components/LandingPage.tsx#L750-L822) keeps a UUID in a ref. A retry in the same mounted form sends the same ID. Disabling the submit button helps with double clicks, but it cannot tell the browser whether the first write succeeded.
2. **API.** The [route](https://github.com/alnevillehall/kbi/blob/60d2eaeab2c64285aafe06137f8132693c759d40/app/api/interest/route.ts#L181-L230) validates the request and its role-specific fields, then passes the ID to the storage adapter.
3. **Database.** The ID is the primary key. [PostgreSQL](https://github.com/alnevillehall/kbi/blob/60d2eaeab2c64285aafe06137f8132693c759d40/lib/submissions.postgres.ts#L24-L48) uses `ON CONFLICT (id) DO NOTHING`. [Cloudflare D1](https://github.com/alnevillehall/kbi/blob/60d2eaeab2c64285aafe06137f8132693c759d40/lib/submissions.cloudflare.ts#L23-L65) uses `INSERT OR IGNORE`. The database resolves competing writes without a separate lookup before the insert.

## A small experiment

I ran the D1 adapter's table definition and insert statement against an empty, in-memory SQLite database. I used fictional customer data, keeping the location fixed. A and B stand for different request IDs. Each row below builds on the previous one.

| Attempt | ID | Email | Rows after insert | Observation |
| --- | --- | --- | ---: | --- |
| First submission | A | one@example.com | 1 | Original row stored |
| Retry | A | one@example.com | 1 | Original timestamp preserved |
| Edited submission | A | two@example.com | 1 | Original email preserved |
| New form | B | one@example.com | 2 | New ID accepted |

This checks the insert behaviour in SQLite. It does not measure network failures, hosted D1 performance or PostgreSQL concurrency.

## Where the guarantee ends

The key identifies a submission attempt. A fresh form can create a second application for the same address. That distinction matters when one person applies in different roles.

The edited submission is the more subtle case. If the first write succeeded, a retry with a changed email and the same key leaves the original email in place. The [adapter](https://github.com/alnevillehall/kbi/blob/60d2eaeab2c64285aafe06137f8132693c759d40/lib/submissions.cloudflare.ts#L98-L132) also generates a fresh receipt timestamp on each call.

For a workflow that requires identical receipts, I would persist the original response with a fingerprint of the validated fields. An identical retry would return the stored receipt. Reusing the key with different fields would produce a conflict so the user could choose whether to start a new application.
