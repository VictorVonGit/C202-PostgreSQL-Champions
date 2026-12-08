SELECT b.title, COUNT(l.loan_id) AS times_borrowed
FROM book b
JOIN loan l ON b.book_id = l.book_id
GROUP BY b.book_id, b.title
HAVING COUNT(l.loan_id) > (
    SELECT AVG(loan_count)
    FROM (
        SELECT COUNT(loan_id) AS loan_count
        FROM loan
        GROUP BY book_id
    ) book_loans
)
ORDER BY times_borrowed DESC;