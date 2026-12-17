-- Record the ONCOCARE Singapore Junior Open 2026 result (4th, BU19) and tag it
-- as an AJSS Platinum event, matching lib/records.js.
update public.tournaments
set name = 'ONCOCARE Singapore Junior Open Squash Championship (AJSS Platinum)',
    status = 'completed',
    result = '4th Place'
where name = 'ONCOCARE Singapore Junior Open Squash Championship'
  and start_date = '2026-12-08';
