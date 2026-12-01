# JonMar Services website: launch checklist

To see the review notes on any page, add `class="review"` to its `<body>` tag. Yellow notes then mark every open item below.

## 1. Confirm with Kevin (claims and facts)

- [ ] Hardscaping, natural stonework, retaining walls and pavers. The brief mentions them, but the current site does not. Add them to Services and the homepage only if JonMar performs this work.
- [ ] Typical scope bullet lists on the Services page (one list per service).
- [ ] The six "Why JonMar" points still reflect current operations. Add specifics where possible (response time, named account manager).
- [ ] Service-area city list on the Service Areas page (currently a 16-city draft).
- [ ] History: 1970 founding, names (Murphy, Joan, John, Maurice, Kevin, Amy) and the 2026 acquisition wording.
- [ ] Leadership names, titles and portraits for the About page, or remove that section.
- [ ] Credentials to show on the homepage: TNLA or other memberships, Texas Department of Agriculture pesticide license (pest control), irrigation license, insurance, client logos with permission.
- [ ] Office hours and whether to publish a street address.
- [ ] 3 to 6 real projects for Our Work: city, property type, scope, challenge, result, client permission. Do not publish Our Work until these exist.
- [ ] Approve the 4C logo system (see jonmar-brand-board.png).

## 2. Photo shot list (replace every temporary photo)

All current photos are temporary stock images and must not stay at launch. Shoot in natural light, mornings preferred, landscape orientation, at least 2400px wide.

| Where | Shot needed |
|---|---|
| Homepage hero | Wide shot of a JonMar-maintained commercial or multifamily property with fresh mow lines |
| Landscape Maintenance | JonMar crew in uniform maintaining shrubs or beds at a client property |
| Landscape Installation | New bed or planting installation at a client entrance (before and after if possible) |
| Irrigation & Repair | JonMar technician testing or repairing an irrigation zone |
| Pest Control | Multifamily common area that JonMar treats |
| Property Enhancements | Completed curb-appeal upgrade at a client property |
| Service areas | Mowing crew and equipment at work on a large commercial site |
| Service Areas page | JonMar-maintained multifamily or office property in DFW |
| Heritage (Home and About) | Historical photo: Murphy and Joan Keane, early crew, truck or original logo |
| About, Leadership | Portraits of Kevin, Amy and the account or operations manager |
| Our Work | Per project: 1 wide hero shot, 2 to 3 detail shots, before photo if available |

Export as WebP, about 1600px wide for large images and 800px for small ones, and replace the files in `assets/img/` using the same file names.

## 3. Technical launch steps

- [ ] Connect the proposal form to the GoHighLevel form endpoint over HTTPS and add spam protection (honeypot or reCAPTCHA). Then delete the mailto fallback in `assets/js/site.js`.
- [ ] Have the Privacy Policy reviewed and updated for the form provider and any analytics.
- [ ] Host the site on a platform you control (GitHub Pages, Netlify or Vercel) with HTTPS, then point jonmarservices.com at it.
- [ ] Redirects: the current site is a single page using #services, #story and #clients anchors. No old page URLs need redirecting. Make sure jonmarservices.com and www.jonmarservices.com resolve to one version.
- [ ] Set `404.html` as the host's not-found page.
- [ ] Submit `sitemap.xml` in Google Search Console.
- [ ] Update the Google Business Profile with the same name, phone and website, and upload the new emblem.
- [ ] Final check on a real phone: tap-to-call, menu, form submission arriving in GoHighLevel.

## Logo files (`assets/brand/`), concept 4E without laurels

| File | Use |
|---|---|
| jonmar-logo-primary.svg | Main stacked logo: print, signage, trucks, proposals |
| jonmar-logo-white.svg | Reversed on dark green or charcoal backgrounds |
| jonmar-logo-1color.svg | One color: embroidery, stamps, single-color print |
| jonmar-logo-horizontal.svg | Website header, email signatures, letterhead |
| jonmar-logo-horizontal-white.svg | Horizontal on dark backgrounds |
| jonmar-emblem.svg / -white / -1color | Shield alone: social profile pictures, hats, equipment |
| favicon.svg | Browser tab icon |

## Photos

The current photos are licensed stock images (Pexels and Unsplash, free for commercial use) chosen to match Texas commercial properties. They are not JonMar job sites. Replace them with real JonMar photography before the site goes live on jonmarservices.com, using the shot list above and the same file names in `assets/img/`.

## Hero video

Save the Flow clip as `assets/video/hero.mp4` (720p, under about 8 MB). The homepage plays it automatically behind the proposal form. Until it exists, the office photo shows instead.
