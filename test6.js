const weightText =
    typeof process !== "undefined" && process.argv[2]
        ? process.argv[2]
        : typeof prompt !== "undefined"
            ? prompt("กรุณาใส่น้ำหนักตัวของคุณ (กิโลกรัม):")
            : null;
const weight = Number(weightText);

if (!Number.isFinite(weight) || weight <= 0) {
    console.log("กรุณากรอกน้ำหนักเป็นตัวเลขที่มากกว่า 0");
} else {
    const waterMl = weight * 35;
    const waterLiters = waterMl / 1000;
    const glassSizeMl = 250;
    const glasses = Math.ceil(waterMl / glassSizeMl);
    const message = `ควรดื่มน้ำประมาณ ${waterLiters.toFixed(2)} ลิตรต่อวัน หรือประมาณ ${glasses} แก้ว (แก้วละ ${glassSizeMl} มิลลิลิตร)`;

    console.log(message);
}