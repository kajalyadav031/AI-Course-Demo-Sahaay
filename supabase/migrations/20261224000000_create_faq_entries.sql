-- Migration: create the faq_entries table for the Sahaay demo.
-- All rows are fictional demo data.

-- 1. The table
create table public.faq_entries (
  id           bigint generated always as identity primary key,
  question     text        not null,
  answer       text        not null,
  is_published boolean     not null default false,
  created_at   timestamptz not null default now()
);

-- 2. Turn on Row Level Security (RLS).
--    With RLS on, anyone without a matching policy is blocked.
alter table public.faq_entries enable row level security;

-- 3. Public (anonymous and signed-in) visitors may READ only published rows.
create policy "Public can read published FAQs"
  on public.faq_entries
  for select
  to anon, authenticated
  using (is_published = true);

-- 4. No insert, update or delete policies are created, so those actions are
--    denied for public visitors. As an extra safeguard, remove those
--    privileges from the public roles as well.
revoke insert, update, delete on public.faq_entries from anon, authenticated;

-- 5. Three fictional sample FAQ rows.
insert into public.faq_entries (question, answer, is_published) values
  ('How do I reset my password?',
   'Select "Forgot password" on the sign-in page and follow the link we email you. (Demo data)',
   true),
  ('Where can I track my order?',
   'Open "My Orders" in the menu. Each order shows its current shipping status. (Demo data)',
   true),
  ('What is your return policy?',
   'Items can be returned within 30 days in original condition. (Demo data)',
   true);
