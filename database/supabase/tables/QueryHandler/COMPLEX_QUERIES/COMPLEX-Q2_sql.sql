SELECT p.publisher_name, COUNT(b.book_id) AS total_books
FROM publisher p
LEFT JOIN book b ON p.publisher_id = b.publisher_id
GROUP BY p.publisher_name
ORDER BY total_books DESC;