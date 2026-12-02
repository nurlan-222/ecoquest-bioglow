-- ============================================================
--  ECOQUEST: BIOGLOW — Supabase schema
--  Run this whole file in Supabase → SQL Editor → New query.
--  It is safe to run more than once.
-- ============================================================

create extension if not exists "pgcrypto";

-- ---------- Tables ----------

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default 'Оқушы',
  school text not null default '',
  grade text not null default '',
  role text not null default 'student' check (role in ('student', 'admin')),
  coins integer not null default 0 check (coins >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  short_description text not null,
  description text not null,
  steps text[] not null default '{}',
  tip text,
  coins integer not null check (coins > 0),
  difficulty text not null check (difficulty in ('Оңай', 'Орташа', 'Қиын')),
  icon text not null default 'tree',
  sort_order integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  task_id uuid not null references public.tasks (id) on delete cascade,
  photo_path text not null,
  note text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  admin_comment text,
  coins_awarded integer not null default 0 check (coins_awarded >= 0),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references public.profiles (id)
);

create index if not exists submissions_user_idx on public.submissions (user_id, created_at desc);
create index if not exists submissions_status_idx on public.submissions (status, created_at desc);
create index if not exists submissions_task_idx on public.submissions (task_id);

-- One open request and one approved result per student per task.
create unique index if not exists submissions_one_pending
  on public.submissions (user_id, task_id) where status = 'pending';
create unique index if not exists submissions_one_approved
  on public.submissions (user_id, task_id) where status = 'approved';

-- ---------- Helpers ----------

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

