/* ============================================================
   WEDDING INVITATION — EDIT EVERYTHING HERE
   Change any text between the quotes, save, and re-upload.
   ============================================================ */
window.INVITE = {
  bride: "Nivedya",
  groom: "Vishnu",
  initials: ["N", "V"],

  intro: "With joy in our hearts, we invite you to celebrate the wedding of",

  // Date & muhurtham (the +05:30 means India time, so the countdown is right for guests abroad too)
  start: "2027-01-16T11:00:00+05:30",
  end:   "2027-01-16T11:50:00+05:30",
  dayName: "Saturday",
  day: "16",
  monthYear: "January 2027",
  muhurtham: "11:00 AM – 11:50 AM",

  venue: {
    name: "Vajra Convention Centre",
    area: "Kannur, Kerala",
    mapUrl: "https://maps.app.goo.gl/MprGkaHvoGgQKwT36"
  },

  // The portrait in the gold frame on the last (thank-you) page
  heroPhoto: "photos/couple-portrait.jpg",

  momentsNote: "Little moments, softly gathered, that slowly became our forever",

  // Hanging polaroids: add as many as you like. Put the image in the photos folder and add a line.
  // The caption is handwritten under the photo (leave "" for none).
  // pos (optional) moves the crop, e.g. "80% 45%" = towards the right, a little above centre.
  photos: [
    { src: "photos/garden-couple.jpg",    caption: "" },
    { src: "photos/airport.jpg",          caption: "", pos: "80% 45%" },
    { src: "photos/sofa.jpg",             caption: "", pos: "40% 30%" },
    { src: "photos/sunset-promenade.jpg", caption: "", pos: "80% 45%" },
    { src: "photos/garden-selfie.jpg",    caption: "", pos: "46% 40%" },
    { src: "photos/glasses-selfie.jpg",   caption: "", pos: "22% 40%" },
    { src: "photos/bw-vishnu.jpg",        caption: "" },
    { src: "photos/steps-flowers.jpg",    caption: "", pos: "50% 45%" }
  ],

  // Background music: put an .mp3 in the music folder and set its name here.
  // If the file is missing, the music button simply hides itself.
  music: {
    src: "music/kanne-kanniye.mp3",
    title: "Kanne Kanniye",
    artist: "",
    volume: 0.3        // 0.1 = very soft, 0.3 = gentle background (default), 0.6 = clearly audible
  },

  rsvp: {
    // Optional: a Google Form link, shown as an extra option
    googleForm: "",
    // Google Sheet that stores replies and shows guests' messages on the last page.
    // Paste your Apps Script "Web app" URL here (see SETUP-MESSAGES-GOOGLE-SHEET.txt).
    sheetUrl: "https://script.google.com/macros/s/AKfycbwuWOBCgG-8ooLE_JpWAERlfnXRtF2jaeSvqJmMAErH3I5-xgNAn9pQBIFXcK70n4D3_w/exec"
  },

  closing: "With love, always"
};
