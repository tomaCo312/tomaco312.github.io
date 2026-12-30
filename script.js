const chars = ["ち", "ん", "す", "こ", "う"];
const answer = "ちんすこう";
const unlockChars = [
    "～",
    "あ","い","え","お",
    "か","き","く","け",
    "さ","し","せ","そ",
    "た","て","と",
    "な","に","ぬ","ね",
    "は","ひ","ふ","へ","ほ",
    "ま","み","む","め","も",
    "や","ゆ","よ",
    "ら","り","る","れ","ろ",
    "わ","を",
    "っ","ゃ","ゅ","ょ",
    "が","ぎ","ぐ","げ","ご",
    "ざ","じ","ず","ぜ","ぞ",
    "だ","ぢ","づ","で","ど",
    "ば","び","ぶ","べ","ぼ",
    "ぱ","ぴ","ぷ","ぺ","ぽ"
];
const ranks = [
    { threshold: 0,         name: "見学者" },
    { threshold: 100,       name: "体験参加者" },
    { threshold: 300,       name: "アルバイト" },
    { threshold: 1000,      name: "研究補助員" },
    { threshold: 3000,      name: "一般研究員" },
    { threshold: 10000,     name: "主任研究員" },
    { threshold: 30000,     name: "上級研究員" },
    { threshold: 100000,    name: "首席研究員" },
    { threshold: 300000,    name: "研究監" },
    { threshold: 1000000,   name: "研究部長" },
    { threshold: 3000000,   name: "研究理事" },
    { threshold: 10000000,  name: "博士" },
    { threshold: 30000000,  name: "名誉博士" },
    { threshold: 100000000, name: "伝説" },
    { threshold: 300000000, name: "ち" },
    { threshold: 1000000000, name: "ちん" },
    { threshold: 3000000000, name: "ちんす" },
    { threshold: 10000000000, name: "ちんすこ" },
    { threshold: 30000000000, name: "ちんすこう" }
];

const button = document.getElementById("spinButton");
const history = document.getElementById("history");

const rankNameEl = document.getElementById("rankName");
const rankProgressEl = document.getElementById("rankProgress");
const totalSpinsEl = document.getElementById("totalSpins");
const jackpotCountEl = document.getElementById("jackpotCount");
const firstJackpotEl = document.getElementById("firstJackpot");
const lastJackpotEl = document.getElementById("lastJackpot");
const message = document.getElementById("message");
const shareButton = document.getElementById("shareButton");
const researchChar = document.getElementById("researchChar");

let totalSpins = Number(localStorage.getItem("totalSpins")) || 0;
let jackpotCount = Number(localStorage.getItem("jackpotCount")) || 0;
let firstJackpot = localStorage.getItem("firstJackpot") || "";
let lastJackpot = localStorage.getItem("lastJackpot") || "";
let historyData = JSON.parse(localStorage.getItem("historyData")) || [];

let latestWord = "";
let researchWord = "";

