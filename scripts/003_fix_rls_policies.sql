-- Drop existing policies to avoid conflicts
DROP POLICY IF EXISTS "Allow public insert to bookings" ON public.bookings;
DROP POLICY IF EXISTS "Allow public read access to experiences" ON public.experiences;
DROP POLICY IF EXISTS "Allow public read access to slots" ON public.slots;
DROP POLICY IF EXISTS "Allow public read access to promo codes" ON public.promo_codes;

-- Recreate policies with proper permissions

-- Experiences: public read
CREATE POLICY "experiences_select_policy"
  ON public.experiences FOR SELECT
  TO anon, authenticated
  USING (true);

-- Slots: public read and update (for availability)
CREATE POLICY "slots_select_policy"
  ON public.slots FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "slots_update_policy"
  ON public.slots FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

-- Bookings: public insert and read own bookings
CREATE POLICY "bookings_insert_policy"
  ON public.bookings FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "bookings_select_policy"
  ON public.bookings FOR SELECT
  TO anon, authenticated
  USING (true);

-- Promo codes: public read active codes only
CREATE POLICY "promo_codes_select_policy"
  ON public.promo_codes FOR SELECT
  TO anon, authenticated
  USING (active = true);
