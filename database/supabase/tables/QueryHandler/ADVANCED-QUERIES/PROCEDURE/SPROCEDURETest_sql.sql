-- Check the loan before
SELECT loan_id, user_id, book_id, loan_expiration_date, return_date
FROM loan
WHERE loan_id = 61;

-- Run the STORED PROCEDURE
CALL return_book(61);

-- Check the loan after
SELECT loan_id, user_id, book_id, loan_expiration_date, return_date
FROM loan
WHERE loan_id = 61;