-- ---------- New auth user → profile ----------

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, school, grade)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), 'Оқушы'),
    coalesce(new.raw_user_meta_data ->> 'school', ''),
    coalesce(new.raw_user_meta_data ->> 'grade', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- Safe profile update (students cannot touch coins/role) ----------

create or replace function public.update_my_profile(
  p_full_name text,
  p_school text,
  p_grade text
)
returns public.profiles
language plpgsql
security definer
set search_path = public
as $$
declare
  v_profile public.profiles;
begin
  if auth.uid() is null then
    raise exception 'AUTH_REQUIRED';
  end if;
  if length(trim(coalesce(p_full_name, ''))) < 2 then
    raise exception 'INVALID_NAME';
  end if;
  if length(trim(coalesce(p_school, ''))) < 2 then
    raise exception 'INVALID_SCHOOL';
  end if;
  if length(trim(coalesce(p_grade, ''))) < 1 then
    raise exception 'INVALID_GRADE';
  end if;

  update public.profiles
     set full_name = left(trim(p_full_name), 80),
         school = left(trim(p_school), 120),
         grade = left(trim(p_grade), 10)
   where id = auth.uid()
   returning * into v_profile;

  if v_profile.id is null then
    raise exception 'PROFILE_NOT_FOUND';
  end if;

  return v_profile;
end;
$$;

revoke all on function public.update_my_profile(text, text, text) from public;
grant execute on function public.update_my_profile(text, text, text) to authenticated;

-- ---------- Admin review (approve → award coins atomically) ----------

create or replace function public.review_submission(
  p_submission_id uuid,
  p_status text,
  p_comment text default null
)
returns public.submissions
language plpgsql
security definer
set search_path = public
as $$
declare
  v_submission public.submissions;
  v_task public.tasks;
begin
  if not public.is_admin() then
    raise exception 'FORBIDDEN';
  end if;
  if p_status not in ('approved', 'rejected') then
    raise exception 'BAD_STATUS';
  end if;

  select * into v_submission
    from public.submissions
   where id = p_submission_id
   for update;

  if not found then
    raise exception 'NOT_FOUND';
  end if;
  if v_submission.status <> 'pending' then
    raise exception 'ALREADY_REVIEWED';
  end if;

  select * into v_task from public.tasks where id = v_submission.task_id;

  update public.submissions
     set status = p_status,
         admin_comment = nullif(left(trim(coalesce(p_comment, '')), 500), ''),
         reviewed_at = now(),
         reviewed_by = auth.uid(),
         coins_awarded = case when p_status = 'approved' then v_task.coins else 0 end
   where id = p_submission_id
   returning * into v_submission;

  if p_status = 'approved' then
    update public.profiles
       set coins = coins + v_task.coins
     where id = v_submission.user_id;
  end if;

  return v_submission;
end;
$$;

revoke all on function public.review_submission(uuid, text, text) from public;
grant execute on function public.review_submission(uuid, text, text) to authenticated;

-- ---------- Row Level Security ----------

alter table public.profiles enable row level security;
alter table public.tasks enable row level security;
alter table public.submissions enable row level security;

drop policy if exists "profiles_read_authenticated" on public.profiles;
create policy "profiles_read_authenticated"
  on public.profiles for select
  to authenticated
  using (true);

drop policy if exists "tasks_read_all" on public.tasks;
create policy "tasks_read_all"
  on public.tasks for select
  using (true);

drop policy if exists "submissions_read_own_or_admin" on public.submissions;
create policy "submissions_read_own_or_admin"
  on public.submissions for select
  to authenticated
  using (user_id = auth.uid() or public.is_admin());

drop policy if exists "submissions_insert_own" on public.submissions;
create policy "submissions_insert_own"
  on public.submissions for insert
  to authenticated
  with check (
    user_id = auth.uid()
    and status = 'pending'
    and coins_awarded = 0
    and photo_path like auth.uid()::text || '/%'
  );

drop policy if exists "submissions_delete_own_pending" on public.submissions;
create policy "submissions_delete_own_pending"
  on public.submissions for delete
  to authenticated
  using (user_id = auth.uid() and status = 'pending');

-- No UPDATE policies: all status changes go through review_submission().

-- ---------- Leaderboards ----------

create or replace view public.student_leaderboard
with (security_invoker = true)
as
select
  p.id,
  p.full_name,
  p.school,
  p.grade,
  p.coins,
  coalesce(
    (select count(*) from public.submissions s
      where s.user_id = p.id and s.status = 'approved'),
    0
  )::int as approved_count
from public.profiles p
where p.role = 'student';

create or replace view public.class_leaderboard
with (security_invoker = true)
as
select
  school,
  grade,
  count(*)::int as students,
  sum(coins)::int as total_coins,
  max(coins)::int as top_coins
from public.profiles
where role = 'student' and length(trim(school)) > 0
group by school, grade;

grant select on public.student_leaderboard to authenticated;
grant select on public.class_leaderboard to authenticated;

-- ---------- Photo storage ----------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'proofs',
  'proofs',
  false,
  4194304,
  array['image/jpeg', 'image/png', 'image/webp', 'image/heic']
)
on conflict (id) do update
  set public = false,
      file_size_limit = 4194304,
      allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'image/heic'];

drop policy if exists "proofs_insert_own" on storage.objects;
create policy "proofs_insert_own"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'proofs'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "proofs_read_own_or_admin" on storage.objects;
create policy "proofs_read_own_or_admin"
  on storage.objects for select
  to authenticated
  using (
    bucket_id = 'proofs'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_admin()
    )
  );

drop policy if exists "proofs_delete_own" on storage.objects;
create policy "proofs_delete_own"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'proofs'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- ---------- Seed tasks ----------

insert into public.tasks
  (slug, title, short_description, description, steps, tip, coins, difficulty, icon, sort_order, active)
