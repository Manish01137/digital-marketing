-- Glowrithm Media — v3 migration
-- Adds admin-editable brand color + font selection to site_settings.
-- Run once in the Supabase SQL Editor. Defaults match the current hardcoded
-- theme exactly, so nothing changes visually until the admin edits them in
-- /admin/global.
--
-- Deliberately NOT exposing background/text colors here — the whole site is
-- built around "black-dominant, white text" as a fixed design principle.
-- Letting those be freely changed risks the admin accidentally making their
-- own site illegible (e.g. white text on a white background). Only the two
-- brand accent colors (red/yellow) and the font are exposed.

alter table site_settings add column if not exists color_primary text not null default '#E10600';
alter table site_settings add column if not exists color_secondary text not null default '#F5C518';
alter table site_settings add column if not exists font_family text not null default 'system';
