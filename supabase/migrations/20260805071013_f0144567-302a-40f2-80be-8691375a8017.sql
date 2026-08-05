-- 1. Extend resellers
ALTER TABLE public.resellers
  ADD COLUMN IF NOT EXISTS parent_reseller_id uuid REFERENCES public.resellers(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS territory_id uuid,
  ADD COLUMN IF NOT EXISTS legal_name text,
  ADD COLUMN IF NOT EXISTS reseller_type text NOT NULL DEFAULT 'standard',
  ADD COLUMN IF NOT EXISTS address jsonb NOT NULL DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS tax_id text,
  ADD COLUMN IF NOT EXISTS franchise_code text,
  ADD COLUMN IF NOT EXISTS commission_rate numeric(5,2) NOT NULL DEFAULT 10,
  ADD COLUMN IF NOT EXISTS joined_at date,
  ADD COLUMN IF NOT EXISTS last_active_at timestamptz;

-- 2. Territories
CREATE TABLE IF NOT EXISTS public.territories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL UNIQUE,
  name text NOT NULL,
  state text,
  districts text[] NOT NULL DEFAULT '{}',
  monthly_target numeric(14,2) NOT NULL DEFAULT 0,
  manager_name text,
  status text NOT NULL DEFAULT 'active',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.territories TO authenticated;
GRANT ALL ON public.territories TO service_role;
ALTER TABLE public.territories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "territories read" ON public.territories FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager') OR public.has_role(auth.uid(),'staff'));
CREATE POLICY "territories write" ON public.territories FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager')) WITH CHECK (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager'));
CREATE TRIGGER territories_updated_at BEFORE UPDATE ON public.territories FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.resellers
  ADD CONSTRAINT resellers_territory_id_fkey FOREIGN KEY (territory_id) REFERENCES public.territories(id) ON DELETE SET NULL;

-- 3. Applications
CREATE TABLE IF NOT EXISTS public.reseller_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_number text NOT NULL UNIQUE,
  company_name text NOT NULL,
  contact_name text,
  email text NOT NULL,
  phone text,
  requested_type text NOT NULL DEFAULT 'standard',
  territory_id uuid REFERENCES public.territories(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'pending',
  risk_score integer NOT NULL DEFAULT 0,
  reviewer_id uuid,
  review_notes text,
  payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  submitted_at timestamptz NOT NULL DEFAULT now(),
  decided_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.reseller_applications TO authenticated;
GRANT ALL ON public.reseller_applications TO service_role;
ALTER TABLE public.reseller_applications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "applications read" ON public.reseller_applications FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager') OR public.has_role(auth.uid(),'staff'));
CREATE POLICY "applications write" ON public.reseller_applications FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager')) WITH CHECK (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager'));
CREATE TRIGGER reseller_applications_updated_at BEFORE UPDATE ON public.reseller_applications FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 4. Documents
CREATE TABLE IF NOT EXISTS public.reseller_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reseller_id uuid REFERENCES public.resellers(id) ON DELETE CASCADE,
  application_id uuid REFERENCES public.reseller_applications(id) ON DELETE CASCADE,
  document_type text NOT NULL,
  document_number text,
  file_path text,
  status text NOT NULL DEFAULT 'pending',
  reviewer_id uuid,
  review_notes text,
  expires_on date,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.reseller_documents TO authenticated;
GRANT ALL ON public.reseller_documents TO service_role;
ALTER TABLE public.reseller_documents ENABLE ROW LEVEL SECURITY;
CREATE POLICY "documents read" ON public.reseller_documents FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager') OR public.has_role(auth.uid(),'staff'));
CREATE POLICY "documents write" ON public.reseller_documents FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager')) WITH CHECK (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager'));
CREATE TRIGGER reseller_documents_updated_at BEFORE UPDATE ON public.reseller_documents FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 5. Products
CREATE TABLE IF NOT EXISTS public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sku text NOT NULL UNIQUE,
  name text NOT NULL,
  category text,
  description text,
  list_price numeric(14,2) NOT NULL DEFAULT 0,
  tax_rate numeric(5,2) NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'active',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.products TO authenticated;
