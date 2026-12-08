SELECT book_id, title, publication_year
FROM book
WHERE book_id NOT IN (
    SELECT book_id
    FROM reservation
)
ORDER BY book_id;