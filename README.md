# ionepla.com: how to edit

Every change you save here goes live in about a minute.

## How to edit a file
1. Open the file in this repository (for example `art/index.html`).
2. Click the pencil icon, make your change, then click **Commit changes**.
   (Faster: press the `.` key on this page to open the full editor in your browser.)

## Where things live
- **Home page text:** `index.html`
- **About page text and links:** `about/index.html`
- **Artworks:** `art/index.html` (three same-width columns, newest first). Find `const ARTWORKS = [` near the bottom and copy an existing block.
  Fields: title, category, medium, size, place, year, src (image path), alt (short description of the image).
  The gallery sorts newest first by year and builds the filter buttons from the categories.
- **Photography:** `photography/index.html`. Find `const PHOTOS = [` and edit `place`, `year` (the caption) and `category`. The page sorts itself newest first (by `year`; photos without a year go last). Photos live in `img/photo`; the page shows three same-width columns, filled in date order so the newest are at the top.
- **Connections:** the list is in `connections.js` (the Connections page sorts it A-Z). Fields: topic (creates the filter), name, url, note (one short line). Add new entries anywhere in the list.
- **Home page tiles:** `index.html`. Pictures are in `img/tiles` (`art.jpg`, `pygirls.png`, `connections.jpg`, `about.jpg`); the Photography tile uses `img/photo/img_0927.jpg`. The tiles change places on every visit; About always stays last. To change a picture, replace the file (same name).
- **Look and feel (fonts, colors, spacing):** `style.css`
- **Connections page background wash:** `img/connections-wash.jpg` (a ridge and peak with a contrail), same settings as the other washes.
- **Art page background wash:** `img/art-wash.jpg` (a frozen lake in snow), same settings as the other washes.
- **Photography page background wash:** `img/photography-wash.jpg` (an autumn park and pond), same settings as the other washes.
- **About page background wash:** `img/about-wash.jpg` (copper curves, a photo of a steel sculpture), same settings as the home wash.
- **Home page background wash:** `img/home-wash.jpg` (a crop of the Wavescape II painting). Replace the file to change it. Its strength and fade are in `style.css`, under `.wash`.

## Adding an artwork image
1. Resize the photo to about 1200 px on the longest side and save it as a JPEG.
   (On a Mac: open it in Preview, Tools > Adjust Size, then File > Export. Exporting also removes most hidden data.)
2. In the `img/art` folder, click **Add file > Upload files** and drop the photo in.
3. Add a block for it in `ARTWORKS` with `src: "/img/art/your-file-name.jpg"`.

## Good to know
- Use straight quotes `"` and keep the commas between blocks; a missing comma breaks the list.
- If something looks broken after an edit, open the **Commits** page and revert the last change.
- `CNAME` contains the domain name. Leave it as is.

## Adding a photo or an artwork (the short version)
1. Put the picture in `img/photo` (photos) or `img/art` (artworks): JPEG, 1200-1300 px on the longest side.
2. Open `photography/index.html` or `art/index.html`, find the list near the top, copy one line or entry, paste it, and change the file name, category, place, year and a short description.
3. Commit. The page measures the picture, sorts everything newest first, and places it in the right column by itself. You never type sizes.

## Sharing and link previews
- **Share links:** `share.js` handles every `[data-share]` link (phone share sheet, or "Link copied" on desktop). It sits next to "Inquire" at the bottom of Art and Photography, and under every picture in the viewer. Connections has a "Share" at the bottom.
- **Links to single pictures:** opening a picture adds `#id` to the address (the artwork's file name, or the photo id), and a link with that `#id` opens the picture directly.
- **Link previews:** each of Art, Photography and Connections has Open Graph tags in its `<head>` and a 1200 x 630 card in `img/share/` (the page's backdrop with its title). The Art card uses `img/home-wash.jpg`. The checker lists the three cards as "unused pictures"; that is expected, since they are only referenced by the tags.
- Link previews show the page's card, not the single picture, because the site is static.
