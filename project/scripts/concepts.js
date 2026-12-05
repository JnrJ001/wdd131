const lessons = [
    {
        id: "foundations",
        title: "Foundations",
        level: "beginner",
        duration: "Weeks 1-2",
        goal: "Read a chart and identify structure without help before touching any SMC concept.",
        topics: [
            "Candlestick fundamentals",
            "Market structure: higher highs, higher lows, lower highs, lower lows",
            "Trend identification across multiple timeframes",
            "BOS (Break of Structure) vs CHoCH (Change of Character)",
            "Platform walkthrough: MT5 and TradingView"
        ],
        homework: "Mark structure on 10 charts across 2 different pairs, with no indicators."
    },
    {
        id: "core-smc-concepts",
        title: "Core SMC Concepts",
        level: "beginner",
        duration: "Weeks 3-4",
        goal: "Identify and label the core SMC building blocks independently.",
        topics: [
            "Liquidity: buy-side and sell-side, equal highs and lows",
            "Order blocks and how to mark them correctly",
            "Breaker blocks",
            "Inducement",
            "Fair value gaps and imbalance"
        ],
        homework: "Submit 5 marked-up charts identifying order blocks, breakers, and liquidity pools."
    },
    {
        id: "entry-model",
        title: "The Entry Model",
        level: "beginner",
        duration: "Weeks 5-6",
        goal: "Execute the full entry sequence in the correct order without skipping steps.",
        topics: [
            "The sequence: BOS, order block, inducement, mitigation, confirmation candle",
            "Why the order of the sequence matters",
            "Trendline liquidity as confluence",
            "Case studies from real logged trades, wins and losses"
        ],
        homework: "Find and annotate 3 complete instances of the entry sequence on historical charts."
    },
    {
        id: "bias-and-context",
        title: "Bias and Context",
        level: "beginner",
        duration: "Week 7",
        goal: "Walk into a session with a written bias before placing a single trade.",
        topics: [
            "Higher-timeframe BOS direction as the first filter",
            "Mapping untapped liquidity",
            "Fibonacci discount and premium positioning",
            "The 3-point daily bias checklist"
        ],
        homework: "Write a daily bias for 5 consecutive trading days and check it against what happened."
    },
    {
        id: "session-timing-and-risk",
        title: "Session Timing and Risk",
        level: "beginner",
        duration: "Week 8",
        goal: "Understand that a good entry model with no risk control still blows accounts.",
        topics: [
            "Why London and New York sessions only",
            "Position sizing and R-multiples",
            "Edge as expectancy",
            "Journaling discipline"
        ],
        homework: "Set up a trade log and record entry reasoning for your first 10 trades."
    },
    {
        id: "live-application",
        title: "Live Application",
        level: "beginner",
        duration: "Ongoing",
        goal: "Move from studying the model to trusting it under live conditions.",
        topics: [
            "Weekly live or recorded chart breakdowns",
            "Direct review of your own marked-up charts",
            "Q&A on real trades from the week",
            "Path into the Advanced Track"
        ],
        homework: "Submit your own marked-up charts each week for review and correction."
    },
    {
        id: "advanced-order-flow",
        title: "Advanced Order Flow and Breaker Blocks",
        level: "advanced",
        duration: "Week 1",
        goal: "Grade order block quality, identify a valid OB Reversal, and mark a breaker block as it forms.",
        topics: [
            "Order block grading: body-to-wick ratio, displacement, imbalance",
            "The Order Block Reversal model",
            "True reversal blocks vs retracements that resume the trend",
            "Breaker block formation and retest entries"
        ],
        homework: "Grade 10 historical order blocks A, B, or C, and annotate 5 breaker block formations."
    },
    {
        id: "poe-and-multi-timeframe",
        title: "POE Model Comparison and Multi-Timeframe Bias",
        level: "advanced",
        duration: "Week 2",
        goal: "Choose the right entry model for market conditions and build bias from nested liquidity.",
        topics: [
            "Raw OB retest vs breaker retest vs OTE/Fib vs CHoCH/BOS confirmation",
            "HTF and LTF alignment: direction, zone, trigger",
            "Nested liquidity",
            "A weighted, multi-timeframe version of the bias checklist"
        ],
        homework: "Mark all four POE models on one chart and log which would have won, lost, or not triggered."
    },
    {
        id: "advanced-liquidity",
        title: "Advanced Liquidity and System Building",
        level: "advanced",
        duration: "Week 3",
        goal: "Tell which liquidity price reacts from and which it runs through, and build a backtested playbook.",
        topics: [
            "Internal vs external liquidity",
            "Liquidity voids",
            "Session-based liquidity, from the Asian range into London and New York",
            "Building a personal playbook and backtesting it"
        ],
        homework: "Map liquidity on 3 charts, then backtest 20 trades of your playbook and calculate expectancy."
    },
    {
        id: "execution-discipline",
        title: "Execution Discipline and Capstone",
        level: "advanced",
        duration: "Week 4",
        goal: "Execute a tested playbook under pressure and explain it to others.",
        topics: [
            "Decision fatigue and overtrading after a loss",
            "Position sizing under variance",
            "Process quality vs outcome",
            "Live case study, peer review, and final playbook submission"
        ],
        homework: "Run the playbook live or on a demo for a week with a discipline log of every deviation."
    }
];

const lessonsContainer = document.querySelector("#lessons");
const filterButtons = document.querySelectorAll("#filters button");

function displayLessons(list) {
    lessonsContainer.innerHTML = list.map((lesson) => `
        <section class="lesson-card">
            <h2>${lesson.title}</h2>
            <p class="meta">${lesson.level.toUpperCase()} | ${lesson.duration.toUpperCase()}</p>
            <p>${lesson.goal}</p>
            <ul>
                ${lesson.topics.map((topic) => `<li>${topic}</li>`).join("")}
            </ul>
            <p><strong>Homework:</strong> ${lesson.homework}</p>
        </section>`).join("");
}

function filterLessons(level) {
    if (level === "all") {
        displayLessons(lessons);
    } else {
        displayLessons(lessons.filter((lesson) => lesson.level === level));
    }
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        filterLessons(button.dataset.level);
    });
});

displayLessons(lessons);