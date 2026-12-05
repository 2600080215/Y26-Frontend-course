let robotName = "NETRA-01";            // 1. String
let battery = 85;                      // 2. Number
let isOnline = true;                   // 3. Boolean
let missionId;                         // 4. Undefined (no value given)
let currentTask = null;                // 5. Null (empty on purpose)
let serialNumber = 9007199254740993n;  // 6. BigInt (note the n)
let uniqueId = Symbol("robotId");      // 7. Symbol (always unique)

console.log("String   :", robotName, "->", typeof robotName);
console.log("Number   :", battery, "->", typeof battery);
console.log("Boolean  :", isOnline, "->", typeof isOnline);
console.log("Undefined:", missionId, "->", typeof missionId);
console.log("Null     :", currentTask, "->", typeof currentTask, "(JS quirk)");
console.log("BigInt   :", serialNumber, "->", typeof serialNumber);
console.log("Symbol   :", uniqueId.toString(), "->", typeof uniqueId);

// Symbols are always unique, even with the same description
console.log("Two Symbols equal?", Symbol("robotId") === Symbol("robotId")); // false

// ================= PART 2: IMMUTABILITY TESTING =================
console.log("\n===== PART 2: PRIMITIVES ARE IMMUTABLE =====");

// ---- TEST 1: String cannot be changed in place ----
console.log("\n--- Test 1: String is immutable ---");
let word = "NETRA";
word[0] = "X";                         // tries to change first letter (ignored)
console.log("After word[0] = 'X'  :", word);         // still NETRA
let lower = word.toLowerCase();        // methods return a NEW string
console.log("toLowerCase() result :", lower);
console.log("Original unchanged   :", word);

// ---- TEST 2: Reassigning is allowed with let ----
console.log("\n--- Test 2: let allows reassignment ---");
let speed = 2;
speed = 5;                             // a new value replaces the old one
console.log("speed:", speed);

// ---- TEST 3: const blocks reassignment ----
console.log("\n--- Test 3: const blocks reassignment ---");
const maxBattery = 100;
try {
    maxBattery = 50;
} catch (error) {
    console.log("Error caught:", error.message);
}

// ---- TEST 4: Copying a primitive gives an independent copy ----
console.log("\n--- Test 4: Copy is independent ---");
let a = 10;
let b = a;                             // b gets a COPY of the value
b = 99;
console.log("a =", a, "| b =", b);     // a is still 10

// ---- TEST 5: Primitives are compared by value ----
console.log("\n--- Test 5: Compared by value ---");
let x = "NETRA";
let y = "NETRA";
console.log("x === y :", x === y);     // true (same value)

