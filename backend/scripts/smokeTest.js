/**
 * Backend smoke test.
 *
 * Spawns the Express server as a child process against the existing local
 * MongoDB, exercises auth / attractions / events / recommendation / reviews /
 * saved-destinations, then shuts the server down. Safe to re-run any time.
 *
 * Usage: node scripts/smokeTest.js
 */

const { spawn, execSync } = require("child_process");
const path = require("path");

const PORT = process.env.PORT || 5000;
const BASE_URL = `http://localhost:${PORT}/api`;

let passed = 0;
let failed = 0;

const check = (label, condition, detail = "") => {
  if (condition) {
    passed += 1;
    console.log(`  PASS  ${label}`);
  } else {
    failed += 1;
    console.log(`  FAIL  ${label}${detail ? ` — ${detail}` : ""}`);
  }
};

const request = async (method, endpoint, { token, body } = {}) => {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  let json = null;
  try {
    json = await res.json();
  } catch {
    // no JSON body
  }

  return { status: res.status, json };
};

const waitForServer = async (retries = 20) => {
  for (let i = 0; i < retries; i += 1) {
    try {
      const res = await fetch(`http://localhost:${PORT}/`);
      if (res.ok) return true;
    } catch {
      // not up yet
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error("Server did not start in time");
};

const runTests = async () => {
  const suffix = Date.now();

  console.log("\n1. Auth");
  const reg = await request("POST", "/auth/register", {
    body: {
      name: "Smoke Test User",
      email: `smoke.test.${suffix}@example.com`,
      password: "password123",
    },
  });
  check("register returns 201", reg.status === 201, `got ${reg.status}`);
  check("register response includes role", reg.json?.user?.role === "user", JSON.stringify(reg.json?.user));
  check("register response includes token", !!reg.json?.token);

  const userToken = reg.json?.token;

  const badLogin = await request("POST", "/auth/login", {
    body: { email: `smoke.test.${suffix}@example.com`, password: "wrongpassword" },
  });
  check("login with wrong password returns 401", badLogin.status === 401);

  const goodLogin = await request("POST", "/auth/login", {
    body: { email: `smoke.test.${suffix}@example.com`, password: "password123" },
  });
  check("login with correct password returns 200", goodLogin.status === 200);

  const profile = await request("GET", "/auth/profile", { token: userToken });
  check("GET /auth/profile with token returns 200", profile.status === 200);

  const profileNoAuth = await request("GET", "/auth/profile");
  check("GET /auth/profile without token returns 401", profileNoAuth.status === 401);

  console.log("\n2. Attractions");
  const allAttractions = await request("GET", "/attractions");
  check("GET /attractions returns 200", allAttractions.status === 200);
  check("GET /attractions returns a non-empty list", (allAttractions.json?.count ?? 0) > 0);

  const attractionId = allAttractions.json?.attractions?.[0]?._id;

  const lagosAttractions = await request("GET", "/attractions?city=Lagos");
  check(
    "GET /attractions?city=Lagos filters results",
    lagosAttractions.json?.count > 0 && lagosAttractions.json.count <= allAttractions.json.count,
    `${lagosAttractions.json?.count} of ${allAttractions.json?.count}`,
  );

  const createAttractionNoAuth = await request("POST", "/attractions", {
    body: { name: "Should Not Be Created" },
  });
  check("POST /attractions without token returns 401", createAttractionNoAuth.status === 401);

  const createAttractionAsUser = await request("POST", "/attractions", {
    token: userToken,
    body: { name: "Should Not Be Created", city: "Lagos", state: "Lagos", category: "Nature", description: "x" },
  });
  check("POST /attractions as non-admin returns 403", createAttractionAsUser.status === 403);

  console.log("\n3. Events");
  const allEvents = await request("GET", "/events");
  check("GET /events returns 200", allEvents.status === 200);

  const lagosEvents = await request("GET", "/events?city=Lagos");
  check("GET /events?city=Lagos returns 200", lagosEvents.status === 200);

  const createEventNoAuth = await request("POST", "/events", { body: { title: "x" } });
  check("POST /events without token returns 401", createEventNoAuth.status === 401);

  console.log("\n4. Reviews");
  const reviewsBefore = await request("GET", `/reviews/${attractionId}`);
  check("GET /reviews/:attractionId (public) returns 200", reviewsBefore.status === 200);

  const createReviewNoAuth = await request("POST", `/reviews/${attractionId}`, {
    body: { rating: 5, comment: "Great!" },
  });
  check("POST /reviews without token returns 401", createReviewNoAuth.status === 401);

  const createReview = await request("POST", `/reviews/${attractionId}`, {
    token: userToken,
    body: { rating: 5, comment: "Great place, loved the canopy walk." },
  });
  check("POST /reviews with token returns 201", createReview.status === 201, `got ${createReview.status}`);

  const reviewsAfter = await request("GET", `/reviews/${attractionId}`);
  check(
    "review shows up in GET /reviews/:attractionId",
    (reviewsAfter.json?.count ?? 0) > (reviewsBefore.json?.count ?? 0),
  );

  console.log("\n5. Recommendation");
  const recNoAuth = await request("POST", "/recommendation", {
    body: { city: "Lagos", category: "Nature", interest: "canopy" },
  });
  check("POST /recommendation works for guests (200)", recNoAuth.status === 200);

  const historyNoAuth = await request("GET", "/recommendation/history");
  check("GET /recommendation/history without token returns 401", historyNoAuth.status === 401);

  const recAsUser = await request("POST", "/recommendation", {
    token: userToken,
    body: { city: "Lagos", category: "Nature", interest: "canopy" },
  });
  check("POST /recommendation as logged-in user returns 200", recAsUser.status === 200);

  const history = await request("GET", "/recommendation/history", { token: userToken });
  check(
    "GET /recommendation/history reflects the saved request",
    (history.json?.count ?? 0) > 0,
    `count: ${history.json?.count}`,
  );

  console.log("\n6. Saved Destinations");
  const save = await request("POST", `/saved-destinations/${attractionId}`, { token: userToken });
  check("POST /saved-destinations/:id returns 201", save.status === 201, `got ${save.status}`);

  const saveDuplicate = await request("POST", `/saved-destinations/${attractionId}`, { token: userToken });
  check("saving the same destination twice returns 400", saveDuplicate.status === 400);

  const listSaved = await request("GET", "/saved-destinations", { token: userToken });
  check("GET /saved-destinations returns the saved item", (listSaved.json?.count ?? 0) === 1);

  const unsave = await request("DELETE", `/saved-destinations/${attractionId}`, { token: userToken });
  check("DELETE /saved-destinations/:id returns 200", unsave.status === 200, `got ${unsave.status}`);

  const listAfterUnsave = await request("GET", "/saved-destinations", { token: userToken });
  check("saved list is empty after unsave", (listAfterUnsave.json?.count ?? 0) === 0);
};

const main = async () => {
  console.log(`Starting backend on port ${PORT} for smoke test...`);

  const server = spawn(process.execPath, ["server.js"], {
    cwd: path.join(__dirname, ".."),
    env: process.env,
  });

  console.log(`Server process PID: ${server.pid}`);

  let serverOutput = "";
  server.stdout.on("data", (chunk) => {
    serverOutput += chunk.toString();
  });
  server.stderr.on("data", (chunk) => {
    serverOutput += chunk.toString();
  });

  // On Windows, the PID returned by spawn() doesn't reliably match the
  // process actually bound to the port (some node distributions relaunch
  // themselves via a shim), so taskkill-by-PID can miss it. Killing whatever
  // process the OS reports as LISTENING on our port is what's actually
  // reliable here.
  const findPidsOnPort = (port) => {
    try {
      const output = execSync("netstat -ano").toString();
      const pids = output
        .split("\n")
        .filter((line) => line.includes(`:${port}`) && line.includes("LISTENING"))
        .map((line) => line.trim().split(/\s+/).pop());
      return [...new Set(pids)];
    } catch {
      return [];
    }
  };

  const shutdown = () => {
    if (process.platform === "win32") {
      try {
        execSync(`taskkill /PID ${server.pid} /T /F`, { stdio: "ignore" });
      } catch {
        // spawned PID may already be gone / not the real listener, handled below
      }

      findPidsOnPort(PORT).forEach((pid) => {
        try {
          execSync(`taskkill /PID ${pid} /F`, { stdio: "ignore" });
        } catch {
          // already gone
        }
      });
    } else {
      server.kill();
    }
  };

  try {
    await waitForServer();
    await runTests();
  } catch (error) {
    console.error("\nSmoke test crashed:", error.message);
    console.error("Server output so far:\n", serverOutput);
    failed += 1;
  } finally {
    shutdown();
    await new Promise((resolve) => setTimeout(resolve, 500));

    if (process.platform === "win32" && findPidsOnPort(PORT).length > 0) {
      shutdown(); // one retry in case the first pass raced an in-flight bind
    }
  }

  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed > 0 ? 1 : 0);
};

main();
