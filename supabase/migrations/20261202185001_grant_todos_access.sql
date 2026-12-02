-- Let signed-in people use the table. The row level security policies in the
-- previous migration decide which rows each person actually gets.
grant select, insert, update, delete on public.todos to authenticated;
