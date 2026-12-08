-- BACKEND SQL FOR TRIGGER
CREATE OR REPLACE FUNCTION check_late_return()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    IF NEW.return_date > NEW.loan_expiration_date THEN
        UPDATE member
        SET standing = 'Poor'
        WHERE user_id = NEW.user_id;
    END IF;
    RETURN NEW;
END;
$$;

CREATE TRIGGER trg_late_return
AFTER UPDATE OF return_date ON loan
FOR EACH ROW
EXECUTE FUNCTION check_late_return();