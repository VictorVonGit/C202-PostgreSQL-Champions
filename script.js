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

const music = document.getElementById("bg-music");
music.volume = 0.2;

function startMusic() {
    music.play().catch(() => {});
    document.removeEventListener("mousemove", startMusic);
    document.removeEventListener("scroll", startMusic);
    document.removeEventListener("click", startMusic);
}

document.addEventListener("mousemove", startMusic);
document.addEventListener("scroll", startMusic);
document.addEventListener("click", startMusic);

const cards = document.querySelectorAll('.query-card');
const output = document.getElementById('query-output');

const TABLES_PATH = "../database/supabase/tables/";
const QUERY_PATH = `${TABLES_PATH}QueryHandler/`;
const ADV_PATH = `${QUERY_PATH}ADVANCED-QUERIES/`;
const COMP_PATH = `${QUERY_PATH}COMPLEX_QUERIES/`;

const querySequences = {
    crud: [
        `${ADV_PATH}CRUD/CRUD_sql.sql`,
        `${ADV_PATH}CRUD/CRUD_output.csv`
    ],
    procedure: [
        `${ADV_PATH}PROCEDURE/SPROCEDURE_sql.sql`,
        `${ADV_PATH}PROCEDURE/SPROCEDURETest_sql.sql`,
        `${ADV_PATH}PROCEDURE/SPROCEDURETest_output.csv`
    ],
    transaction: [
        `${ADV_PATH}TRANSACTION/TRANSACTION_sql.sql`,
        `${ADV_PATH}TRANSACTION/DISPLAY-TRANSACTION-U1_sql.sql`,
        `${ADV_PATH}TRANSACTION/DISPLAY-TRANSACTION-U1_output.csv`,
        `${ADV_PATH}TRANSACTION/DISPLAY-TRANSACTION-U97_sql.sql`,
        `${ADV_PATH}TRANSACTION/DISPLAY-TRANSACTION-U97_output.csv`
    ],
    trigger: [
        `${ADV_PATH}TRIGGER/TRIGGER_sql.sql`,
        `${ADV_PATH}TRIGGER/TRIGGERTest_sql.sql`,
        `${ADV_PATH}TRIGGER/TRIGGERTest_output.csv`
    ],
    complex1: [`${COMP_PATH}COMPLEX-Q1_sql.sql`, `${COMP_PATH}COMPLEX-Q1_output.csv`],
    complex2: [`${COMP_PATH}COMPLEX-Q2_sql.sql`, `${COMP_PATH}COMPLEX-Q2_output.csv`],
    complex3: [`${COMP_PATH}COMPLEX-Q3_sql.sql`, `${COMP_PATH}COMPLEX-Q3_output.csv`],
    complex4: [`${COMP_PATH}COMPLEX-Q4_sql.sql`, `${COMP_PATH}COMPLEX-Q4_output.csv`],
    complex5: [`${COMP_PATH}COMPLEX-Q5_sql.sql`, `${COMP_PATH}COMPLEX-Q5_output.csv`]
};

const tableFiles = {
    "library users": "library_user.csv",
    "members": "member.csv",
    "authors": "author.csv",
    "book authors": "book_author.csv",
    "books": "book.csv",
    "loans": "loan.csv",
    "publishers": "publisher.csv",
    "reservations": "reservation.csv"
};

cards.forEach(function (card) {
    card.addEventListener("click", function () {
        cards.forEach(function (c) {
            c.classList.remove("active");
        });
        card.classList.add("active");

        const queryType = card.dataset.query;

        if (queryType === "empty") {
            output.innerHTML = "Select a query to view results.";
            return;
        }

        output.innerHTML = `<div class="loading"><p>Loading Query Information</p></div>`;
        loadQuery(queryType);
    });
});

// handles comma splitting from CSVs
function parseCSVLine(line) {
    const cells = [];
    let current = "";
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
        const char = line[i];

        if (inQuotes && char === '"' && line[i + 1] === '"') {
            current += '"';
            i++;
        } else if (char === '"') {
            inQuotes = !inQuotes;
        } else if (char === "," && !inQuotes) {
            cells.push(current.trim());
            current = "";
        } else {
            current += char;
        }
    }

    cells.push(current.trim());
    return cells;
}

// Cool loading effect per/row
function graduallyLoadRows(tbody, rows) {
    let index = 0;

    const timer = setInterval(function () {
        if (index >= rows.length) {
            clearInterval(timer);
            return;
        }

        const tr = document.createElement("tr");
        const cells = parseCSVLine(rows[index]);

        for (const text of cells) {
            const td = document.createElement("td");
            td.textContent = text;
            tr.appendChild(td);
        }

        tbody.appendChild(tr);
        index++;
    }, 25);
}

// makes the 'codebox' for sql
function createSQLBlock(filePath, sqlText) {
    const block = document.createElement("div");
    block.className = "output-block";
    block.innerHTML = `
        <div class="sql-code-container">
            <div class="sql-code-header"><span></span></div>
            <pre class="sql-code-pre"><code></code></pre>
        </div>`;

    block.querySelector("span").textContent = filePath.split("/").pop();
    block.querySelector("code").textContent = sqlText.trim();
    return block;
}

// makes the table from csv
function createCSVBlock(filePath, csvText) {
    const block = document.createElement("div");
    block.className = "output-block";
    block.innerHTML = `<div class="csv-table-label"></div>`;
    block.querySelector(".csv-table-label").textContent = filePath.split("/").pop();

    const lines = csvText.trim().split(/\r?\n/).filter(function (line) {
        return line.trim() !== "";
    });

    if (lines.length === 0) {
        block.innerHTML += "<p>No rows returned.</p>";
        return block;
    }

    block.innerHTML += `
        <div class="table-wrapper">
            <table class="query-table">
                <thead><tr></tr></thead>
                <tbody></tbody>
            </table>
        </div>`;

    const headerRow = block.querySelector("thead tr");
    for (const headerText of parseCSVLine(lines[0])) {
        const th = document.createElement("th");
        th.textContent = headerText;
        headerRow.appendChild(th);
    }

    const tbody = block.querySelector("tbody");
    graduallyLoadRows(tbody, lines.slice(1));
    return block;
}

// Finds all files to show for selected query 
async function loadQuery(type) {
    let files = querySequences[type];
    if (!files && tableFiles[type]) {
        files = [`${TABLES_PATH}${tableFiles[type]}`];
    }

    if (!files) {
        output.innerHTML = `<h2>Query Failed</h2><p>No query configuration found for "${type}".</p>`;
        return;
    }

    try {
        const loaded = [];
        for (const file of files) {
            const response = await fetch(file);
            if (!response.ok) {
                throw new Error(`Could not find "${file}"`);
            }
            const text = await response.text();
            loaded.push({ file: file, text: text });
        }

        output.innerHTML = "";
        for (const item of loaded) {
            if (item.file.endsWith(".sql")) {
                output.appendChild(createSQLBlock(item.file, item.text));
            } else {
                output.appendChild(createCSVBlock(item.file, item.text));
            }
        }
    } catch (error) {
        output.innerHTML = `<h2>Query Failed</h2><p>${error.message || "Failed to load files."}</p>`;
        console.error(error);
    }
}