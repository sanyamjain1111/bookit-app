-- Insert sample experiences
INSERT INTO public.experiences (title, description, location, price, image_url, about) VALUES
('Kayaking', 'Curated small-group experience. Certified guide. Safety first with gear included. Helmet and Life jackets along with an expert will accompany in kayaking.', 'Udupi', 999.00, 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80', 'Scenic routes, trained guides, and safety briefing. Minimum age 10.'),
('Kayaking', 'Curated small-group experience. Certified guide. Safety first with gear included.', 'Udupi, Karnataka', 999.00, 'https://images.unsplash.com/photo-1502933691298-84fc14542831?w=800&q=80', 'Scenic routes, trained guides, and safety briefing. Minimum age 10.'),
('Kayaking', 'Curated small-group experience. Certified guide. Safety first with gear included.', 'Udupi, Karnataka', 999.00, 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=800&q=80', 'Scenic routes, trained guides, and safety briefing. Minimum age 10.'),
('Nandi Hills Sunrise', 'Curated small-group experience. Certified guide. Safety first with gear included.', 'Bangalore', 899.00, 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80', 'Early morning trek to catch the sunrise. Includes breakfast.'),
('Coffee Trail', 'Curated small-group experience. Certified guide. Safety first with gear included.', 'Coorg', 1299.00, 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80', 'Explore coffee plantations and learn about coffee making process.'),
('Boat Cruise', 'Curated small-group experience. Certified guide. Safety first with gear included.', 'Sunderbans', 999.00, 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80', 'Relaxing boat cruise through scenic waterways.'),
('Bungee Jumping', 'Curated small-group experience. Certified guide. Safety first with gear included.', 'Manali', 999.00, 'https://images.unsplash.com/photo-1533167649158-6d508895b680?w=800&q=80', 'Thrilling bungee jump experience with professional instructors.'),
('Coffee Trail', 'Curated small-group experience. Certified guide. Safety first with gear included.', 'Coorg', 1299.00, 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80', 'Explore coffee plantations and learn about coffee making process.');

-- Insert sample slots for the first kayaking experience (next 5 days)
DO $$
DECLARE
  exp_id UUID;
  slot_date DATE;
BEGIN
  -- Get the first kayaking experience ID
  SELECT id INTO exp_id FROM public.experiences WHERE title = 'Kayaking' AND location = 'Udupi' LIMIT 1;
  
  -- Create slots for the next 5 days
  FOR i IN 0..4 LOOP
    slot_date := CURRENT_DATE + i;
    
    -- Morning slot
    INSERT INTO public.slots (experience_id, date, time, available_quantity) 
    VALUES (exp_id, slot_date, '07:00:00', 4);
    
    -- Mid-morning slot
    INSERT INTO public.slots (experience_id, date, time, available_quantity) 
    VALUES (exp_id, slot_date, '09:00:00', 2);
    
    -- Late morning slot
    INSERT INTO public.slots (experience_id, date, time, available_quantity) 
    VALUES (exp_id, slot_date, '11:00:00', 5);
    
    -- Afternoon slot (sold out)
    INSERT INTO public.slots (experience_id, date, time, available_quantity) 
    VALUES (exp_id, slot_date, '13:00:00', 0);
  END LOOP;
END $$;

-- Insert promo codes
INSERT INTO public.promo_codes (code, discount_type, discount_value, active) VALUES
('SAVE10', 'percentage', 10.00, true),
('FLAT100', 'fixed', 100.00, true);
