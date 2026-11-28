# Supabase Setup

## 1) Environment variables

Create a `.env` file in project root:

VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key

Restart dev server after changing env vars.

## 2) Database + Storage

Open Supabase SQL Editor and run:

- supabase/schema.sql

This creates:

- news_items (notices), event_items, gallery_items tables
- disclosure_documents table for CBSE Disclosure PDFs
  (category: general | results | staff | infrastructure | fees | calendar;
  subcategory for general: Affiliation, School Management, State Department NOC,
  Fire Safety Certificate, Sanitation Certificate)
- RLS policies for public read + authenticated admin write
- public storage bucket `gallery` and object policies

## 3) Authentication

In the Supabase dashboard:

- Authentication -> Sign In / Providers -> **turn off "Allow new users to sign up"**.
  Any signed-in user can edit content, so only accounts you create should exist.
- Authentication -> Users -> Add user, and create the admin email/password.

## 4) Admin panel

- Login: `/admin`
- Dashboard: `/admin/dashboard`

Tabs:

- Notices: text, date and an optional PDF attachment (`documents` bucket).
- Events: name, date, venue, description and an optional photo (`gallery` bucket).
- Gallery: photo upload with caption (`gallery` bucket).
- CBSE Documents: choose a category (and document type for General Information)
  and upload a PDF (`documents` bucket). These appear on `/cbse-disclosure`.

Without Supabase env vars, `npm run dev` opens the dashboard in a local preview
mode that saves to the browser only. Production builds show a setup message instead.
