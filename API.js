//set up express - no need to change this block of code
const express = require('express');
var app = express(); // create a new express server object called 'app'

app.use(express.urlencoded({extended: false}));
app.use(express.json()); 

app.use(function(req, res, next) {
res.header("Access-Control-Allow-Origin", "*");
res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS, PUT, DELETE");
next();
});

var leaderboard = [];

var port = 8080;

app.post("/submit", (req, res) => {
    var name = req.body.name;
    var score = Number(req.body.score);

    leaderboard.push({ name, score });
    leaderboard.sort((a, b) => b.score - a.score);
    if (leaderboard.length > 3) {
    leaderboard = leaderboard.slice(0, 3);
    }

    const isTopScore = leaderboard.find(
        entry => entry.name === name && entry.score === score
    );

    const message = isTopScore
    ? "Score added to leaderboard."
    : "Score not high enough to enter the leaderboard.";

    res.json({
        message: message,
        Leaders: formatLeaderboard()
    });
});

function formatLeaderboard() {
    if (leaderboard.length === 0) return "No leaders yet.";
    return leaderboard
        .map((entry, index) =>
            `${index + 1}. ${entry.name} - ${entry.score}`
        )
        .join("\n");
}

app.listen(port, () => {
console.log(`Listening on port ${port}`);
});