values
  (
    'kuska-uja-zhasau',
    'Құсқа ұя жасау',
    'Құстарға жылы баспана сыйлап, мектеп ауласын тірілт.',
    'Ағаш қалдықтарынан қарапайым құс ұясын жасап, мектеп ауласындағы ағашқа іліңіз. Ұяны құстарға қауіпсіз биіктікке орналастырып, суретін түсіріңіз.',
    array[
      'Қағазға ұяның жобасын сызыңыз.',
      'Ата-анаңызбен бірге ағаш қалдықтарынан ұя жасаңыз.',
      'Ұяны 2–3 метр биіктікке бекітіп, фотосурет түсіріңіз.'
    ],
    'Ұяға кіретін тесіктің диаметрі 3–4 см болғаны жөн.',
    40, 'Қиын', 'birdhouse', 1, true
  ),
  (
    'agash-otyrgyzu',
    'Ағаш отырғызу',
    'Көшет отырғызып, болашақ орманның негізін қала.',
    'Мектеп ауласына немесе үйіңізге жас көшет отырғызып, оны суғарыңыз. Көшеттің жанында тұрып фотосурет түсіріңіз.',
    array[
      'Жергілікті климатқа сай көшет таңдаңыз.',
      'Шұңқыр қазып, көшетті отырғызып, су құйыңыз.',
      'Көшеттің жанында фотосурет түсіріңіз.'
    ],
    'Көшетті отырғызғаннан кейін алғашқы аптада әр күні суғарыңыз.',
    50, 'Орташа', 'tree', 2, true
  ),
  (
    'kokysty-suryptau',
    'Қоқысты сұрыптау',
    'Пластик, қағаз бен шыныны бөлек жинап, табиғатты қорға.',
    'Үйде немесе мектепте қоқысты пластик, қағаз, шыны және органикалық қалдықтарға бөліп жинаңыз. Дайын сұрыпталған қалдықтардың фотосуретін түсіріңіз.',
    array[
      'Төрт түрлі қалдыққа арналған жәшіктер дайындаңыз.',
      'Қоқысты түріне қарай бөліп жинаңыз.',
      'Сұрыпталған қалдықтарды фотосуретке түсіріңіз.'
    ],
    'Пластик бөтелкелерді тапсырмас бұрын сығып, қақпағын бөлек жинаңыз.',
    25, 'Оңай', 'recycle', 3, true
  ),
  (
    'gul-egu',
    'Гүл егу',
    'Мектеп гүлзарын алуан түсті гүлге орап, көрік бер.',
    'Мектеп ауласындағы гүлзарға гүл көшеттерін немесе тұқымдарын егіп, суғарыңыз. Жұмыс барысын фотосуретке түсіріңіз.',
    array[
      'Гүлзардың орнын таңдап, топырақты жұмсартыңыз.',
      'Гүл көшеттерін немесе тұқымдарын егіңіз.',
      'Су құйып, егілген гүлзардың фотосуретін түсіріңіз.'
    ],
    'Гүлдерді таңертең немесе кешке суғарған тиімді.',
    30, 'Оңай', 'flower', 4, true
  ),
  (
    'mektep-aulasyn-tazalau',
    'Мектеп ауласын тазалау',
    'Ауланы қоқыстан тазалап, мектебіңді жасыл аймаққа айналдыр.',
    'Мектеп ауласын қоқыстан тазалап, қалдықтарды қоқыс жәшігіне тастаңыз. Тазалау барысындағы немесе жиналған қалдықтардың фотосуретін түсіріңіз.',
    array[
      'Қолғап пен қоқыс қапшығын дайындаңыз.',
      'Ауладағы қоқысты жинап, түріне қарай бөліңіз.',
      'Жиналған қалдықтардың фотосуретін түсіріңіз.'
    ],
    'Қауіпті қалдықтарды (шыны сынықтары, батареялар) ересектерге көрсетіңіз.',
    35, 'Орташа', 'broom', 5, true
  )
on conflict (slug) do update
  set title = excluded.title,
      short_description = excluded.short_description,
      description = excluded.description,
      steps = excluded.steps,
      tip = excluded.tip,
      coins = excluded.coins,
      difficulty = excluded.difficulty,
      icon = excluded.icon,
      sort_order = excluded.sort_order,
      active = excluded.active;

-- ---------- Make an administrator ----------
-- After registering on the site, run this once with the admin's email:
--
-- update public.profiles
--    set role = 'admin'
--  where id = (select id from auth.users where email = 'admin@example.com');
