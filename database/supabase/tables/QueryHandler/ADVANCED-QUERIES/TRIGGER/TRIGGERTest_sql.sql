-- Check member 4's standing pre-trigger (currently 'Good')
SELECT * FROM member WHERE user_id = 4;

-- Return loan 62 past its due date (2026-12-10) — firing the trigger automatically
UPDATE loan
SET return_date = '2026-12-15'
WHERE loan_id = 62;

-- Check member 4's standing post-trigger (auto change to 'Poor')
SELECT * FROM member WHERE user_id = 4;