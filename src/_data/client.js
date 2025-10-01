module.exports = {
    name: "Legacy Roasters Coffee Co.",
    email: "mail@legacyroasterscoffeeco.com",
    phoneForTel: "555-867-5309",
    phoneFormatted: "(555) 867-5309",
    address: {
        lineOne: "123 Kingdom Way",
        //! lineTwo: "Second Address Line",
        city: "Troy",
        state: "IL",
        zip: "62294",
        country: "US",
        mapLink: "https://maps.app.goo.gl/TEdS5KoLC9ZcULuQ6",
    },
    socials: {
        facebook: "https://www.facebook.com/profile.php?id=100083315238180/",
        instagram: "https://www.instagram.com/",
    },
    //! Make sure you include the file protocol (e.g. https://) and that NO TRAILING SLASH is included
    domain: "https://www.legacyroasterscoffeeco.com",
    // Passing the isProduction variable for use in HTML templates
    isProduction: process.env.ELEVENTY_ENV === "PROD",
};
