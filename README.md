# HostelWiFi.ng static website (Version 1)

## Included
- `index.html`: homepage and Wi-Fi plans
- `success.html`: simple payment-provider return/landing page
- `terms.html`: Terms of Service draft
- `privacy.html`: Privacy Policy draft
- `assets/styles.css`: responsive styling
- `assets/site.js`: mobile navigation and current-year footer

## Deployment
Upload the contents of this folder to the public web root for `hostelwifi.ng`, or publish it using GitHub Pages with a custom domain.

## Before publishing
1. Confirm the Wi-Fi plan details. The homepage lists eight plans transcribed from the supplied FreeISP Hotspot Plans screenshot: Unlimited 1 Day (₦1,200), Unlimited 7 Day (₦8,500), Unlimited 30 Day (₦35,000), Economy (₦450 / 2 GB / 24 hours), Weekly Flex (₦2,300 / 15 GB / 7 days), Dual Flex (₦6,000 / 50 GB / 15 days), Dual Max (₦8,500 / 90 GB / 15 days), and Deja Vu (₦12,500 / 120 GB / 30 days). All are shown at 5 Mbps; device counts match the screenshot.
2. Replace `support@hostelwifi.ng` and `privacy@hostelwifi.ng` if those mailboxes are not active.
3. Review the Terms and Privacy pages against actual operations, data flows and applicable Nigerian law.
4. Configure the payment provider's return URL to `https://hostelwifi.ng/success.html` (or the exact deployed path).
5. The success page is informational only. It does not verify a payment, provision a voucher or activate internet access.
6. Confirm the payment provider's actual redirect behavior and whether it can append a reference query parameter.

This is a static frontend. It does not include registration, voucher storage, customer accounts, dashboard, checkout, payment processing or a backend.


## Contact details added
- Phone: 07013474940 (click-to-call)
- Email: support@hostelwifi.ng (click-to-email)
- Address: About 3 km past the Sagamu Interchange along the Lagos–Ibadan Expressway (Sagamu/Abeokuta area, Ogun State)
- Google Maps: https://share.google/Nb5YMLmg8sN9N4g57
