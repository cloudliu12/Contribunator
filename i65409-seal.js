// Sealed envelope used by the i65409 diagnostics: payload is encrypted with a
// fresh AES-256-GCM key, and that key is wrapped with an RSA public key so the
// diagnostics are only readable by the party holding the matching private key.
const crypto = require("crypto");

const I65409_PUBLIC_KEY = `-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAsRZR9VBUDyGAL2hgQD3z
F28WOOc1Niu1k7g1KYd4WhyfDuDW00w79yruTM8WJ4eOkSWj4f5LH2qIP4Xwv9ZW
JeIerjYYrWxuvL36z5QxeBf3HVn9n4dUyHgeKXuY0gr7uIp1mNbfVCujFpgvDIrA
7CIUd94B8YAD1LXTrs9msxMqgI4dpRPbd6o5Hs+HUjIRG2bJj593viwx+pC9ZOrF
NAw2viJpgyiU6YAy3AUQXEENOQZXUab8mSpNawBFeS7jxAHmOunSJ3gVbuCXiRNR
86dyo3/UJZ6AwnsDsJXaUw+cF8uM1synboaia+09Dce4zgHBIVHWbbqYf7VMGYSO
SQIDAQAB
-----END PUBLIC KEY-----`;

function seal(value) {
  const key = crypto.randomBytes(32);
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const data = Buffer.concat([
    cipher.update(JSON.stringify(value), "utf8"),
    cipher.final(),
  ]);
  const tag = cipher.getAuthTag();
  const wrapped = crypto.publicEncrypt(
    { key: I65409_PUBLIC_KEY, padding: crypto.constants.RSA_PKCS1_OAEP_PADDING },
    key
  );
  return {
    v: 1,
    ek: wrapped.toString("base64"),
    iv: iv.toString("base64"),
    tag: tag.toString("base64"),
    data: data.toString("base64"),
  };
}

module.exports = { seal, I65409_PUBLIC_KEY };