GRANT ALL ON public.products TO service_role;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "products read" ON public.products FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager') OR public.has_role(auth.uid(),'staff'));
CREATE POLICY "products write" ON public.products FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager')) WITH CHECK (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager'));
CREATE TRIGGER products_updated_at BEFORE UPDATE ON public.products FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE IF NOT EXISTS public.reseller_products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reseller_id uuid NOT NULL REFERENCES public.resellers(id) ON DELETE CASCADE,
  product_id uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  reseller_price numeric(14,2) NOT NULL DEFAULT 0,
  margin_percent numeric(5,2) NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'active',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (reseller_id, product_id)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.reseller_products TO authenticated;
GRANT ALL ON public.reseller_products TO service_role;
ALTER TABLE public.reseller_products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "reseller_products read" ON public.reseller_products FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager') OR public.has_role(auth.uid(),'staff'));
CREATE POLICY "reseller_products write" ON public.reseller_products FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager')) WITH CHECK (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager'));
CREATE TRIGGER reseller_products_updated_at BEFORE UPDATE ON public.reseller_products FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 6. Customers / orders
CREATE TABLE IF NOT EXISTS public.customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reseller_id uuid REFERENCES public.resellers(id) ON DELETE SET NULL,
  customer_code text NOT NULL UNIQUE,
  name text NOT NULL,
  company_name text,
  email text,
  phone text,
  billing_address jsonb NOT NULL DEFAULT '{}'::jsonb,
  status text NOT NULL DEFAULT 'active',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.customers TO authenticated;
GRANT ALL ON public.customers TO service_role;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "customers read" ON public.customers FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager') OR public.has_role(auth.uid(),'staff'));
CREATE POLICY "customers write" ON public.customers FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager')) WITH CHECK (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager'));
CREATE TRIGGER customers_updated_at BEFORE UPDATE ON public.customers FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE IF NOT EXISTS public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text NOT NULL UNIQUE,
  reseller_id uuid REFERENCES public.resellers(id) ON DELETE SET NULL,
  customer_id uuid REFERENCES public.customers(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'draft',
  subtotal numeric(14,2) NOT NULL DEFAULT 0,
  tax_amount numeric(14,2) NOT NULL DEFAULT 0,
  total_amount numeric(14,2) NOT NULL DEFAULT 0,
  payment_status text NOT NULL DEFAULT 'pending',
  ordered_at timestamptz NOT NULL DEFAULT now(),
  fulfilled_at timestamptz,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.orders TO authenticated;
GRANT ALL ON public.orders TO service_role;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "orders read" ON public.orders FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager') OR public.has_role(auth.uid(),'staff'));
CREATE POLICY "orders write" ON public.orders FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager')) WITH CHECK (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager'));
CREATE TRIGGER orders_updated_at BEFORE UPDATE ON public.orders FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE IF NOT EXISTS public.order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id uuid REFERENCES public.products(id) ON DELETE SET NULL,
  quantity integer NOT NULL DEFAULT 1,
  unit_price numeric(14,2) NOT NULL DEFAULT 0,
  tax_amount numeric(14,2) NOT NULL DEFAULT 0,
  line_total numeric(14,2) NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.order_items TO authenticated;
GRANT ALL ON public.order_items TO service_role;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "order_items read" ON public.order_items FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager') OR public.has_role(auth.uid(),'staff'));
CREATE POLICY "order_items write" ON public.order_items FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager')) WITH CHECK (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager'));

-- 7. Money
CREATE TABLE IF NOT EXISTS public.wallet_accounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reseller_id uuid NOT NULL UNIQUE REFERENCES public.resellers(id) ON DELETE CASCADE,
  currency text NOT NULL DEFAULT 'INR',
  available_balance numeric(14,2) NOT NULL DEFAULT 0,
  pending_balance numeric(14,2) NOT NULL DEFAULT 0,
  lifetime_earnings numeric(14,2) NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'active',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.wallet_accounts TO authenticated;
