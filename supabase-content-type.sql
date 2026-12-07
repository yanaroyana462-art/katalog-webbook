alter table public.books
  add column if not exists content_type text not null default 'Buku';

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'books_content_type_check'
      and conrelid = 'public.books'::regclass
  ) then
    alter table public.books
      add constraint books_content_type_check
      check (content_type in ('Buku', 'Cerpen'));
  end if;
end;
$$;
