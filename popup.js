const TAGS = {1:"seller_name",2:"vat_number",3:"timestamp",4:"total_with_vat",5:"vat_amount",6:"xml_hash",7:"ecdsa_sig",8:"public_key",9:"csid_stamp"};
const dec = new TextDecoder("utf-8");
const out = document.getElementById("out");
document.getElementById("btn-dec").addEventListener("click", () => {
  try {
    const raw = Uint8Array.from(atob(document.getElementById("tlv").value.replace(/\s+/g, "")), c => c.charCodeAt(0));
    let i = 0; const fields = {};
    while (i + 2 <= raw.length) {
      const t = raw[i], l = raw[i + 1]; i += 2;
      if (i + l > raw.length) throw new Error("Truncated TLV tag " + t);
      const s = raw.slice(i, i + l); i += l;
      fields[TAGS[t] || ("tag_" + t)] = t >= 6 ? Array.from(s, b => b.toString(16).padStart(2,"0")).join("").toUpperCase() : dec.decode(s);
    }
    out.textContent = JSON.stringify({ valid_saudi_vat: /^3\d{13}3$/.test(fields.vat_number || ""), fields }, null, 2);
  } catch (e) { out.textContent = "Error: " + e.message; }
});
document.getElementById("btn-trn").addEventListener("click", () => {
  const trn = document.getElementById("trn").value.trim();
  const ok = /^100\d{12}$/.test(trn);
  out.textContent = JSON.stringify({ trn, valid_uae_fta_trn: ok, peppol_endpoint: ok ? "0235:" + trn.slice(0,10) : null }, null, 2);
});