GRANT ALL ON public.wallet_accounts TO service_role;
ALTER TABLE public.wallet_accounts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "wallets read" ON public.wallet_accounts FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager') OR public.has_role(auth.uid(),'staff'));
CREATE POLICY "wallets write" ON public.wallet_accounts FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager')) WITH CHECK (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager'));
CREATE TRIGGER wallet_accounts_updated_at BEFORE UPDATE ON public.wallet_accounts FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE IF NOT EXISTS public.wallet_transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  wallet_id uuid NOT NULL REFERENCES public.wallet_accounts(id) ON DELETE CASCADE,
  reference_type text NOT NULL DEFAULT 'manual',
  reference_id uuid,
  transaction_type text NOT NULL DEFAULT 'credit',
  amount numeric(14,2) NOT NULL DEFAULT 0,
  balance_after numeric(14,2) NOT NULL DEFAULT 0,
  description text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'posted',
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.wallet_transactions TO authenticated;
GRANT ALL ON public.wallet_transactions TO service_role;
ALTER TABLE public.wallet_transactions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "wallet_tx read" ON public.wallet_transactions FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager') OR public.has_role(auth.uid(),'staff'));
CREATE POLICY "wallet_tx write" ON public.wallet_transactions FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager')) WITH CHECK (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager'));

CREATE TABLE IF NOT EXISTS public.commissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reseller_id uuid REFERENCES public.resellers(id) ON DELETE SET NULL,
  order_id uuid REFERENCES public.orders(id) ON DELETE SET NULL,
  commission_number text NOT NULL UNIQUE,
  basis_amount numeric(14,2) NOT NULL DEFAULT 0,
  rate numeric(5,2) NOT NULL DEFAULT 0,
  commission_amount numeric(14,2) NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'pending',
  earned_at timestamptz NOT NULL DEFAULT now(),
  approved_at timestamptz,
  paid_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.commissions TO authenticated;
GRANT ALL ON public.commissions TO service_role;
ALTER TABLE public.commissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "commissions read" ON public.commissions FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager') OR public.has_role(auth.uid(),'staff'));
CREATE POLICY "commissions write" ON public.commissions FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager')) WITH CHECK (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager'));
CREATE TRIGGER commissions_updated_at BEFORE UPDATE ON public.commissions FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE IF NOT EXISTS public.payouts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reseller_id uuid REFERENCES public.resellers(id) ON DELETE SET NULL,
  payout_number text NOT NULL UNIQUE,
  amount numeric(14,2) NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'pending',
  payment_method text NOT NULL DEFAULT 'bank_transfer',
  payment_reference text,
  hold_reason text,
  requested_at timestamptz NOT NULL DEFAULT now(),
  approved_at timestamptz,
  processed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.payouts TO authenticated;
GRANT ALL ON public.payouts TO service_role;
ALTER TABLE public.payouts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "payouts read" ON public.payouts FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager') OR public.has_role(auth.uid(),'staff'));
CREATE POLICY "payouts write" ON public.payouts FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager')) WITH CHECK (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager'));
CREATE TRIGGER payouts_updated_at BEFORE UPDATE ON public.payouts FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 8. Growth
CREATE TABLE IF NOT EXISTS public.targets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reseller_id uuid REFERENCES public.resellers(id) ON DELETE CASCADE,
  period_start date NOT NULL,
  period_end date NOT NULL,
  revenue_target numeric(14,2) NOT NULL DEFAULT 0,
  order_target integer NOT NULL DEFAULT 0,
  customer_target integer NOT NULL DEFAULT 0,
  achieved_revenue numeric(14,2) NOT NULL DEFAULT 0,
  achieved_orders integer NOT NULL DEFAULT 0,
  achieved_customers integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'active',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.targets TO authenticated;
