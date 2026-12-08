-- BACKEND SQL FOR PROCEDURE
CREATE OR REPLACE PROCEDURE return_book(p_loan_id INT)
LANGUAGE plpgsql
AS $$
BEGIN
    UPDATE loan
    SET return_date = CURRENT_DATE
    WHERE loan_id = p_loan_id;
END;
$$;

-- FOR EXAMPLE, RUN -> EXEC return_book(52);