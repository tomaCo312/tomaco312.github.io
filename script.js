const chars = ["ち", "ん", "す", "こ", "う"];
const answer = "ちんすこう";

const button = document.getElementById("spinButton");
const history = document.getElementById("history");

const totalSpinsEl = document.getElementById("totalSpins");
const jackpotCountEl = document.getElementById("jackpotCount");
const firstJackpotEl = document.getElementById("firstJackpot");
const lastJackpotEl = document.getElementById("lastJackpot");
const message = document.getElementById("message");
const shareButton = document.getElementById("shareButton");

let totalSpins =
    Number(localStorage.getItem("totalSpins")) || 0;

let jackpotCount =
    Number(localStorage.getItem("jackpotCount")) || 0;

let firstJackpot =
    localStorage.getItem("firstJackpot") || "";

let lastJackpot =
    localStorage.getItem("lastJackpot") || "";

let historyData =
    JSON.parse(localStorage.getItem("historyData")) || [];

let latestWord = "";

function updateStats() {

    totalSpinsEl.textContent = totalSpins;
    jackpotCountEl.textContent = jackpotCount;

    firstJackpotEl.textContent =
        firstJackpot || "---";

    lastJackpotEl.textContent =
        lastJackpot || "---";
}

function renderHistory() {

    history.innerHTML = "";

    historyData.forEach(item => {

        let coloredWord = "";

        for(let i=0;i<item.word.length;i++){

            if(item.word[i] === answer[i]){

                coloredWord +=
                `<span style="color:red">${item.word[i]}</span>`;

            }else{

                coloredWord += item.word[i];
            }
        }

        const record =
            document.createElement("div");

        record.className = "history-item";

        let displayText = `${item.spin}回目`;

        if (item.word === answer) {
            displayText = `★ ${item.spin}回目`;
            record.classList.add("jackpot");
        }

        record.innerHTML = `${displayText} ${coloredWord} (${item.hitCount}/5)`;

        history.appendChild(record);

    });

}

updateStats();
renderHistory();

button.addEventListener("click", () => {

    const cells =
        document.querySelectorAll(".cell");

    let result = [];

    cells.forEach((cell, index) => {

        const random =
            chars[Math.floor(Math.random() * chars.length)];

        cell.textContent = random;

        result.push(random);

        cell.classList.remove("correct");

        if (random === answer[index]) {
            cell.classList.add("correct");
        }

    });

    totalSpins++;

    const word = result.join("");
    latestWord = word;

    let hitCount = 0;
    let coloredWord = "";

    for (let i = 0; i < result.length; i++) {

        if (result[i] === answer[i]) {

            hitCount++;

            coloredWord +=
                `<span style="color:red;font-weight:bold;">${result[i]}</span>`;

        } else {

            coloredWord += result[i];

        }
    }

    let displayText = `${totalSpins}回目　${coloredWord} (${hitCount}/5)`;

    if (word === answer) {
        const jackpotArea  = document.getElementById("jackpotArea");
        jackpotArea .style.backgroundImage = 'url("okinawa.webp")';

        displayText =
            `★ ${totalSpins}回目　${coloredWord} (${hitCount}/5)`;

        jackpotCount++;

        if (!firstJackpot) {
            firstJackpot = `${totalSpins}回目`;
        }

        lastJackpot = `${totalSpins}回目`;

        message.innerHTML = `🎉 ちんすこう達成！ (${totalSpins}回目) 🎉`;
        message.classList.add("show");
        setTimeout(() => {
            message.classList.remove("show");
            message.innerHTML = "";
        }, 5000);
    }

    historyData.unshift({
        word: word,
        hitCount: hitCount,
        spin: totalSpins,
        jackpot: word === answer
    });

    if (historyData.length > 10) {
        historyData.pop();
    }

    localStorage.setItem(
        "totalSpins",
        totalSpins
    );

    localStorage.setItem(
        "jackpotCount",
        jackpotCount
    );

    localStorage.setItem(
        "firstJackpot",
        firstJackpot
    );

    localStorage.setItem(
        "lastJackpot",
        lastJackpot
    );

    localStorage.setItem(
        "historyData",
        JSON.stringify(historyData)
    );

    updateStats();
    renderHistory();

});

shareButton.addEventListener("click", async () => {

    if (!latestWord) {
        alert("先に回してください！");
        return;
    }

    const slotText =
        latestWord.split("").join("｜");

    const title =
        latestWord === answer
            ? "🎉 ちんすこう達成！"
            : `🍪 ${totalSpins}回目`;

    const shareText =
`${title}

${slotText}

ちんすこうスロット
${location.href}

#ちんすこうスロット`;

    if (navigator.share) {

        try {

            await navigator.share({
                title: "ちんすこうスロット",
                text: shareText
            });

        } catch (e) {
            // キャンセル
        }

    } else {

        await navigator.clipboard.writeText(
            shareText
        );

        alert("共有文をコピーしました！");
    }

});
