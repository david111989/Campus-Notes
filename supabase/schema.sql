create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  display_name text not null default '',
  avatar_url text not null default '',
  favorite_topics text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  title text not null check (char_length(title) >= 3),
  author text not null default 'Редакция Campus Notes',
  author_avatar_url text not null default '',
  summary text not null default '',
  content text not null,
  cover_url text not null default '',
  tags text[] not null default '{}',
  published boolean not null default true,
  featured boolean not null default false,
  likes integer not null default 0 check (likes >= 0),
  reading_time integer not null default 1 check (reading_time >= 1),
  created_at timestamptz not null default now()
);

create table if not exists public.article_likes (
  article_id uuid not null references public.articles(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (article_id, user_id)
);

alter table public.articles add column if not exists user_id uuid references auth.users(id) on delete set null;
alter table public.articles add column if not exists author_avatar_url text not null default '';
alter table public.articles add column if not exists cover_url text not null default '';
alter table public.articles add column if not exists featured boolean not null default false;
alter table public.articles add column if not exists likes integer not null default 0 check (likes >= 0);
alter table public.articles add column if not exists reading_time integer not null default 1 check (reading_time >= 1);

create index if not exists articles_created_at_idx on public.articles(created_at desc);
create index if not exists articles_published_idx on public.articles(published);
create index if not exists articles_featured_idx on public.articles(featured);
create index if not exists article_likes_user_idx on public.article_likes(user_id);

alter table public.profiles enable row level security;
alter table public.articles enable row level security;
alter table public.article_likes enable row level security;

drop policy if exists "Profiles select own" on public.profiles;
drop policy if exists "Profiles insert own" on public.profiles;
drop policy if exists "Profiles update own" on public.profiles;

drop policy if exists "Public demo select articles" on public.articles;
drop policy if exists "Public demo insert articles" on public.articles;
drop policy if exists "Public demo update articles" on public.articles;
drop policy if exists "Public demo delete articles" on public.articles;
drop policy if exists "Public select articles" on public.articles;
drop policy if exists "Authenticated insert own articles" on public.articles;
drop policy if exists "Authenticated update article likes" on public.articles;
drop policy if exists "Authors delete own articles" on public.articles;

drop policy if exists "Likes select own" on public.article_likes;
drop policy if exists "Likes insert own" on public.article_likes;
drop policy if exists "Likes delete own" on public.article_likes;

create policy "Profiles select own" on public.profiles for select using (auth.uid() = user_id);
create policy "Profiles insert own" on public.profiles for insert with check (auth.uid() = user_id);
create policy "Profiles update own" on public.profiles for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Public select articles" on public.articles for select using (true);
create policy "Authenticated insert own articles" on public.articles
  for insert to authenticated
  with check (auth.uid() = user_id);
create policy "Authenticated update article likes" on public.articles
  for update to authenticated
  using (true)
  with check (true);
create policy "Authors delete own articles" on public.articles
  for delete to authenticated
  using (auth.uid() = user_id);

create policy "Likes select own" on public.article_likes
  for select to authenticated
  using (auth.uid() = user_id);
create policy "Likes insert own" on public.article_likes
  for insert to authenticated
  with check (auth.uid() = user_id);
create policy "Likes delete own" on public.article_likes
  for delete to authenticated
  using (auth.uid() = user_id);
