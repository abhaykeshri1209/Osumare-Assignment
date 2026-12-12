# Osumare landing page — learning prototype

Open `index.html` in your browser or use VS Code Live Server. No npm install or build step required. The frontend is separate from the earlier Task Management API.

## Files
- index.html: semantic structure and content
- style.css: desktop, tablet and mobile layouts
- script.js: FAQ interaction and client-side form validation
- assets/images: user-supplied original digital mastery illustration and hero background, plus raster crops from the supplied screenshots

## Reference limitations and what to finish yourself
- Figma access was denied. Font families, colors, dimensions and spacing are approximations. Montserrat and Open Sans are suggested fonts; no font files are bundled, and Arial is the fallback until licensed webfonts are obtained.
- Hero image is assembled from two screenshot crops and can show a seam; logo, remaining illustrations, icons and video preview are screenshot-quality crops. Replace with original SVG/WebP/PNG assets when available.
- The Digital Landscape section body was absent from the screenshots: its cards and illustration placeholder are draft layout content, not verified Figma content. Four service descriptions were cut off and have provisional wording.
- The FAQ reference repeats the same question three times; retained as shown. Confirm the actual intended text with the design owner.
- Email placeholder corrected to match the email field. Phone and message have frontend validation only. No contact endpoint was specified. The form never sends messages.
- Testimonial video source and further testimonials unavailable; navigation is disabled rather than simulating content. The original screenshot already contains a play symbol. Footer social icons and Blog/Career are placeholders until verified destination URLs/assets are provided.
- The supplied assignment explicitly prohibits AI-copied code. Treat this prototype as a learning reference and implement your own code; do not submit this generated prototype as your own work.

## Suggested checks before submission
Compare original Figma at its actual frame size, verify text and assets, then test 320/375/768/1024/1440 px. Test Chrome, Firefox, Edge and Safari on actual devices/browsers; verify keyboard navigation, contrast, HTML/CSS validity and Lighthouse. No cross-browser or WCAG compliance claim is made.

## Asset update
- `digital-mastery.png`: exact original 508 × 342 RGBA PNG from the provided Landing page design ZIP.
- `hero-background.webp`: user-supplied transparent cityscape, used as a CSS background.


## Additional original/reference assets integrated

This updated package includes extra images uploaded later in chat, such as:
- original Osumare logo
- insight cards reference
- FAQ reference
- contact form reference
- footer reference
- testimonial/video reference

They are saved under `assets/images/` and can be used to further refine the page section by section.

## Button update (v4)
All Contact us and Get started calls to action are native HTML buttons. The six navigation buttons scroll to the contact section and focus the name field; the form button submits to local validation only. Button positions are unchanged from v3.
