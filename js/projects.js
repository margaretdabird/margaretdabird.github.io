/* =====================================================================
   YOUR PROJECT LIST
   "Selected work" on the home page is built from this list, in this order.
   To add a project, copy one { ... }, block, paste it where you want it,
   and change the text between the quotes.

   title  the project's name
   line   one fun sentence under the name
   colors the colors the name turns when you hover the project (leave out
          for none). Two colors: the second one goes on the words in pop.
   type   what you did, with slashes between
   look   the small link under the picture, like "Take a look"
   image  the cover picture (about 1400 x 1050 pixels)
   alt    one sentence describing the picture, for screen readers
   page   the project's page, like "projects/irby.html".
          Leave it as "" until the page exists. Until then it opens
          coming-soon.html.
   ===================================================================== */

const projects = [
  {
    title: "George Mason University",
    colors: ["#005239", "#ffc733"],
    pop: "University",
    type: "Campaigns / Print / Social",
    line: "6,500 residents ignoring flyers. Not ours, though.",
    look: "Tour the campus",
    image: "assets/images/projects/mason-banner.jpg",
    alt: "Green and gold Potomac Heights banner on a light pole at George Mason University",
    page: "projects/mason-housing.html"
  },
  {
    title: "Port City Brewing",
    colors: ["#025ca8"],
    type: "Photography / Video / Social",
    line: "I take the photos and run the social calendar.",
    look: "See what’s on tap",
    image: "assets/images/projects/port-city.jpg",
    alt: "Six-pack of Port City Tidings Ale on a wooden bar",
    page: "projects/port-city.html"
  },
  {
    title: "St. Francis CARE",
    colors: ["#4a6b90", "#ffc658"],
    pop: "CARE",
    type: "Brand identity / Stationery / Web",
    line: "A warm welcome, not a sad shelter commercial.",
    look: "Meet the pets",
    image: "assets/images/projects/st-francis-postcard.jpg",
    alt: "St. Francis postcard with a smiling collie, in a blue envelope: Give a little, change a lot",
    page: "projects/st-francis.html"
  },
  {
    title: "Doors",
    colors: ["#5b36c9"],
    type: "App design / Interface",
    line: "For people who’d always rather be at a show. (Me.)",
    look: "Find your next show",
    image: "assets/images/projects/doors.jpg?v=2",
    alt: "Two dark app screens for browsing and buying concert tickets",
    page: "projects/doors.html"
  },
  {
    title: "Logos",
    colors: ["#8f3346"],
    type: "Logo design",
    line: "Thrift stores, podcasts, gutters, and one fish.",
    look: "See every logo",
    image: "assets/images/projects/logos.jpg",
    alt: "Four logos: Bee Thura, Irby Electrical, Nancy’s Thrift Store and Pesce",
    page: "projects/logos.html"
  },
  {
    title: "Irby Electrical",
    colors: ["#9c7a22"],
    type: "Logo redesign / Signage / Merch",
    line: "Easy to spot on a truck going 60 down the highway.",
    look: "Flip the switch",
    image: "assets/images/projects/irby.jpg",
    alt: "Irby Electrical logo on a black sign in a window",
    page: "projects/irby.html"
  }
];