GRANT ALL ON public.targets TO service_role;
ALTER TABLE public.targets ENABLE ROW LEVEL SECURITY;
CREATE POLICY "targets read" ON public.targets FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager') OR public.has_role(auth.uid(),'staff'));
CREATE POLICY "targets write" ON public.targets FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager')) WITH CHECK (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager'));
CREATE TRIGGER targets_updated_at BEFORE UPDATE ON public.targets FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE IF NOT EXISTS public.incentives (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  incentive_type text NOT NULL DEFAULT 'cash',
  value numeric(14,2) NOT NULL DEFAULT 0,
  criteria jsonb NOT NULL DEFAULT '{}'::jsonb,
  starts_at date,
  ends_at date,
  status text NOT NULL DEFAULT 'active',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.incentives TO authenticated;
GRANT ALL ON public.incentives TO service_role;
ALTER TABLE public.incentives ENABLE ROW LEVEL SECURITY;
CREATE POLICY "incentives read" ON public.incentives FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager') OR public.has_role(auth.uid(),'staff'));
CREATE POLICY "incentives write" ON public.incentives FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager')) WITH CHECK (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager'));
CREATE TRIGGER incentives_updated_at BEFORE UPDATE ON public.incentives FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE IF NOT EXISTS public.reseller_incentives (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reseller_id uuid NOT NULL REFERENCES public.resellers(id) ON DELETE CASCADE,
  incentive_id uuid NOT NULL REFERENCES public.incentives(id) ON DELETE CASCADE,
  progress numeric(6,2) NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'in_progress',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (reseller_id, incentive_id)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.reseller_incentives TO authenticated;
GRANT ALL ON public.reseller_incentives TO service_role;
ALTER TABLE public.reseller_incentives ENABLE ROW LEVEL SECURITY;
CREATE POLICY "reseller_incentives read" ON public.reseller_incentives FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager') OR public.has_role(auth.uid(),'staff'));
CREATE POLICY "reseller_incentives write" ON public.reseller_incentives FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager')) WITH CHECK (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager'));
CREATE TRIGGER reseller_incentives_updated_at BEFORE UPDATE ON public.reseller_incentives FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 9. Governance / ops
CREATE TABLE IF NOT EXISTS public.approval_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type text NOT NULL,
  entity_id uuid,
  action text NOT NULL,
  assigned_role text NOT NULL DEFAULT 'manager',
  status text NOT NULL DEFAULT 'pending',
  priority text NOT NULL DEFAULT 'normal',
  reason text,
  decided_by uuid,
  decided_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.approval_requests TO authenticated;
GRANT ALL ON public.approval_requests TO service_role;
ALTER TABLE public.approval_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "approvals read" ON public.approval_requests FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager') OR public.has_role(auth.uid(),'staff'));
CREATE POLICY "approvals write" ON public.approval_requests FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager')) WITH CHECK (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager'));
CREATE TRIGGER approval_requests_updated_at BEFORE UPDATE ON public.approval_requests FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE IF NOT EXISTS public.support_tickets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_number text NOT NULL UNIQUE,
  reseller_id uuid REFERENCES public.resellers(id) ON DELETE SET NULL,
  subject text NOT NULL,
  description text,
  category text NOT NULL DEFAULT 'general',
  priority text NOT NULL DEFAULT 'normal',
  status text NOT NULL DEFAULT 'open',
  assigned_to uuid,
  resolved_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.support_tickets TO authenticated;
GRANT ALL ON public.support_tickets TO service_role;
ALTER TABLE public.support_tickets ENABLE ROW LEVEL SECURITY;
CREATE POLICY "tickets read" ON public.support_tickets FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager') OR public.has_role(auth.uid(),'staff'));
CREATE POLICY "tickets write" ON public.support_tickets FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager')) WITH CHECK (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager'));
CREATE TRIGGER support_tickets_updated_at BEFORE UPDATE ON public.support_tickets FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE IF NOT EXISTS public.reseller_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  setting_key text NOT NULL UNIQUE,
  setting_value jsonb NOT NULL DEFAULT '{}'::jsonb,
  description text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.reseller_settings TO authenticated;
