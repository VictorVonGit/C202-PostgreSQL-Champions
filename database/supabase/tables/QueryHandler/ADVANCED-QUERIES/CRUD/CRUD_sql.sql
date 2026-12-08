-- CRUD OPERATIONS
-- CREATE
INSERT INTO reservation (reservation_id, user_id, book_id, reservation_date, reservation_expiration_date)
VALUES (31, 1, 31, TO_DATE('2026-12-08', 'YYYY-MM-DD'), TO_DATE('2026-12-22', 'YYYY-MM-DD'));

-- READ
SELECT *
FROM reservation
WHERE reservation_id = 31;

-- UPDATE
UPDATE loan
SET return_date = TO_DATE('2026-12-08', 'YYYY-MM-DD')
WHERE loan_id = 51;