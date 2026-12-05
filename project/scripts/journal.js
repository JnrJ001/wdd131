const journalForm = document.querySelector("#journalForm");
const entriesContainer = document.querySelector("#entries");
const statsContainer = document.querySelector("#stats");

let trades = JSON.parse(localStorage.getItem("smcTrades")) || [];

function saveTrades() {
    localStorage.setItem("smcTrades", JSON.stringify(trades));
}

function getResultR(result, rr) {
    if (result === "win") {
        return rr;
    }
    if (result === "loss") {
        return -1;
    }
    return 0;
}

function displayStats() {
    if (trades.length === 0) {
        statsContainer.innerHTML = `<p>No trades logged yet.</p>`;
        return;
    }
    const wins = trades.filter((trade) => trade.result === "win").length;
    const totalR = trades.reduce((sum, trade) => sum + trade.rMultiple, 0);
    const winRate = Math.round((wins / trades.length) * 100);
    statsContainer.innerHTML = `
        <h2>Your Stats</h2>
        <p>Trades logged: ${trades.length}</p>
        <p>Win rate: ${winRate}%</p>
        <p>Net result: ${totalR.toFixed(1)}R (1R = the amount you risk per trade)</p>`;
}

function displayTrades() {
    entriesContainer.innerHTML = trades.map((trade) => `
        <article class="trade-card">
            <h3>${trade.pair.toUpperCase()} | ${trade.direction.toUpperCase()}</h3>
            <p class="meta">${trade.date} | ${trade.result.toUpperCase()} | RR 1:${trade.rr}</p>
            <p>${trade.reason}</p>
            <button type="button" data-id="${trade.id}">Delete</button>
        </article>`).join("");
    displayStats();
}

journalForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(journalForm);
    const trade = {
        id: Date.now(),
        pair: formData.get("pair"),
        date: formData.get("tradeDate"),
        direction: formData.get("direction"),
        result: formData.get("result"),
        rr: Number(formData.get("rr")),
        rMultiple: getResultR(formData.get("result"), Number(formData.get("rr"))),
        reason: formData.get("reason")
    };
    trades.push(trade);
    saveTrades();
    displayTrades();
    journalForm.reset();
});

entriesContainer.addEventListener("click", (event) => {
    if (event.target.matches("button[data-id]")) {
        const id = Number(event.target.dataset.id);
        trades = trades.filter((trade) => trade.id !== id);
        saveTrades();
        displayTrades();
    }
});

const reportInput = document.querySelector("#reportFile");
const reportPanel = document.querySelector("#reportPanel");
const importMessage = document.querySelector("#importMessage");

let reportSummary = JSON.parse(localStorage.getItem("smcReportSummary")) || null;

function extractReport(text) {
    const match = text.match(/window\.__report\s*=\s*(\{.*?\});\s*<\/script>/s);
    if (!match) {
        return null;
    }
    try {
        return JSON.parse(match[1]);
    } catch (error) {
        return null;
    }
}

function buildSummary(report) {
    const indicators = report.longShortIndicators;
    const totalTrades = indicators.trades.reduce((sum, count) => sum + count, 0);
    const totalWins = indicators.win_trades.reduce((sum, count) => sum + count, 0);
    const symbols = [...report.symbolsTotal.total].sort((a, b) => b[1] - a[1]);

    return {
        currency: report.account.currency,
        trades: totalTrades,
        wins: totalWins,
        winRate: totalTrades > 0 ? Math.round((totalWins / totalTrades) * 100) : 0,
        profitFactor: report.summaryIndicators.profit_factor,
        netProfit: report.profitTotal.profit + report.profitTotal.loss,
        longTrades: indicators.trades[0],
        shortTrades: indicators.trades[1],
        longWins: indicators.win_trades[0],
        shortWins: indicators.win_trades[1],
        maxWinStreak: report.risksIndicators.max_consecutive_trades[0],
        maxLossStreak: report.risksIndicators.max_consecutive_trades[1],
        symbols: symbols.map(([name, profit, count]) => ({ name, profit, count }))
    };
}

function displayReport() {
    if (!reportSummary) {
        reportPanel.innerHTML = "";
        return;
    }
    const s = reportSummary;
    const missing = s.trades - trades.length;
    const comparison = missing > 0
        ? `MT5 shows ${s.trades} trades but your journal has ${trades.length}. Log the other ${missing} to keep your journal complete.`
        : `Your journal is up to date with this report.`;

    reportPanel.innerHTML = `
        <h3>MT5 Report Summary</h3>
        <p>Trades: ${s.trades} | Win rate: ${s.winRate}% | Profit factor: ${s.profitFactor.toFixed(2)}</p>
        <p>Net profit: ${s.netProfit.toFixed(2)} ${s.currency}</p>
        <p>Long: ${s.longTrades} trades (${s.longWins} wins) | Short: ${s.shortTrades} trades (${s.shortWins} wins)</p>
        <p>Longest win streak: ${s.maxWinStreak} | Longest loss streak: ${s.maxLossStreak}</p>
        <ul>
            ${s.symbols.map((symbol) => `<li>${symbol.name}: ${symbol.profit.toFixed(2)} ${s.currency} from ${symbol.count} trades</li>`).join("")}
        </ul>
        <p class="notice">${comparison}</p>`;
}

reportInput.addEventListener("change", () => {
    const file = reportInput.files[0];
    if (!file) {
        return;
    }
    const reader = new FileReader();
    reader.addEventListener("load", () => {
        const report = extractReport(reader.result);
        if (!report) {
            importMessage.textContent = `Could not read ${file.name}. Please choose an MT5 report saved as HTML.`;
            return;
        }
        try {
            reportSummary = buildSummary(report);
        } catch (error) {
            importMessage.textContent = `${file.name} is missing some report data, so it could not be imported.`;
            return;
        }
        localStorage.setItem("smcReportSummary", JSON.stringify(reportSummary));
        importMessage.textContent = `Imported ${file.name}.`;
        displayReport();
    });
    reader.readAsText(file);
});

displayTrades();
displayReport();