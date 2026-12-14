# QuNab Digital — Website ko live kaise karein

Yeh poori website sirf HTML/CSS/JS hai. Isay chalane ke liye Lovable ke credits nahi lagte aur hosting free hai.

## 1. Pehle yeh 3 cheezen badlein (file: `assets/config.js`)
- `whatsapp`: Rana Nabeel ka WhatsApp number (`966556929516` laga hua hai).
- `email`: `info@qunabdigital.com` (Namecheap forwarding se qunabdigital@gmail.com par aati hai)
- `team`: About page par aik hi card hai: "Rana Nabeel — Designer, Developer & Client Experience" (`partnerName`).
- Portfolio mein My Little Muslim Stars ka link `link: ""` mein daal dein.

## 2. Free mein live karna (sab se aasaan: Netlify Drop)
1. https://app.netlify.com/drop kholein aur free account banayein.
2. Poora `qunab-digital` folder (ya zip khol kar folder) us page par **drag & drop** karein.
3. Ek minute mein link mil jaye ga, jaise `qunab-digital.netlify.app`. Website live!
4. Baad mein badlaav ke liye: Netlify mein site kholein, **Deploys** tab par jaayein aur folder dobara drag karein.

### Ya Cloudflare Pages
1. https://dash.cloudflare.com, phir **Workers & Pages**, phir **Create**, phir **Pages**, phir **Upload assets**.
2. Project ka naam `qunab-digital` rakhein aur folder upload karein.

## 3. Domain jorna (qunabdigital.com)
1. Namecheap se domain khareedein (~$10–15/saal).
2. Netlify mein: **Domain management**, phir **Add a domain**, aur `qunabdigital.com` likhein.
3. Netlify jo DNS records bataye, woh Namecheap ke **Advanced DNS** mein daal dein. 1–24 ghante mein chal jaye ga, aur HTTPS khud lag jaata hai.

## 4. Nayi client preview banana
- `preview/big-chef` folder copy karein, naam badlein (jaise `preview/karachi-darbaar`), aur sirf CONFIG badlein.
- Poori hidayat `preview/_new-client/README.txt` mein hai.
- Link: `qunabdigital.com/preview/karachi-darbaar/`
- Bina naye folder ke bhi link se naam lag jata hai:
  `qunabdigital.com/templates/food-truck/?name=Karachi%20Darbaar&phone=(832)%20928-1489`
- Video record karte waqt link ke aakhir mein `&taps=1` lagayein, har tap par gol nishan aaye ga.

## 5. Files ka naqsha
| File / folder | Kya hai |
|---|---|
| `index.html` … `contact.html` | Main website ke 7 pages |
| `assets/config.js` | WhatsApp, email, prices, portfolio (sirf yahi badalna hai) |
| `assets/i18n-ar.js` | Saara Arabic text |
| `templates/<naam>/index.html` | 6 live demos, har aik mein CONFIG block |
| `templates/engine.js` / `engine.css` | Demos ka engine (isay mat chherein) |
| `preview/<client>/` | Client previews (Google se chhupi hui) |
| `email-templates/` | 3 HTML email templates |

## 6. Dhyan rakhne wali baatein
- Demos mein naam, menu aur prices namoone ke hain, aur site par yeh likha hua hai.
- Rating sirf client ki asli Google rating ho to lagayein, warna `rating: null`.
- Kisi ki photo bina ijazat ke na lagayein.

## 7. Nayi settings (assets/config.js)
- `pricing`: USD aur SAR yahan badlein (aur `days` = kitne din mein site live hogi). Home page aur Pricing page dono yahin se parhte hain.
- `carePlans`: Basic Care aur Full Care ki monthly/yearly prices.
- `addons`: extra language, extra page, logo, email setup ki prices (0 = "Free").
- `testimonials`: sirf ASLI client ki baat. Jab tak list khaali hai, "What clients say" hissa chhupa rehta hai.
- `analyticsId`: Google Analytics ka "G-..." ID. Khaali ho to analytics load nahi hota. WhatsApp clicks ka event naam `whatsapp_click` hai.
- `instagram`: sirf username likhein (jaise `qunabdigital`, @ ke baghair). Is se contact page par "Message us on Instagram" button, mobile menu mein button, WhatsApp ke upar chhota gol Instagram button aur footer link khud aa jate hain. Click karne par Instagram profile khulta hai (instagram.com/username). Khali chhorein to sab chhup jata hai.
- `facebook`: poora link daalte hi footer mein khud aa jata hai.

## 8. Arabic pages (/ar/)
`ar/` folder ke pages khud bante hain (English page + `assets/i18n-ar.js` se).
English text ya Arabic text badlein to Claude se kahein "Arabic pages dobara build kar do".
Site ab GitHub (qunabdigital/qunab-digital-site, branch main) se Netlify par khud deploy hoti hai.
Script: project files mein `qunab-digital/tools/build-ar.js` (`node build-ar.js <site folder>`).
