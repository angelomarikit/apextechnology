# Customer Guide

This guide walks customers through using the Apex Technology customer portal — from registration to managing an active project and subscription.

## Registration

1. Go to `/register` and provide your full name, email, business name, and a password (minimum 8 characters, including an uppercase letter, a lowercase letter, and a number).
2. Submitting the form creates your account in Supabase Auth and automatically provisions:
   - A **profile** with your name and contact details.
   - A **customer** record (your billable account), pre-filled with your business name and billing email.
3. A verification email is sent to confirm your address. Click the link to activate your account — this redirects you back into the app and signs you in.
4. If you don't receive the email within a few minutes, check spam, or use **Resend verification** on the `/verify-email` page.

## Logging In

- Go to `/login` and enter your email and password.
- Forgot your password? Use **Forgot password** on the login page (`/forgot-password`) to receive a reset link; `/reset-password` lets you set a new password once you click through.
- After logging in, you're taken to your dashboard at `/dashboard`.

## Subscribing to a Plan

1. Browse `/pricing` or `/services` to compare plans (all pricing is shown in PHP).
2. Select a plan and follow the checkout/quote flow to start a subscription (currently coordinated with the Apex Technology team; automated online payment via GCash/Maya/card is a planned integration — see [ARCHITECTURE.md](ARCHITECTURE.md#10-future-integrations)).
3. Once your subscription is active, it appears under **Dashboard → Subscriptions**, showing plan, billing cycle, price, and next billing date.
4. Add-ons (e.g., extra revisions, rush delivery) can be added to an existing subscription by request to your account manager.

## Onboarding

- After subscribing, you may be asked to complete an **onboarding form** — a short questionnaire tailored to your selected service (e.g., brand assets, site content, business goals) so the team can start work with everything they need.
- Find pending onboarding forms under **Dashboard → Onboarding**. Your answers are saved and visible to the team assigned to your project.

## Working with Your Project

**Dashboard → Projects** lists every delivery engagement tied to your account.

- Open a project to see its **status** (Not Started, In Progress, On Hold, In Review, Completed, or Cancelled), **progress**, **milestones**, and **due date**.
- **Milestones** show the major phases of your project (e.g., Design, Development, Launch) and their individual status.

## Files & Deliverables

**Dashboard → Files** (also available inside each project):

- View and download files the team has uploaded — working files, drafts, and final deliverables.
- Files marked **Final** are the approved, delivery-ready version.
- You can upload your own files here too (briefs, brand assets, reference material) for the team to use.

## Messages

**Dashboard → Messages** (per-project chat):

- Communicate directly with the staff assigned to your project.
- Attachments can be included with a message.
- System messages (e.g., "Milestone marked complete") appear automatically alongside human messages so you always have full context in one thread.

## Approvals & Revisions

- When the team delivers a milestone or file for your sign-off, you'll see it under **Dashboard → Approvals** with a status of **Pending**.
- Review the deliverable and either **Approve** it or request a **Revision**.
- If you request a revision, describe the changes needed under **Dashboard → Revisions** — this creates a revision request the team can track and resolve, distinct from general chat messages so nothing gets lost.

## Subscriptions

**Dashboard → Subscriptions**:

- View all your active and past subscriptions, their billing cycle, and renewal dates.
- Open a subscription to see its history and any linked add-ons.
- To change or cancel a subscription, contact your account manager or use the in-app support ticket flow below.

## Invoices & Payments

**Dashboard → Invoices**:

- View invoices issued to you (amounts in PHP), each with a unique invoice number (`INV-YYYY-000001`).
- Invoice status shows as Draft, Sent, Paid, Partially Paid, Overdue, Void, or Refunded.
- **Dashboard → Payments** shows a history of payments recorded against your invoices, including the payment method used (GCash, Maya, bank transfer, credit card, or cash).

## Support Tickets

**Dashboard → Support**:

- Click **New Ticket** to submit a support request. Choose a category (billing, technical, project, subscription, general) and priority, and describe your issue (minimum 20 characters).
- Track ticket status: Open, In Progress, Waiting on Customer, Resolved, or Closed.
- Reply within an existing ticket to continue the conversation with support — staff-only internal notes are never shown to you, only replies intended for you.
- Tickets can optionally be linked to a specific project if the issue is project-related.

## Notifications & Settings

- **Dashboard → Notifications** shows account, project, billing, and support updates as they happen.
- **Dashboard → Settings** lets you update your profile (name, phone, avatar, timezone), company details, and password.
