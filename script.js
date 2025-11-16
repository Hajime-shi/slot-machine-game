const symbols = ["🍒", "🍋", "⭐", "🍉", "🔔", "7️⃣"];

// Practice round
document.getElementById("practice-spin").addEventListener("click", () => {
    document.getElementById("p1").textContent = symbols[rand()];
    document.getElementById("p2").textContent = symbols[rand()];
    document.getElementById("p3").textContent = symbols[rand()];

    // After one practice spin, show the main game
    setTimeout(() => {
        document.getElementById("practice-section").classList.add("hidden");
        document.getElementById("main-section").classList.remove("hidden");
    }, 1200);
});

function rand() {
    return Math.floor(Math.random() * symbols.length);
}

// Main game logic
let spins = 6;
let rewards = 0;

document.getElementById("spin-btn").addEventListener("click", () => {
    if (spins <= 0) return;

    // Generate near-miss: two same symbols + one different
    let a = symbols[rand()];
    let b = a;  
    let c;

    // choose a different symbol
    do {
        c = symbols[rand()];
    } while (c === a);

    // randomize the position of the "miss"
    let order = [[a, b, c], [a, c, b], [c, a, b]];
    let result = order[Math.floor(Math.random() * 3)];

    document.getElementById("s1").textContent = result[0];
    document.getElementById("s2").textContent = result[1];
    document.getElementById("s3").textContent = result[2];

    spins--;
    document.getElementById("spins").textContent = spins;

    // Reward system: near miss gives +1 point
    rewards++;
    document.getElementById("rewards").textContent = rewards;

    if (spins === 0) {
        setTimeout(() => {
            document.getElementById("main-section").classList.add("hidden");
            document.getElementById("end-section").classList.remove("hidden");
        }, 1000);
    }
});
