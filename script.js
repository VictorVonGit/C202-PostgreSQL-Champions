document
.querySelectorAll(".git-btn")
.forEach(button => {

    button.addEventListener("mouseenter", () => {
        button._anim = button.animate(
            [
                { transform: "scale(1.1)" },
                { transform: "scale(1)" }
            ],
            {
                duration: 750,
                iterations: Infinity,
                direction: "alternate",
                easing: "ease-in-out"
            }
        );
    });

    button.addEventListener("mouseleave", () => {
        if (button._anim) {
            button._anim.cancel();
        }
    });

    button.addEventListener("click", () => {
        button.animate(
            [
                { transform: "scale(1)" },
                { transform: "scale(.92)" },
                { transform: "scale(1.1)" },
                { transform: "scale(1)" }
            ],
            {
                duration: 500,
                easing: "cubic-bezier(.2,.9,.3,1.3)"
            }
        );
    });
});

const cards = document.querySelectorAll('.query-card');
const output = document.getElementById('query-output');
const queryFiles = {
    "library-users": "../database/supabase/tables/library_user.csv",
    "members": "../database/supabase/tables/member.csv",
    "authors": "../database/supabase/tables/author.csv"
};

cards.forEach(button => {
    button.addEventListener('click', () => {

        cards.forEach(btn =>
            btn.classList.remove('active')
        );

        button.classList.add('active');
    });
});

cards.forEach(card => {
    card.addEventListener('click', () => {

        cards.forEach(c =>
            c.classList.remove('active')
        );

        card.classList.add('active');

        const queryType =
            card.dataset.query;

        showLoading();

        setTimeout(() => {

            loadQuery(queryType);

        }, 1500);

    });
});

function showLoading() {
    output.innerHTML = 
        `<div class="loading">
            <p>Loading Query Information</p>
        </div>`;
}

function graduallyLoadRows(rows)
{
    const body =
        document.getElementById('table-body');

    let index = 0;

    const timer =
        setInterval(() =>
    {
        if(index >= rows.length)
        {
            clearInterval(timer);
            return;
        }

        const row =
            document.createElement('tr');

        const cells =
            rows[index].split(',');

        row.innerHTML =
            cells.map(cell =>
                `<td>${cell}</td>`
            ).join('');

        body.appendChild(row);

        index++;

    }, 25);
}

async function loadQuery(type)
{
    const file = queryFiles[type];

    showLoading();

    try
    {
        const response = await fetch(file);

        if (!response.ok)
        {
            showError(
                `Could not find "${file}"`
            );
            return;
        }

        const csvText = await response.text();

        renderCSV(csvText);
    }
    catch(error)
    {
        showError(
            `Failed to load file.`
        );

        console.error(error);
    }
}

function showError(message)
{
    output.innerHTML = 
        `<h2>Query Failed</h2>
        <p>${message}</p>`;
}

function renderCSV(csvText)
{
    const lines = csvText
        .trim()
        .split('\n');

    const headers =
        lines[0].split(',');

    output.innerHTML =
    `
    <table class="query-table">
        <thead>
            <tr>
                ${headers.map(h =>
                    `<th>${h}</th>`
                ).join('')}
            </tr>
        </thead>

        <tbody id="table-body">
        </tbody>
    </table>
    `;

    const rows =
        lines.slice(1);

    graduallyLoadRows(rows);
}