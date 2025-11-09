// functions/index.js
const functions = require("firebase-functions");
const admin = require("firebase-admin");
const cors = require("cors")({ origin: true });

// initialize admin SDK
admin.initializeApp();

const db = admin.firestore();

// helper for email validation
function isValidEmail(e) {
  return typeof e === "string" && /^\S+@\S+\.\S+$/.test(e);
}

// main cloud function
exports.submitSubmission = functions.https.onRequest((req, res) => {
  return cors(req, res, async () => {
    try {
      if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed. Use POST." });
      }

      const { name, email, gender } = req.body || {};

      // basic validation
      if (!name || typeof name !== "string" || !name.trim()) {
        return res.status(400).json({ error: "Missing or invalid name." });
      }
      if (!email || !isValidEmail(email)) {
        return res.status(400).json({ error: "Missing or invalid email." });
      }
      if (!gender || typeof gender !== "string" || !gender.trim()) {
        return res.status(400).json({ error: "Missing or invalid gender." });
      }

      // simple cooldown check (same email within 30s)
      const recent = await db
        .collection("submissions")
        .where("email", "==", email.trim().toLowerCase())
        .orderBy("createdAt", "desc")
        .limit(1)
        .get();

      if (!recent.empty) {
        const last = recent.docs[0].data();
        if (last.createdAt && last.createdAt.toDate) {
          const diff = Date.now() - last.createdAt.toDate().getTime();
          if (diff < 30 * 1000) {
            return res.status(429).json({ error: "You're submitting too fast. Try again later." });
          }
        }
      }

      // write to Firestore
      const docRef = await db.collection("submissions").add({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        gender: gender.trim(),
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
      });

      return res.json({ success: true, id: docRef.id });
    } catch (err) {
      console.error("Function error:", err);
      return res.status(500).json({ error: "Internal server error." });
    }
  });
});
