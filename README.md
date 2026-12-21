# Margaret Kennedy portfolio

Plain HTML, CSS and JavaScript. Double-click `index.html` to open the site.

## What's where

| File or folder | What it's for |
| --- | --- |
| `index.html` | Home page words and layout |
| `about.html` | About page words and layout |
| `coming-soon.html` | Where projects go until they have their own page |
| `css/style.css` | Styling for the whole site. Colors and fonts are at the very top |
| `projects/mason-housing.html` | George Mason University page. Copy it to start the next project page |
| `projects/st-francis.html` | St. Francis CARE page |
| `projects/port-city.html` | Port City page (its own extras are in `css/port-city.css`) |
| `projects/doors.html` | Doors page (its own extras are in `css/doors.css` and `js/doors.js`) |
| `projects/irby.html` | Irby Electrical page (its own extras are in `css/irby.css`) |
| `assets/images/irby/` | Irby mockups and the old card (contact details blurred) |
| `projects/logos.html` | Logos page (its own extras are in `css/logos.css`) |
| `assets/images/logos/` | Logos for that page: a plum PNG and a color JPG of each |
| `css/project.css` and `js/project.js` | Styling and movement for every project page |
| `assets/images/mason/` | Web-size copies of the Mason work |
| `assets/images/st-francis/` | Web-size copies of the St. Francis work |
| `assets/images/port-city/` | Web-size copies of the Port City photos. Reels go here too |
| `assets/images/doors/` | Doors app screens, icon background, sketch and wireframe |
| `css/about.css` | Styling for the About page only |
| `js/projects.js` | **Your project list.** "Selected work" comes from here |
| `js/main.js` | Home page: the changing word, logos and your photo |
| `js/site.js` | Every page: background colors and the copy button |
| `js/about.js` | About page: yellow placeholders and the note form |
| `assets/images/projects/` | Project cover pictures |
| `assets/images/margaret.png` | Your cutout photo in the intro |
| `assets/images/stickers/` | Rooster's old cutout, not used right now |
| `assets/images/about/` | Your photos for the About page |
| `assets/logos/mono/` and `color/` | Company logos, black and white plus color |
| `assets/resume/` | Resume PDF |

## Add a project to the home page

1. Save a cover picture in `assets/images/projects/`. Use a 4:3 shape, about 1400 x 1050 pixels, and a simple name like `my-project.jpg`.
2. Open `js/projects.js` and copy one block, from `{` to `},`.
3. Paste it where you want it to appear and change the words between the quotes.
4. Keep `page: ""` until that project has its own page. Until then it opens `coming-soon.html`.

If all the projects disappear, a comma or quote is probably missing in `js/projects.js`.

## Make a project page

1. Copy `projects/mason-housing.html` and rename it, like `projects/irby.html`.
2. Change the two colors on the `<body>` line, then the words and pictures. Delete any section you do not need.
3. In `js/projects.js`, set that project to `page: "projects/irby.html"`.

Anything yellow is a number you still need to fill in. Keep videos under about 20 MB each.

## Fill in the About page

Everything yellow still needs you. The button in the corner counts what is left and jumps to each one.

- **Pictures:** `assets/images/about/me.jpg` is the main photo and `running.jpg` is the one that pops up on hover. `rooster.jpg` pops up from Rooster's name. `me-silly.jpg` is a spare, not used right now. To change one, save a new wide photo (3:2) with the same name, then update its `alt="..."` in `about.html`.
- **Words:** in `about.html`, search for `class="todo"` and replace the whole `<mark class="todo">...</mark>` with your own words.

## Common changes

- **A change is not showing up:** hold Shift and click reload. If visitors still see the old version, raise the number in `?v=60` on the CSS and JavaScript lines of each page.

- **Resume:** save the new PDF over `assets/resume/Margaret-Kennedy-Resume.pdf` with the same name.
- **Company logo:** make two transparent PNGs the same size, one black for `assets/logos/mono/` and one in color for `assets/logos/color/`. Then copy an `<li>` line in the Companies part of `index.html` and change both file names. Add `class="wide"` to the `<li>` for wide logos, or `class="long"` for extra wide ones.
- **Changing word in the intro:** edit the `jobs` list in `js/main.js`.
- **Your photo:** save a cutout PNG over `assets/images/margaret.png`.

## Put it online with GitHub Pages

1. Create a public repository on GitHub and upload everything **inside** this folder, so `index.html` is at the top level.
2. Go to Settings, then Pages.
3. Under "Build and deployment", choose "Deploy from a branch", pick `main` and `/ (root)`, and save.
4. GitHub shows the web address on that page once it's ready.

File names must match exactly, including capital letters. `Photo.JPG` and `photo.jpg` can be the same file on a Mac but not on GitHub.