GRANT ALL ON public.reseller_settings TO service_role;
ALTER TABLE public.reseller_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "settings read" ON public.reseller_settings FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager') OR public.has_role(auth.uid(),'staff'));
CREATE POLICY "settings write" ON public.reseller_settings FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager')) WITH CHECK (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager'));
CREATE TRIGGER reseller_settings_updated_at BEFORE UPDATE ON public.reseller_settings FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 10. Seed data
INSERT INTO public.territories (id,code,name,state,districts,monthly_target,manager_name) VALUES
('10000000-0000-0000-0000-000000000001','IN-WEST-MH','Maharashtra West','Maharashtra',ARRAY['Mumbai','Pune','Nashik'],2500000,'Neha Kulkarni'),
('10000000-0000-0000-0000-000000000002','IN-SOUTH-KA','Karnataka South','Karnataka',ARRAY['Bengaluru Urban','Mysuru','Tumakuru'],2200000,'Arjun Rao'),
('10000000-0000-0000-0000-000000000003','IN-NORTH-DL','Delhi NCR','Delhi',ARRAY['New Delhi','South Delhi','Gurugram','Noida'],3000000,'Ritika Sharma')
ON CONFLICT (code) DO NOTHING;

INSERT INTO public.resellers (id,parent_reseller_id,territory_id,code,business_name,legal_name,contact_name,reseller_type,status,kyc_status,email,phone,region,tier,address,tax_id,franchise_code,commission_rate,joined_at,last_active_at) VALUES
('20000000-0000-0000-0000-000000000001',NULL,'10000000-0000-0000-0000-000000000001','RS-MH-001','Aarav Digital Solutions','Aarav Digital Solutions Private Limited','Aarav Shah','master','active','approved','operations@aaravdigital.example','+91 98765 41001','Maharashtra','platinum','{"city":"Mumbai","state":"Maharashtra","postal_code":"400001"}',' 27AABCA1234A1Z5','FR-MH-01',18.00,'2025-04-15',now()-interval '12 minutes'),
('20000000-0000-0000-0000-000000000002','20000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001','RS-MH-014','Pinnacle Business Systems','Pinnacle Business Systems LLP','Sneha Joshi','regional','active','approved','sales@pinnaclebusiness.example','+91 98765 41014','Maharashtra','gold','{"city":"Pune","state":"Maharashtra","postal_code":"411001"}','27AAVFP8421D1ZX','FR-MH-07',15.00,'2025-07-01',now()-interval '2 hours'),
('20000000-0000-0000-0000-000000000003',NULL,'10000000-0000-0000-0000-000000000002','RS-KA-008','Nexa Cloud Partners','Nexa Cloud Partners Private Limited','Divya Rao','regional','active','approved','partnerdesk@nexacloud.example','+91 98765 42008','Karnataka','gold','{"city":"Bengaluru","state":"Karnataka","postal_code":"560001"}','29AACCN7412Q1Z2','FR-KA-03',16.50,'2025-05-20',now()-interval '38 minutes'),
('20000000-0000-0000-0000-000000000004',NULL,'10000000-0000-0000-0000-000000000003','RS-DL-021','Orbit Enterprise Services','Orbit Enterprise Services LLP','Rahul Khanna','standard','suspended','needs_information','compliance@orbitenterprise.example','+91 98765 43021','Delhi NCR','starter','{"city":"Gurugram","state":"Haryana","postal_code":"122001"}','06AAGFO3298L1ZV','FR-NCR-09',12.00,'2025-10-09',now()-interval '9 days')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.reseller_applications (id,application_number,company_name,contact_name,email,phone,requested_type,territory_id,status,risk_score,submitted_at,payload) VALUES
('30000000-0000-0000-0000-000000000001','APP-2026-00184','BluePeak Technologies','Meera Iyer','meera@bluepeak.example','+91 98765 44031','standard','10000000-0000-0000-0000-000000000002','in_review',18,now()-interval '2 days','{"experience_years":7,"expected_monthly_sales":450000}'),
('30000000-0000-0000-0000-000000000002','APP-2026-00185','Vertex IT Distribution','Kabir Mehta','kabir@vertexit.example','+91 98765 44032','regional','10000000-0000-0000-0000-000000000003','pending',32,now()-interval '18 hours','{"experience_years":11,"expected_monthly_sales":900000}'),
('30000000-0000-0000-0000-000000000003','APP-2026-00186','Saffron Software Services','Ananya Desai','ananya@saffronsoftware.example','+91 98765 44033','associate','10000000-0000-0000-0000-000000000001','needs_information',44,now()-interval '4 days','{"experience_years":4,"expected_monthly_sales":275000}')
ON CONFLICT (application_number) DO NOTHING;

