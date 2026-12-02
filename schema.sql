-- Run once in a NEW Supabase project via SQL Editor. Do not run on existing unrelated tables.
begin;
create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated;
create table public.band_members (
  id uuid primary key references auth.users(id) on delete restrict,
  name text not null check (length(btrim(name)) between 1 and 100),
  role text not null default 'member' check (role in ('admin','member')),
  active boolean not null default true
);
create or replace function private.is_member() returns boolean language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.band_members where id=auth.uid() and active);
$$;
create or replace function private.is_admin() returns boolean language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.band_members where id=auth.uid() and active and role='admin');
$$;
revoke all on function private.is_member(), private.is_admin() from public;
grant execute on function private.is_member(), private.is_admin() to authenticated;
create table public.band_ledger (
  id uuid primary key default gen_random_uuid(),
  entry_date date not null default current_date,
  kind text not null check (kind in ('opening_cash','opening_member','member_expense','cash_expense','income','contribution','reimbursement')),
  description text not null check (length(btrim(description)) between 1 and 300),
  amount_cents bigint not null check (amount_cents between -100000000000 and 100000000000 and amount_cents<>0),
  member_id uuid references public.band_members(id) on delete restrict,
  shares jsonb not null default '{}'::jsonb check (jsonb_typeof(shares)='object'),
  reference text unique check (reference is null or length(reference) between 1 and 150),
  voided boolean not null default false,
  created_by uuid default auth.uid() references auth.users(id),
  created_at timestamptz not null default now(),
  check (kind in ('opening_cash','opening_member') or amount_cents>0),
  check ((kind in ('opening_member','member_expense','contribution','reimbursement')) = (member_id is not null)),
  check (kind='member_expense' or shares='{}'::jsonb)
);
create or replace function private.validate_ledger() returns trigger language plpgsql set search_path='' as $$
declare k text; v jsonb; n numeric; total numeric:=0;
begin
  if new.kind='member_expense' then
    for k,v in select key,value from jsonb_each(new.shares) loop
      if not exists(select 1 from public.band_members where id::text=k) then raise exception 'Unknown allocation member'; end if;
      if jsonb_typeof(v)<>'number' or (v::text)!~'^[0-9]+$' then raise exception 'Shares must be nonnegative integer agorot'; end if;
      n:=(v::text)::numeric; total:=total+n;
    end loop;
    if total<>new.amount_cents then raise exception 'Allocated shares must equal total amount'; end if;
  end if;
  return new;
end;$$;
create trigger band_validate_ledger before insert or update on public.band_ledger for each row execute function private.validate_ledger();
create table public.band_operations (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('planned_expense','task','rehearsal','show','inventory','analytics','note')),
  title text not null check (length(btrim(title)) between 1 and 180),
  details text not null default '' check (length(details)<=4000),
  due_date date,
  amount_cents bigint check (amount_cents is null or amount_cents between 0 and 100000000000),
  status text not null default 'open' check (status in ('open','approved','done','cancelled')),
  created_by uuid default auth.uid() references auth.users(id),
  created_at timestamptz not null default now(),
  check (kind<>'planned_expense' or amount_cents is not null)
);
create table public.band_audit (
  id bigint generated always as identity primary key,
  table_name text not null, action text not null, actor uuid, changed_at timestamptz not null default now(),
  before_row jsonb, after_row jsonb
);
create or replace function private.audit_change() returns trigger language plpgsql security definer set search_path='' as $$
begin
 insert into public.band_audit(table_name,action,actor,before_row,after_row)
 values(TG_TABLE_NAME,TG_OP,auth.uid(),case when TG_OP='INSERT' then null else to_jsonb(old) end,case when TG_OP='DELETE' then null else to_jsonb(new) end);
 if TG_OP='DELETE' then return old; else return new; end if;
end;$$;
create trigger band_audit_ledger after insert or update or delete on public.band_ledger for each row execute function private.audit_change();
create trigger band_audit_operations after insert or update or delete on public.band_operations for each row execute function private.audit_change();
create trigger band_audit_members after insert or update or delete on public.band_members for each row execute function private.audit_change();
alter table public.band_members enable row level security;
alter table public.band_ledger enable row level security;
alter table public.band_operations enable row level security;
alter table public.band_audit enable row level security;
revoke all on public.band_members, public.band_ledger, public.band_operations, public.band_audit from public, anon, authenticated;
grant select on public.band_members, public.band_ledger, public.band_operations to authenticated;
grant select on public.band_audit to authenticated;
grant insert (entry_date,kind,description,amount_cents,member_id,shares,reference) on public.band_ledger to authenticated;
grant update (voided) on public.band_ledger to authenticated;
grant insert (kind,title,details,due_date,amount_cents,status), update (status) on public.band_operations to authenticated;
create policy band_member_read on public.band_members for select to authenticated using (private.is_member());
create policy band_ledger_read on public.band_ledger for select to authenticated using (private.is_member());
create policy band_ledger_insert on public.band_ledger for insert to authenticated with check (private.is_admin() and created_by=auth.uid());
create policy band_ledger_void on public.band_ledger for update to authenticated using (private.is_admin()) with check (private.is_admin());
create policy band_ops_read on public.band_operations for select to authenticated using (private.is_member());
create policy band_ops_insert on public.band_operations for insert to authenticated with check (private.is_admin() and created_by=auth.uid());
create policy band_ops_update on public.band_operations for update to authenticated using (private.is_admin()) with check (private.is_admin());
create policy band_audit_read on public.band_audit for select to authenticated using (private.is_admin());
create index band_ledger_date on public.band_ledger(entry_date desc);
create index band_ops_date on public.band_operations(due_date);
commit;
-- Add users in Authentication > Users first. Then replace UUIDs and names in these examples:
-- insert into public.band_members(id,name,role) values ('USER-UUID-HERE','Your name','admin');
-- insert into public.band_members(id,name,role) values ('OTHER-UUID-HERE','Band member','member');
-- Disable a member immediately: update public.band_members set active=false where id='USER-UUID-HERE';
-- Never publish your service_role key or database password.
