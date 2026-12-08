-- BACKEND SQL FOR TRANSACTION
-- Transaction & COMMIT
BEGIN;
INSERT INTO library_user (user_id, first_name, last_name, email)
VALUES (97, 'Elena', 'Rostova', 'elena.rostova@example.org');

INSERT INTO member (user_id, phone, standing)
VALUES (97, '1-555-892-3410', 'Good');
COMMIT;

-- Transaction & ROLLBACK
BEGIN;
UPDATE member
SET standing = 'Poor'
WHERE user_id = 1;
ROLLBACK;

-- Indexes (for perf)
CREATE INDEX idx_loan_user_id ON loan (user_id);
CREATE INDEX idx_loan_book_id ON loan (book_id);