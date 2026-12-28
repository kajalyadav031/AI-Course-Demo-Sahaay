-- Let public visitors read rows. RLS still limits them to is_published = true.
grant select on public.faq_entries to anon, authenticated;

-- Remove the remaining privileges from the public roles.
-- TRUNCATE is not subject to RLS, so it must be removed explicitly.
revoke truncate, references, trigger on public.faq_entries from anon, authenticated;