INSERT INTO public.reseller_documents (reseller_id,application_id,document_type,document_number,status,expires_on) VALUES
('20000000-0000-0000-0000-000000000001',NULL,'tax_registration','27AABCA1234A1Z5','verified','2027-03-31'),
('20000000-0000-0000-0000-000000000004',NULL,'address_proof','AP-99213','rejected','2026-06-30'),
(NULL,'30000000-0000-0000-0000-000000000001','identity_proof','ID-55120','pending',NULL);

INSERT INTO public.products (id,sku,name,category,description,list_price,tax_rate) VALUES
('40000000-0000-0000-0000-000000000001','SV-CRM-PRO','Software Vala CRM Pro','Business Software','Annual CRM subscription for growing teams',72000,18),
('40000000-0000-0000-0000-000000000002','SV-ERP-BIZ','Software Vala ERP Business','Business Software','Integrated ERP suite for mid-market operations',180000,18),
('40000000-0000-0000-0000-000000000003','SV-HR-PLUS','Software Vala HR Plus','HR Software','Payroll, attendance, and employee lifecycle suite',96000,18)
ON CONFLICT (sku) DO NOTHING;

INSERT INTO public.reseller_products (reseller_id,product_id,reseller_price,margin_percent) VALUES
('20000000-0000-0000-0000-000000000001','40000000-0000-0000-0000-000000000001',59040,18),
('20000000-0000-0000-0000-000000000001','40000000-0000-0000-0000-000000000002',147600,18),
('20000000-0000-0000-0000-000000000002','40000000-0000-0000-0000-000000000001',61200,15),
('20000000-0000-0000-0000-000000000003','40000000-0000-0000-0000-000000000003',80160,16.5)
ON CONFLICT (reseller_id, product_id) DO NOTHING;

INSERT INTO public.customers (id,reseller_id,customer_code,name,company_name,email,phone,billing_address) VALUES
('50000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000001','CUS-02641','Rohan Bhatia','Meridian Logistics Private Limited','rohan@meridianlogistics.example','+91 98210 55001','{"city":"Mumbai","state":"Maharashtra"}'),
('50000000-0000-0000-0000-000000000002','20000000-0000-0000-0000-000000000002','CUS-02642','Priya Nair','Northstar Retail LLP','priya@northstarretail.example','+91 98210 55002','{"city":"Pune","state":"Maharashtra"}'),
('50000000-0000-0000-0000-000000000003','20000000-0000-0000-0000-000000000003','CUS-02643','Vikram Shetty','Coral Manufacturing Limited','vikram@coralmfg.example','+91 98210 55003','{"city":"Bengaluru","state":"Karnataka"}')
ON CONFLICT (customer_code) DO NOTHING;

