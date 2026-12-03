# GAYA — Otsingu prototüüp (CyberShop ülesande 2. osa)

## Käivitamise juhend
1. Klooni repositoorium ja lülitu harule `prototype/search-improvement`:
   ```bash
   git fetch origin
   git checkout prototype/search-improvement
   ```
2. Ava kaust `gaya-search-prototype` ja käivita fail `index.html` brauseris (topeltklõpsuga või VS Code Live Serveriga). Taustateenust (backend) ega andmebaasi pole vaja.

## Prototüübi testide tabel

| Päring | Ootus | Tulemus |
| :--- | :--- | :--- |
| `kõrvaklapid` | Kuvatakse kategooria `kõrvaklapid` tooted | Leitud 2 toodet kategooriast `kõrvaklapid` |
| `headphones` | Kuvatakse samad kategooria `kõrvaklapid` tooted | Leitud samad 2 toodet ingliskeelse sünonüümi alusel |
| `klaviatuur` | Kuvatakse kategooria `klaviatuur` tooted | Leitud 2 toodet kategooriast `klaviatuur` |
| `keyboard` | Kuvatakse samad kategooria `klaviatuur` tooted | Leitud samad 2 toodet ingliskeelse sünonüümi alusel |
| `kõrvaklappid` | Kuvatakse parandussoovitus õige sõnaga `kõrvaklapid` | Kuvatakse klikitav soovitus *Kas mõtlesid: kõrvaklapid?* |
| `50032` | Kuvatakse konkreetne toode artiklikoodiga `50032` | Kuvatakse täpne vaste: *Stuudiokõrvaklapid Audio-Technica ATH-M50x* (Artikkel: 50032) |
| `xyz999` | Kuvatakse arusaadav teade tulemuste puudumise kohta | Kuvatakse teade *Tulemusi ei leitud* koos juhisega |

## Soovitus CyberShopile (millest alustada)
**Esmane parandus:** lisada otsingumootorisse keelteülene sünonüümide vastendus (ET ↔ EN, nt `kõrvaklapid` ↔ `headphones`, `klaviatuur` ↔ `keyboard`) koos põhiliste trükivigade parandussoovitustega.  
**Põhjendus:** Eesti e-poodides otsivad kliendid tehnikat sageli ingliskeelsete nimetuste järgi ka eestikeelses vaates ning trükivea korral jäävad praegu ilma tulemusteta. Sünonüümide sõnastiku lisamine on tehniliselt väikese mahuga muudatus, mis ei nõua andmebaasi ümberehitust, kuid parandab kohe toodete leitavust ja vähendab tühjade otsingute arvu.