function updateStats() {

    totalSpinsEl.textContent = totalSpins;
    jackpotCountEl.textContent = jackpotCount;

    firstJackpotEl.textContent =
        firstJackpot || "---";

    lastJackpotEl.textContent =
        lastJackpot || "---";

    let currentRank = ranks[0];
    let nextRank = ranks[1];

    for (let i = 0; i < ranks.length; i++) {

        if (totalSpins >= ranks[i].threshold) {
            currentRank = ranks[i];
            nextRank =
                ranks[i + 1] || null;
        }
    }

    let progress = 100;

    if (nextRank) {

        progress = Math.floor(
            (
                (totalSpins -
                    currentRank.threshold)
                /
                (nextRank.threshold -
                    currentRank.threshold)
            ) * 100
        );
    }

    rankNameEl.textContent = currentRank.name;
    rankProgressEl.textContent = progress;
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

function updateResearchOptions() {

    const current =
        researchChar.value;

    researchChar.innerHTML = "";

    researchChar.add(
        new Option("なし", "")
    );

    // 初期文字
    chars.forEach(c => {
        researchChar.add(
            new Option(c, c)
        );
    });

    const unlockCount =
        Math.floor(totalSpins / 1000);

    for(let i = 0;
        i < unlockCount &&
        i < unlockChars.length;
        i++) {

        researchChar.add(
            new Option(
                unlockChars[i],
                unlockChars[i]
            )
        );
    }

    researchChar.value = current;
}

updateStats();
renderHistory();
updateResearchOptions();

button.addEventListener("click", () => {

    const cells = document.querySelectorAll(".cell");

    let result = [];
    let currentChars = [...chars];

    researchWord = "なし";
    if (researchChar.value) {
        researchWord = researchChar.value; 
        currentChars.push(researchChar.value);
    }

    cells.forEach((cell, index) => {

        const random =
            currentChars[
                Math.floor(Math.random() * currentChars.length)
            ];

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

        button.textContent = "🔬 研究成果記録中...";
        setTimeout(() => {
            button.textContent = "回す！";
        }, 5000);
    } else {
            message.classList.remove("show");
            message.innerHTML = "";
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
    updateResearchOptions();

});

shareButton.addEventListener("click", () => {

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

研究員ランク：${rankNameEl.textContent}(${rankProgressEl.textContent}%)
研究補助文字：${researchWord}

#ちんすこうスロット
${location.href}`;

    window.open(
        "https://x.com/intent/tweet?text=" +
        encodeURIComponent(shareText),
        "_blank"
    );
});

const bgm = document.getElementById("bgm");
const bgmToggle = document.getElementById("bgmToggle");

let bgmEnabled = false;

bgmToggle.addEventListener("click", async () => {

    if (!bgmEnabled) {

        await bgm.play();

        bgmEnabled = true;
        bgmToggle.textContent = "🔊";

    } else {

        bgm.pause();

        bgmEnabled = false;
        bgmToggle.textContent = "🔇";
    }
});

/* ===== 固定広告を閉じる ===== */

const rakutenAdClose =
    document.getElementById("rakutenAdClose");

rakutenAdClose.addEventListener("click", () => {

    document.getElementById("rakutenFixedAd").style.display = "none";

});

const rakutenProducts = [
    {
        url: "https://hb.afl.rakuten.co.jp/ichiba/5bb2e160.d3dfc8bf.5bb2e161.43e5df84/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fokinawachurakikaku%2Fock03544%2F&link_type=pict&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0Iiwic2l6ZSI6IjY0eDY0IiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjAsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D",
        image: "https://hbb.afl.rakuten.co.jp/hgb/5bb2e160.d3dfc8bf.5bb2e161.43e5df84/?me_id=1227174&item_id=10003054&pc=https%3A%2F%2Fimage.rakuten.co.jp%2Fokinawachurakikaku%2Fcabinet%2Fsweets%2Fock03544_02.jpg%3F_ex%3D64x64&s=64x64&t=pict"
    },
    {
        url: "https://hb.afl.rakuten.co.jp/ichiba/5bb36738.b5721c58.5bb36739.caf0cec4/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fokinawa-chulaharberlu%2Fko-yst6-%2F&link_type=pict&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0Iiwic2l6ZSI6IjY0eDY0IiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjAsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D",
        image: "https://hbb.afl.rakuten.co.jp/hgb/5bb36738.b5721c58.5bb36739.caf0cec4/?me_id=1321478&item_id=10002309&pc=https%3A%2F%2Fimage.rakuten.co.jp%2Fokinawa-chulaharberlu%2Fcabinet%2F04865955%2F04867194%2Fyu-tins-6n.jpg%3F_ex%3D64x64&s=64x64&t=pict"
    },
    {
        url: "https://hb.afl.rakuten.co.jp/ichiba/5bb38cb0.57b31f6e.5bb38cb1.f47d2afc/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fshopk-net%2Fsnc00010175%2F&link_type=pict&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0Iiwic2l6ZSI6IjY0eDY0IiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjAsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D",
        image: "https://hbb.afl.rakuten.co.jp/hgb/5bb38cb0.57b31f6e.5bb38cb1.f47d2afc/?me_id=1431896&item_id=10000327&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fshopk-net%2Fcabinet%2Fsnc00010175%2Fsnc00010175%2Fsnc00010175_00.jpg%3F_ex%3D64x64&s=64x64&t=pict"
    },
    {
        url: "https://hb.afl.rakuten.co.jp/ichiba/5bb39098.9b198de5.5bb39099.c7d15e2d/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fauc-sansei-shop%2Fchin_c-030%2F&link_type=pict&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0Iiwic2l6ZSI6IjY0eDY0IiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjAsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D",
        image: "https://hbb.afl.rakuten.co.jp/hgb/5bb39098.9b198de5.5bb39099.c7d15e2d/?me_id=1241541&item_id=10000025&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fauc-sansei-shop%2Fcabinet%2Ftin_01%2F5rinyual.jpg%3F_ex%3D64x64&s=64x64&t=pict"
    },
    {
        url: "https://hb.afl.rakuten.co.jp/ichiba/5bb36738.b5721c58.5bb36739.caf0cec4/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fokinawa-chulaharberlu%2Fsd-tpd-ot%2F&link_type=pict&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0Iiwic2l6ZSI6IjY0eDY0IiwibmFtIjoxLCJuYW1wIjoicmlnaHQiLCJjb20iOjEsImNvbXAiOiJkb3duIiwicHJpY2UiOjAsImJvciI6MSwiY29sIjoxLCJiYnRuIjoxLCJwcm9kIjowLCJhbXAiOmZhbHNlfQ%3D%3D",
        image: "https://hbb.afl.rakuten.co.jp/hgb/5bb36738.b5721c58.5bb36739.caf0cec4/?me_id=1321478&item_id=10002379&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fokinawa-chulaharberlu%2Fcabinet%2F04865955%2F04867194%2F13634433_1007.jpg%3F_ex%3D64x64&s=64x64&t=pict"
    }
];

const selectedProduct =
    rakutenProducts[
        Math.floor(Math.random() * rakutenProducts.length)
    ];

document.getElementById("rakutenAdLink").href = selectedProduct.url;

document.getElementById("rakutenAdImage").src = selectedProduct.image;
