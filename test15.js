const name =
    typeof process !== "undefined" && process.argv[2]
        ? process.argv[2]
        : typeof prompt !== "undefined"
            ? prompt("กรุณากรอกชื่อ:")
            : null;

if (typeof name !== "string" || !name.trim()) {
    console.error("กรุณากรอกชื่อ เช่น node test15.js Alex");
} else {
    const message = `Hello ${name}\nGoodbye ${name}`;
    console.log(message);

    if (typeof document !== "undefined") {
        document.body.innerText = message;
    }
}
