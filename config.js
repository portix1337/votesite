/**
 * Global Configuration for the Voting Site
 *
 * This object holds all the editable text, links, and settings
 * for your website.
 */
const config = {
    // --- Site Metadata & Headings ---
    site: {
        // Text that appears in the browser tab title
        tabTitle: "Blip Network Voting Hub",

        // Main heading on the page
        mainHeading: "Blip Network",

        // Path to the logo image
        logoPath: "logo.png",
    },

    // --- Background Configuration ---
    background: {
        // Set to true to use a solid color background, false to use the image background defined in CSS.
        useSolidColor: false, 
        
        // The color to use if useSolidColor is true. Must match one of the colors below.
        activeSolidColor: "#1a1a1a", 

        // Define a set of dark, suitable colors. The JavaScript will cycle through the ENABLED ones.
        // It will default to the 'activeSolidColor' if no enabled colors are found.
        colors: [
            { name: "Deep Black", hex: "#0a0a0a", enabled: true },
            { name: "Dark Purple", hex: "#1e0b38", enabled: true },
            { name: "Deep Charcoal", hex: "#1a1a1a", enabled: true },
            { name: "Dark Navy", hex: "#0b1a30", enabled: true },
            { name: "Dark Forest Green", hex: "#0f250f", enabled: false } // Example of a disabled color
        ],
    },

    // --- Main Voting Buttons ---
    // Set 'enabled' to false to hide a button.
    votingButtons: [
        {
            text: "Vote on TopG",
            link: "https://topg.org/servers/blipnetwork", 
            enabled: true,
            iconClass: "fa-solid fa-up-right-from-square" 
        },
        {
            text: "Vote on Planet Minecraft",
            link: "https://www.planetminecraft.com/server/blipnetwork", 
            enabled: true,
            iconClass: "fa-solid fa-up-right-from-square"
        },
        {
            text: "Vote on Minecraft-MP",
            link: "https://minecraft-mp.com/server/blipnetwork/vote/", 
            enabled: true,
            iconClass: "fa-solid fa-up-right-from-square"
        },
        {
            text: "Vote on MC Server List",
            link: "https://mcserverlist.eu/server/blipnetwork", 
            enabled: true,
            iconClass: "fa-solid fa-up-right-from-square"
        },
    ],

    // --- Auxiliary Buttons (Discord/Store) ---
    auxiliaryButtons: [
        {
            text: "Discord",
            link: "https://discord.gg/yourinvite", 
            enabled: true,
            cssClass: "discord-btn", 
            iconClass: "fab fa-discord" 
        },
        {
            text: "Store",
            link: "https://store.blipnetwork.com", 
            enabled: true,
            cssClass: "store-btn", 
            iconClass: "fa-solid fa-store"
        }
    ],

    // --- Modal Configuration ---
    modal: {
        title: "Redirecting...",
        message: "You are being redirected to the site you selected. A new tab has opened.",
        buttonText: "Close"
    },

    // --- Optional Feature Toggles ---
    features: {
        // Set to false to disable the 'snowflake' visual effect
        enableSnowfall: true,
    }
};