# Design

Look: the shop's own yellow sign and blue logo. Large colour blocks, big real photos, plenty of space.

## Colours
| Use | Colour |
|---|---|
| Yellow blocks, header | #FDF3A0 |
| Blue blocks, headings, buttons | #37479B |
| Text, footer background | #1E2657 |
| Page background | #FFFFFF |

On blue, headings and key facts are yellow, other text is white. No other colours, gradients or shadows.

## Type
- Headings: Josefin Sans, bold, tight spacing.
- Body: Kantumruy Pro, 18 px or larger, line height 1.6. It also covers Khmer letters.
- Both are free on Google Fonts. Host the font files in the project if you can.

## Shapes
- Corners: 6 px on photos and buttons.
- One decoration only: a 2 px dashed blue line, like stitching, around a notice or price box.
- Main button: blue, white text. Second button: blue outline.
- Never put text on top of a photo.

## Layouts
- `design/home-desktop.html`: home page
- `design/home-phone.html`: home page on a phone (photo first, then text)
- `design/sewing-class-desktop.html`: pattern for a detail page. Use the same pattern for Village Walk.
- Shop, Our Story and Contact have no picture. Build them from the same blocks.

The references show [PRICE] and [OPENING DAYS AND HOURS]. Those facts are missing: hide those lines until the user gives them. "Download the catalogue" should link to a real PDF (see CONTENT.md).

## Photos
Run `node get-photos.mjs` to download them to `site/images/`. Look at every photo before using it. The small ones in `design/img/` are for reference only, except `logo.png`, a see-through logo that is fine at small sizes.

| File | Shows |
|---|---|
| workshop-team.jpg | Four women at sewing machines, wall of coloured thread (home, top) |
| wrap-dress.jpg | Woman in a long pink flower-print wrap dress |
| short-sleeved-shirt.jpg | Man in a grey-green shirt |
| striped-dungarees.jpg | Laughing woman in striped dungarees |
| apron.jpg | Apron on a dress form in the workshop |
| tote-bag-finished.jpg | Visitor and teacher holding a finished tote bag |
| class-tea-break.jpg | Teacher pouring tea for a visitor, with biscuits |
| class-at-machine.jpg | Teacher guiding fabric through a machine. Has a phone watermark at the bottom: crop it out |
| class-learning.jpg | Teacher and visitor working at a machine |
| walk-red-road.jpg | Visitors walking on a red earth road |
| walk-pagoda-talk.jpg | Visitors sitting with a monk |
| walk-temple.jpg | The old temple behind trees |
| shop-path.jpg | Laura's Dream shop, garden and mosaic path |
| shop-front.jpg | Shop front with a chalkboard |
| shop-opening-team.jpg | Team outside the shop |
| school-gate.jpg | Entrance of Treak Community Centre |
| salin.jpg | Salin at a sewing machine. Only 286 px wide: keep it small |
| laura.jpg | Laura Simpson. Only 175 px wide: keep it small |
| logo-original.jpg | Logo on yellow |

The three clothes photos also have a small "Galaxy A15" mark at the bottom left. Crop it out.
