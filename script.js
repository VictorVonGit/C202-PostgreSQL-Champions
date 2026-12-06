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

function graduallyLoadRows(rows) {

    const body =
        document.getElementById("table-body");

    let index = 0;

    const timer = setInterval(() => {

        if (index >= rows.length) {
            clearInterval(timer);
            return;
        }

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${rows[index][0]}</td>
            <td>${rows[index][1]}</td>
        `;

        body.appendChild(row);

        index++;

    }, 50);
}

function loadQuery(type) {

    if (type === "library_users") {

        graduallyLoadRows(rows);
    }

    else if (type === "members") {

        graduallyLoadRows(rows);
    }
}
