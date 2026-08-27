// ============================================================
// license.js — checks a Gumroad license key against the Commercial
// License product and exposes the result as window.entitlement + an
// "entitlement-changed" event, so main.js can gate the export button
// on it (well, on the commercial *agreement text* shown at export —
// see updateExportLicenseNotice in main.js).
//
// Every font, every icon, and Paint Mode are free for everyone now —
// there used to be a separate Personal License tier that unlocked
// those, but it was removed once the whole library became free by
// default. A Commercial License (the right to sell physical items you
// 3D print with this tool) is the only thing left that's still paid.
//
// No accounts, no database, no server of our own: Gumroad issues the
// key at purchase time, and this just asks Gumroad's API "is this key
// real, and does it belong to the Commercial product?" The key is
// stored in localStorage so returning visitors don't have to
// re-enter it, but it's re-verified against Gumroad on every page
// load (not just trusted locally), since a stored value alone is
// trivial to fake.
//
// FILL IN before deploying:
//   COMMERCIAL_PRODUCT_ID  — from the product's "Share" page on Gumroad
//   COMMERCIAL_PRODUCT_URL — the product's public purchase link
// ============================================================

const COMMERCIAL_PRODUCT_ID = "clvCbeRsWgCJ0-1rgobg3w==";
const COMMERCIAL_PRODUCT_URL = "https://picasso3d.gumroad.com/l/qxobxy";
const COMMERCIAL_LABEL = "Commercial Use";

const STORAGE_KEY = "keychainFactoryLicenseKey";

window.entitlement = { active: false, tier: null, checking: false };
function setEntitlement(next) {
  window.entitlement = { ...window.entitlement, ...next };
  window.dispatchEvent(new CustomEvent("entitlement-changed", { detail: window.entitlement }));
}

async function verifyWithGumroad(licenseKey, productId) {
  const body = new URLSearchParams();
  body.append("product_id", productId);
  body.append("license_key", licenseKey);
  body.append("increment_uses_count", "false"); // just checking validity, not counting a new activation

  const res = await fetch("https://api.gumroad.com/v2/licenses/verify", {
    method: "POST",
    body,
  });
  return res.json(); // { success: true/false, purchase: {...}, message?: "..." }
}

// ---------------- element refs ----------------
const accountStatus = document.getElementById("accountStatus");
const accountActionBtn = document.getElementById("accountActionBtn");

const modal = document.getElementById("licenseModal");
const modalHeading = document.getElementById("modalHeading");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalClose = document.getElementById("modalClose");
const currentLicenseStatus = document.getElementById("currentLicenseStatus");
const buyCommercialLink = document.getElementById("buyCommercialLink");
const licenseForm = document.getElementById("licenseForm");
const licenseKeyInput = document.getElementById("licenseKeyInput");
const licenseError = document.getElementById("licenseError");
const licenseSubmitBtn = document.getElementById("licenseSubmitBtn");
const removeLicenseBtn = document.getElementById("removeLicenseBtn");

buyCommercialLink.href = COMMERCIAL_PRODUCT_URL;

function openModal() {
  modal.classList.remove("hidden");
}
function closeModal() {
  modal.classList.add("hidden");
  licenseError.textContent = "";
  licenseKeyInput.value = "";
}
window.openLicenseModal = openModal; // main.js calls this when export is blocked

modalBackdrop.addEventListener("click", closeModal);
modalClose.addEventListener("click", closeModal);
accountActionBtn.addEventListener("click", openModal);

function showLocked() {
  accountStatus.textContent = "Personal use (free)";
  accountActionBtn.textContent = "Get Commercial License";
  accountActionBtn.classList.remove("hidden");
  modalHeading.textContent = "Get a Commercial License";
  currentLicenseStatus.classList.add("hidden");
  removeLicenseBtn.classList.add("hidden");
}
function showUnlocked() {
  accountStatus.textContent = `Licensed (${COMMERCIAL_LABEL}) \u2713`;
  accountActionBtn.textContent = "Manage license";
  accountActionBtn.classList.remove("hidden"); // stays clickable so you can remove it
  modalHeading.textContent = "Manage your license";
  currentLicenseStatus.textContent =
    `You have a Commercial License, which includes the right to sell physical items you 3D print with ` +
    `this tool. Remove it below to go back to free personal-use only.`;
  currentLicenseStatus.classList.remove("hidden");
  removeLicenseBtn.classList.remove("hidden");
}

removeLicenseBtn.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  setEntitlement({ active: false, tier: null, checking: false });
  showLocked();
  closeModal();
});

async function tryActivate(key, { silent = false } = {}) {
  if (!silent) {
    licenseSubmitBtn.disabled = true;
    licenseSubmitBtn.textContent = "Checking…";
    licenseError.textContent = "";
  }
  setEntitlement({ checking: true });
  try {
    const data = await verifyWithGumroad(key, COMMERCIAL_PRODUCT_ID);
    if (data.success) {
      localStorage.setItem(STORAGE_KEY, key);
      setEntitlement({ active: true, tier: "commercial", checking: false });
      showUnlocked();
      closeModal();
    } else {
      localStorage.removeItem(STORAGE_KEY);
      setEntitlement({ active: false, tier: null, checking: false });
      if (!silent) licenseError.textContent = "That license key isn't valid.";
      showLocked();
    }
  } catch (err) {
    setEntitlement({ active: false, tier: null, checking: false });
    if (!silent) {
      licenseError.textContent = navigator.onLine
        ? "Couldn't reach the license server. Try again in a moment."
        : "You're offline — reconnect to the internet to verify your license.";
    }
  } finally {
    if (!silent) {
      licenseSubmitBtn.disabled = false;
      licenseSubmitBtn.textContent = "Unlock";
    }
  }
}

licenseForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const key = licenseKeyInput.value.trim();
  if (key) tryActivate(key);
});

// on load: if a key was saved from a previous visit, re-check it quietly
const savedKey = localStorage.getItem(STORAGE_KEY);
if (savedKey) {
  accountStatus.textContent = "Checking license\u2026";
  tryActivate(savedKey, { silent: true }).then(() => {
    if (!window.entitlement.active) {
      // Don't just say "Personal use (free)" if this failed because we're
      // offline — the saved key wasn't rejected, it just couldn't be
      // checked this session (tryActivate's catch block never clears
      // it), so a paying customer deserves to know why their Commercial
      // status looks unverified right now.
      if (!navigator.onLine && localStorage.getItem(STORAGE_KEY)) {
        accountStatus.textContent = "Offline \u2014 couldn't verify saved license";
        accountActionBtn.textContent = "Get Commercial License";
        accountActionBtn.classList.remove("hidden");
      } else {
        showLocked();
      }
    }
  });
} else {
  showLocked();
}
