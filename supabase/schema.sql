-- Supabase schema for ComplianceFlow invoices table
create type compliance_status as enum ('compliant', 'non-compliant');

create table if not exists invoices (
  id uuid primary key default gen_random_uuid(),
  file_name text not null,
  invoice_no text,
  tax_id text,
  total_amount numeric,
  status compliance_status not null default 'non-compliant',
  created_at timestamp with time zone not null default now()
);

-- Helpful index
create index if not exists invoices_created_at_idx on invoices (created_at desc);