INSERT INTO public.orders (id,order_number,reseller_id,customer_id,status,subtotal,tax_amount,total_amount,payment_status,ordered_at,fulfilled_at) VALUES
('60000000-0000-0000-0000-000000000001','ORD-2026-008421','20000000-0000-0000-0000-000000000001','50000000-0000-0000-0000-000000000001','fulfilled',180000,32400,212400,'paid',now()-interval '12 days',now()-interval '10 days'),
('60000000-0000-0000-0000-000000000002','ORD-2026-008422','20000000-0000-0000-0000-000000000002','50000000-0000-0000-0000-000000000002','processing',72000,12960,84960,'paid',now()-interval '3 days',NULL),
('60000000-0000-0000-0000-000000000003','ORD-2026-008423','20000000-0000-0000-0000-000000000003','50000000-0000-0000-0000-000000000003','confirmed',96000,17280,113280,'partially_paid',now()-interval '1 day',NULL)
ON CONFLICT (order_number) DO NOTHING;

INSERT INTO public.order_items (order_id,product_id,quantity,unit_price,tax_amount,line_total) VALUES
('60000000-0000-0000-0000-000000000001','40000000-0000-0000-0000-000000000002',1,180000,32400,212400),
('60000000-0000-0000-0000-000000000002','40000000-0000-0000-0000-000000000001',1,72000,12960,84960),
('60000000-0000-0000-0000-000000000003','40000000-0000-0000-0000-000000000003',1,96000,17280,113280);

INSERT INTO public.wallet_accounts (id,reseller_id,available_balance,pending_balance,lifetime_earnings) VALUES
('70000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000001',248600,32400,1378200),
('70000000-0000-0000-0000-000000000002','20000000-0000-0000-0000-000000000002',87350,10800,492750),
('70000000-0000-0000-0000-000000000003','20000000-0000-0000-0000-000000000003',116200,15840,668400),
('70000000-0000-0000-0000-000000000004','20000000-0000-0000-0000-000000000004',0,0,148500)
ON CONFLICT (reseller_id) DO NOTHING;

INSERT INTO public.wallet_transactions (wallet_id,reference_type,reference_id,transaction_type,amount,balance_after,description) VALUES
('70000000-0000-0000-0000-000000000001','order','60000000-0000-0000-0000-000000000001','credit',32400,248600,'Commission credited for ORD-2026-008421'),
('70000000-0000-0000-0000-000000000002','order','60000000-0000-0000-0000-000000000002','hold',10800,87350,'Commission pending fulfillment for ORD-2026-008422'),
('70000000-0000-0000-0000-000000000003','order','60000000-0000-0000-0000-000000000003','hold',15840,116200,'Commission pending payment completion for ORD-2026-008423');

INSERT INTO public.commissions (id,reseller_id,order_id,commission_number,basis_amount,rate,commission_amount,status,earned_at,approved_at,paid_at) VALUES
('80000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000001','60000000-0000-0000-0000-000000000001','COM-2026-006112',180000,18,32400,'paid',now()-interval '12 days',now()-interval '11 days',now()-interval '10 days'),
('80000000-0000-0000-0000-000000000002','20000000-0000-0000-0000-000000000002','60000000-0000-0000-0000-000000000002','COM-2026-006113',72000,15,10800,'pending',now()-interval '3 days',NULL,NULL),
('80000000-0000-0000-0000-000000000003','20000000-0000-0000-0000-000000000003','60000000-0000-0000-0000-000000000003','COM-2026-006114',96000,16.5,15840,'held',now()-interval '1 day',NULL,NULL)
ON CONFLICT (commission_number) DO NOTHING;

INSERT INTO public.payouts (id,reseller_id,payout_number,amount,status,payment_method,payment_reference,requested_at,approved_at,processed_at,hold_reason) VALUES
('90000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000001','PAY-2026-001531',125000,'paid','bank_transfer','UTR26072118421',now()-interval '15 days',now()-interval '14 days',now()-interval '13 days',NULL),
('90000000-0000-0000-0000-000000000002','20000000-0000-0000-0000-000000000002','PAY-2026-001532',75000,'pending','bank_transfer',NULL,now()-interval '1 day',NULL,NULL,NULL),
('90000000-0000-0000-0000-000000000003','20000000-0000-0000-0000-000000000004','PAY-2026-001533',48000,'held','bank_transfer',NULL,now()-interval '3 days',NULL,NULL,'KYC address proof requires re-verification')
ON CONFLICT (payout_number) DO NOTHING;

