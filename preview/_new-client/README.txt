HOW TO ADD A CLIENT PREVIEW
===========================

All client previews live in  preview/<client-name>/index.html
Live link:  https://qunabdigital.com/preview/<client-name>/

Already added: big-chef, alis-kitchen, karachi-darbaar, peshawar-grill, redapple-houston,
               khosh-hal, subhan-center, pinaki-palette, paan-ki-dukaan, ta3mya-food-truck,
               sports-booking (cricket nets / padel / football demo with time-slot booking;
               own name via ?name=Club%20Name&ar=...&phone=9665xxxxxxx, Arabic via ?lang=ar)
               jeddah-cricket-nets (interactive 3D club tour: fly over the nets, pick a net,
               look inside, book on WhatsApp; ?name=...&phone=9665xxxxxxx; change the CONFIG
               block for the number of nets, prices, hours and photos)

NEW FOOD TRUCK / RESTAURANT CLIENT
1. Copy the folder  preview/big-chef  and rename it, e.g.  preview/paan-ki-dukaan
   (small letters, "-" between words).
2. Open index.html and change ONLY the CONFIG block at the bottom
   (name, phone, colours, menu, hours, address, rating, strip, why).
   - The text "Free website preview made for Big Chef" at the top: change the name too.
   - Rating / reviews: only the client's REAL Google numbers.
3. Upload the whole site again (Netlify: Deploys > drag the folder).

VIDEO LINKS
- ?video=1  hides the top "preview" bar (use when recording the video)
- ?taps=1   shows a circle on every tap
- both:  https://qunabdigital.com/preview/paan-ki-dukaan/?video=1&taps=1

Previews are hidden from Google (robots.txt + _headers + noindex), but anyone with the link can open them.

EASIEST WAY (no GitHub, no Claude): PREVIEW MAKER
- Open  https://qunabdigital.com/preview/maker/  on your phone (bookmark it, it is hidden from Google).
- Fill the form, tap "Send" or "Copy link". The client opens a link like
  https://qunabdigital.com/preview/v/?client-name#...   (all data is inside the link, nothing is uploaded)
- When the client says yes: tap "Website" -> download the zip -> app.netlify.com/drop -> add their domain.
