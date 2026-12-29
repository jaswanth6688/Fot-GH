const os = require("os");

console.log("=================================");
console.log(" GitHub Actions Matrix Test");
console.log("=================================");

console.log("Node.js Version:", process.version);
console.log("Operating System:", os.platform());
console.log("OS Type:", os.type());
console.log("Architecture:", os.arch());
console.log("Hostname:", os.hostname());

console.log("---------------------------------");

const result = 10 + 20;

console.log("Test Calculation: 10 + 20 =", result);

if (result === 30) {
    console.log("STATUS: SUCCESS");
} else {
    console.log("STATUS: FAILED");
    process.exit(1);
}

console.log("Matrix workflow executed successfully!");