 
function showGrade(scoreText) {
    const score = Number(scoreText);

    if (!Number.isFinite(score) || score < 0 || score > 100) {
        console.log("กรุณากรอกคะแนนเป็นตัวเลขตั้งแต่ 0 ถึง 100");
        return;
    }

    let grade;
    if (score >= 90) {
        grade = 4;
    } else if (score >= 80) {
        grade = 3;
    } else if (score >= 70) {
        grade = 2;
    } else if (score >= 60) {
        grade = 1;
    } else {
        grade = 0;
    }

    console.log(`คะแนน ${score} ได้เกรด ${grade}`);
}

if (typeof process !== "undefined" && typeof require !== "undefined") {
    if (process.argv[2] !== undefined) {
        showGrade(process.argv[2]);
    } else {
        const readline = require("node:readline");
        const input = readline.createInterface({
            input: process.stdin,
            output: process.stdout,
        });

        input.question("กรอกคะแนนผู้เรียน (0-100): ", (score) => {
            showGrade(score);
            input.close();
        });
    }
} else if (typeof prompt !== "undefined") {
    showGrade(prompt("กรอกคะแนนผู้เรียน (0-100):"));
} else {
    console.error("ไม่พบช่องทางรับคะแนน กรุณารันด้วย Node.js ในเทอร์มินัล");
}

