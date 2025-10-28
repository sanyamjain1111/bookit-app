-- Add comprehensive slots for all experiences
-- 5 days with 4 time slots each day for every experience

DO $$
DECLARE
  exp RECORD;
  slot_date DATE;
  slot_count INTEGER := 0;
BEGIN
  -- Loop through all experiences
  FOR exp IN SELECT id, title FROM public.experiences LOOP
    -- Create slots for the next 5 days
    FOR i IN 0..4 LOOP
      slot_date := CURRENT_DATE + i;
      
      -- 07:00 AM slot
      INSERT INTO public.slots (experience_id, date, time, available_quantity) 
      VALUES (exp.id, slot_date, '07:00:00', 4)
      ON CONFLICT (experience_id, date, time) DO NOTHING;
      
      -- 09:00 AM slot
      INSERT INTO public.slots (experience_id, date, time, available_quantity) 
      VALUES (exp.id, slot_date, '09:00:00', 3)
      ON CONFLICT (experience_id, date, time) DO NOTHING;
      
      -- 11:00 AM slot
      INSERT INTO public.slots (experience_id, date, time, available_quantity) 
      VALUES (exp.id, slot_date, '11:00:00', 5)
      ON CONFLICT (experience_id, date, time) DO NOTHING;
      
      -- 01:00 PM slot
      INSERT INTO public.slots (experience_id, date, time, available_quantity) 
      VALUES (exp.id, slot_date, '13:00:00', 2)
      ON CONFLICT (experience_id, date, time) DO NOTHING;
      
      slot_count := slot_count + 4;
    END LOOP;
    
    RAISE NOTICE 'Added slots for experience: %', exp.title;
  END LOOP;
  
  RAISE NOTICE 'Total slots created: %', slot_count;
END $$;
