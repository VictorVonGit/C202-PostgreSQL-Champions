SELECT u.first_name, u.last_name, COUNT(l.loan_id) AS total_loans
FROM library_user u
JOIN loan l ON u.user_id = l.user_id
GROUP BY u.user_id, u.first_name, u.last_name
HAVING COUNT(l.loan_id) >= 3
ORDER BY total_loans DESC;