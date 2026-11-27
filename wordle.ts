// Wordle in Hebrew: guess the 5-letter word in 6 tries.
// Board cells have ids "row-column" (e.g. "1-1" is the first letter of the first row),
// and every on-screen key has its letter as its id.

const WORD_LENGTH = 5;
const MAX_ROWS = 6;

const WORDS: string[] = [
    "רשימה", "סיפור", "אגודל", "וורדל", "מניפה", "מריצה", "רכישה", "ענבים", "חביות", "מכונה",
    "נקישה", "דפדפן", "בקבוק", "עיתון", "שניצל", "ספורט", "גיטרה", "גאנדי", "מונית", "תופסן",
    "ציפית", "שטרות", "מכולת", "מנורה", "יהודי", "ברירה", "ערכים", "בחינה", "שרביט", "שולחן",
    "רובוט", "מכלול", "פרחים", "בורגר", "מוותר", "צדדים", "מילון", "מטריה", "פגיעה", "זינוק",
    "זרנוק", "סגנון", "ציפור", "נקיון", "אתמול", "אתרוג", "מספיק", "מפליק", "מצדיק", "מפליל",
    "תלמיד", "תרמיל", "תרשים", "חתולה", "אפרוח",
];

const COLORS = {
    correct: "#538d4e", // right letter, right place
    present: "#b59f3b", // right letter, wrong place
    absent: "#3a3a3c",  // letter not in the word
};

type LetterResult = "correct" | "present" | "absent";

const game = {
    secretWord: pickRandomWord(),
    row: 1,
    guess: "",
    isOver: false,
};

function pickRandomWord(): string {
    return WORDS[Math.floor(Math.random() * WORDS.length)];
}

function getCell(row: number, column: number): HTMLElement | null {
    return document.getElementById(`${row}-${column}`);
}

function showMessage(text: string): void {
    const message = document.getElementById("message");
    if (message) {
        message.textContent = text;
    }
}

function addLetter(letter: string): void {
    if (game.isOver) {
        return;
    }
    if (game.guess.length === WORD_LENGTH) {
        showMessage("השורה כבר מלאה");
        return;
    }

    game.guess += letter.trim();
    const cell = getCell(game.row, game.guess.length);
    if (cell) {
        cell.textContent = letter.trim();
    }
    showMessage("");
}

function deleteLetter(): void {
    if (game.isOver || game.guess.length === 0) {
        return;
    }

    const cell = getCell(game.row, game.guess.length);
    if (cell) {
        cell.textContent = "";
    }
    game.guess = game.guess.slice(0, -1);
}

function submitGuess(): void {
    if (game.isOver) {
        return;
    }
    if (game.guess.length < WORD_LENGTH) {
        showMessage("צריך חמש אותיות");
        return;
    }
    if (!WORDS.includes(game.guess)) {
        showMessage("המילה הזו לא קיימת במאגר");
        return;
    }

    paintRow(scoreGuess(game.guess, game.secretWord));

    if (game.guess === game.secretWord) {
        game.isOver = true;
        showMessage("כל הכבוד, אתה קוסם אמיתי! ניחשת נכון את המילה וניצחת!");
        return;
    }
    if (game.row === MAX_ROWS) {
        game.isOver = true;
        showMessage(`לא הצלחת לנחש הפעם :( המילה הייתה ${game.secretWord}. רענן את הדף כדי לשחק שוב`);
        return;
    }

    game.row++;
    game.guess = "";
}

// Scores a guess like the original Wordle: exact matches first, then
// "present" letters, each secret letter used at most once (handles repeated letters).
function scoreGuess(guess: string, secret: string): LetterResult[] {
    const results: LetterResult[] = new Array(WORD_LENGTH).fill("absent");
    const unmatched: string[] = [];

    for (let i = 0; i < WORD_LENGTH; i++) {
        if (guess[i] === secret[i]) {
            results[i] = "correct";
        } else {
            unmatched.push(secret[i]);
        }
    }

    for (let i = 0; i < WORD_LENGTH; i++) {
        if (results[i] === "correct") {
            continue;
        }
        const index = unmatched.indexOf(guess[i]);
        if (index !== -1) {
            results[i] = "present";
            unmatched.splice(index, 1);
        }
    }
    return results;
}

function paintRow(results: LetterResult[]): void {
    for (let i = 0; i < WORD_LENGTH; i++) {
        const cell = getCell(game.row, i + 1);
        if (cell) {
            cell.style.background = COLORS[results[i]];
        }
        paintKey(game.guess[i], results[i]);
    }
}

// A key keeps its best result: green beats yellow, yellow beats gray.
function paintKey(letter: string, result: LetterResult): void {
    const key = document.getElementById(letter);
    if (!key) {
        return;
    }
    const current = key.dataset.result;
    if (current === "correct" || (current === "present" && result === "absent")) {
        return;
    }
    key.dataset.result = result;
    key.style.background = COLORS[result];
}

// Physical keyboard support (works with a Hebrew keyboard layout).
document.addEventListener("keydown", (event: KeyboardEvent) => {
    if (event.key === "Enter") {
        submitGuess();
    } else if (event.key === "Backspace") {
        deleteLetter();
    } else if (/^[א-ת]$/.test(event.key)) {
        addLetter(event.key);
    }
});
