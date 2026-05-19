const jwt = require("jsonwebtoken");

export default function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  try {
    const { integrationKey, userId, privateKey } = req.body;

    if (!integrationKey || !userId || !privateKey) {
      return res.status(400).json({ error: "Missing fields" });
    }

    const payload = {
      iss: integrationKey,
      sub: userId,
      aud: "account-d.docusign.com",
      scope: "signature impersonation"
    };

    const token = jwt.sign(payload, privateKey, {
      algorithm: "RS256",
      expiresIn: "1h"
    });

    return res.status(200).json({ jwt: token });

  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
