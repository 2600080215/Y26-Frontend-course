// ================= PART 1: NON-PRIMITIVE TYPES =================
console.log("===== PART 1: NON-PRIMITIVE TYPES =====");

// Object (key-value pairs)
let robot = {
    name: "NETRA-01",
    battery: 80,
    isOnline: true
};

// Array (ordered list, a special kind of object)
let zones = ["Zone A", "Zone B", "Zone C"];

// Function (a special kind of object)
function startRobot() {
    return "Robot started";
}

// Accessing values
console.log("robot.name :", robot.name);       // dot notation
console.log("robot['battery'] :", robot["battery"]); // bracket notation
console.log("zones[0]   :", zones[0]);         // index starts at 0
console.log("zones.length :", zones.length);

// ================= PART 2: MUTABILITY TESTING =================
console.log("\n===== PART 2: NON-PRIMITIVES ARE MUTABLE =====");

// ---- TEST 1: Object can be changed ----
console.log("\n--- Test 1: Object is mutable ---");
let robotA = { name: "NETRA-01", battery: 80 };
robotA.battery = 60;                   // change existing property
robotA.location = "Warehouse A";       // add new property
console.log("Changed object:", robotA);
delete robotA.location;                // remove property
console.log("After delete  :", robotA);

// ---- TEST 2: Array can be changed ----
console.log("\n--- Test 2: Array is mutable ---");
let route = ["Zone A", "Zone B"];
route.push("Zone C");                  // add to end
route[0] = "Dock";                     // change an item
route.pop();                           // remove from end
console.log("Changed array:", route);

// ---- TEST 3: Copy by REFERENCE ----
console.log("\n--- Test 3: Copy by reference ---");
let robotB = robotA;                   // copies the reference, not the data
robotB.battery = 10;
console.log("robotA.battery:", robotA.battery);    // 10 (also changed!)
console.log("Same object?  :", robotA === robotB); // true

// ---- TEST 4: Real copy with spread operator ----
console.log("\n--- Test 4: Real copy with spread ---");
let robotC = { ...robotA };            // creates a NEW object
robotC.battery = 100;
console.log("robotA.battery:", robotA.battery);    // still 10
console.log("robotC.battery:", robotC.battery);    // 100
console.log("Same object?  :", robotA === robotC); // false

// ---- TEST 5: Objects are compared by reference ----
console.log("\n--- Test 5: Compared by reference ---");
let p = { id: 1 };
let q = { id: 1 };
console.log("p === q :", p === q);     // false (different objects, same content)

// ---- TEST 6: const object is still mutable ----
console.log("\n--- Test 6: const object can change inside ---");
const fleet = { total: 5 };
fleet.total = 6;                       // allowed (constant content can change)
console.log("fleet.total:", fleet.total);
try {
    fleet = { total: 7 };              // not allowed (constant reassignment)
} catch (error) {
    console.log("Error caught:", error.message);
}

// ---- TEST 7: Object.freeze makes an object immutable ----
console.log("\n--- Test 7: Object.freeze ---");
const settings = Object.freeze({ mode: "auto", speed: 2 });
settings.mode = "manual";              // silently ignored
settings.newKey = "test";              // silently ignored
console.log("Frozen object:", settings);
console.log("Is frozen?    :", Object.isFrozen(settings));

// ---- TEST 8: freeze is shallow ----
//Object.freeze() performs a shallow freeze (only the top-level properties) by default.
console.log("\n--- Test 8: freeze is shallow ---");
const mission = Object.freeze({ id: 1, stops: ["A", "B"] });
mission.stops.push("C");               // nested array can still change
console.log("Nested array changed:", mission.stops);
//Deep freeze
// const mission = Object.freeze({
//    id: 1,
//    stops: Object.freeze(["A", "B"])
//});
