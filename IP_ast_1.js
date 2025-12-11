// PAGE SWITCHING FUNCTION
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.add('hidden');
    });

    document.getElementById(pageId).classList.remove('hidden');
}

// 20 REAL INDIAN CASES (student simplified)
const cases = [
    { name: "Kesavananda Bharati vs State of Kerala (1973)", status: "Judgment Delivered", court: "Supreme Court" },
    { name: "Maneka Gandhi vs Union of India (1978)", status: "Closed", court: "Supreme Court" },
    { name: "Shah Bano Case (1985)", status: "Closed", court: "Supreme Court" },
    { name: "Mandal Commission Case (1992)", status: "Closed", court: "Supreme Court" },
    { name: "Ayodhya Verdict (2019)", status: "Judgment Delivered", court: "Supreme Court" },
    { name: "Triple Talaq Case (2017)", status: "Judgment Delivered", court: "Supreme Court" },
    { name: "2G Spectrum Case", status: "Closed", court: "Supreme Court" },
    { name: "Coal Scam Case", status: "Ongoing", court: "Special CBI Court" },
    { name: "Nirbhaya Case (2012)", status: "Closed", court: "Supreme Court" },
    { name: "Jessica Lal Murder Case", status: "Closed", court: "Delhi HC" },
    { name: "Sabarimala Case (2018)", status: "Under Review", court: "Supreme Court" },
    { name: "Adarsh Housing Scam", status: "Ongoing", court: "Bombay HC" },
    { name: "Bhopal Gas Tragedy Case", status: "Compensation Ongoing", court: "Supreme Court" },
    { name: "Rafale Deal Case", status: "Closed", court: "Supreme Court" },
    { name: "NEET Exam Case", status: "Ongoing", court: "Supreme Court" },
    { name: "Farm Law Case", status: "Closed", court: "Supreme Court" },
    { name: "Demonetization Case", status: "Closed", court: "Supreme Court" },
    { name: "Delhi Pollution Case", status: "Ongoing", court: "Supreme Court" },
    { name: "Gujarat Riots Case (2002)", status: "Closed", court: "Special SIT Court" },
    { name: "Sushant Singh Rajput Case", status: "Ongoing", court: "CBI Court" }
];

// DISPLAY CASES ON PAGE
function loadCases() {
    const box = document.getElementById("caseContainer");
    box.innerHTML = "";

    cases.forEach(c => {
        box.innerHTML += `
            <div class="caseBox">
                <h3>${c.name}</h3>
                <p><b>Status:</b> ${c.status}</p>
                <p><b>Court:</b> ${c.court}</p>
            </div>
        `;
    });
}

loadCases();