INSERT INTO public.targets (reseller_id,period_start,period_end,revenue_target,order_target,customer_target,achieved_revenue,achieved_orders,achieved_customers,status) VALUES
('20000000-0000-0000-0000-000000000001','2026-08-01','2026-08-31',900000,10,8,412000,4,3,'active'),
('20000000-0000-0000-0000-000000000002','2026-08-01','2026-08-31',500000,7,5,184000,2,2,'active'),
('20000000-0000-0000-0000-000000000003','2026-08-01','2026-08-31',650000,8,6,276000,3,2,'active');

INSERT INTO public.incentives (id,name,description,incentive_type,value,criteria,starts_at,ends_at,status) VALUES
('a0000000-0000-0000-0000-000000000001','August Growth Accelerator','Reward for exceeding monthly revenue target by at least 15 percent','cash',25000,'{"minimum_target_percent":115}','2026-08-01','2026-08-31','active'),
('a0000000-0000-0000-0000-000000000002','New Customer Champion','Additional commission rate for ten qualified new customers','bonus_rate',2,'{"new_customers":10}','2026-08-01','2026-09-30','active')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.reseller_incentives (reseller_id,incentive_id,progress,status) VALUES
('20000000-0000-0000-0000-000000000001','a0000000-0000-0000-0000-000000000001',45.78,'in_progress'),
('20000000-0000-0000-0000-000000000002','a0000000-0000-0000-0000-000000000002',40,'in_progress')
ON CONFLICT (reseller_id, incentive_id) DO NOTHING;

INSERT INTO public.approval_requests (entity_type,entity_id,action,assigned_role,status,priority,reason) VALUES
('reseller_application','30000000-0000-0000-0000-000000000001','approve_onboarding','manager','in_review','normal','KYC and territory availability review'),
('payout','90000000-0000-0000-0000-000000000002','approve_payout','admin','pending','high','Payout exceeds manager approval authority'),
('reseller','20000000-0000-0000-0000-000000000004','restore_account','admin','pending','critical','Suspended account requires compliance clearance');

INSERT INTO public.support_tickets (ticket_number,reseller_id,subject,description,category,priority,status) VALUES
('SUP-2026-00431','20000000-0000-0000-0000-000000000002','Order provisioning delay','Customer license provisioning has remained in processing for more than 24 hours.','orders','high','in_progress'),
('SUP-2026-00432','20000000-0000-0000-0000-000000000003','Commission calculation clarification','Please confirm the applied margin for the HR Plus annual plan.','commission','normal','open')
ON CONFLICT (ticket_number) DO NOTHING;

INSERT INTO public.reseller_settings (setting_key,setting_value,description) VALUES
('payout_policy','{"minimum_amount":5000,"manager_approval_limit":0,"currency":"INR","settlement_days":3}','Reseller payout controls; final approval remains with Admin'),
('kyc_requirements','{"required_documents":["tax_registration","bank_proof","address_proof","identity_proof"],"expiry_warning_days":30}','Required onboarding and renewal documents'),
('commission_rules','{"calculation_basis":"net_before_tax","release_after_fulfillment":true,"hold_on_dispute":true}','Default commission calculation and release rules')
ON CONFLICT (setting_key) DO NOTHING;

INSERT INTO public.activity_events (entity_type,entity_id,verb,summary,metadata) VALUES
('reseller','20000000-0000-0000-0000-000000000001','kyc_approved','KYC verification completed after document review','{"actor_role":"manager"}'),
('reseller','20000000-0000-0000-0000-000000000004','account_suspended','Account suspended pending address proof re-verification','{"actor_role":"manager"}'),
('payout','90000000-0000-0000-0000-000000000001','payout_processed','Bank payout processed and reference recorded','{"actor_role":"admin"}');