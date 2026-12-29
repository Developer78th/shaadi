
const WORKER_URL =
    "https://still-salad-532bali-rabia-invitations.mirzaali78th.workers.dev";

const eventDetails = {
    Mehndi: {
        date: "05-01-2027",
        time: "7:00 PM",
        venue: "At Home",
        map: "https://maps.app.goo.gl/iBGccxEwZgBKKgRE8?g_st=aw"
    },
    Baraat: {
        date: "06-01-2027",
        time: "8:00 PM",
        venue: "Diamond Marquee,Gujrat Road, Jalal Pur Jattan",
        map: "https://maps.app.goo.gl/uXpEhUerTM5ok3vHA?g_st=aw"
    },
    Walima: {
        date: "07-01-2027",
        time: "7:00 PM",
        venue: "Waqar Marriage Hall ,Jalal Pur Jattan, shahbazpur road",
        map: "https://maps.app.goo.gl/h84wvp17vpmSkr9P6?g_st=aw"
    }
};

let invitationData = null;

const welcomeScreen = document.getElementById("welcomeScreen");
const invitationScreen = document.getElementById("invitationScreen");
const openInvitationBtn = document.getElementById("openInvitationBtn");
const guestNameElement = document.getElementById("guestName");
const eventsContainer = document.getElementById("eventsContainer");

function showMessage(message) {
    let messageElement = document.getElementById("invitationMessage");

    if (!messageElement) {
        messageElement = document.createElement("p");
        messageElement.id = "invitationMessage";
        messageElement.style.textAlign = "center";
        messageElement.style.color = "#f8e4a0";
        messageElement.style.margin = "20px auto";
        welcomeScreen.appendChild(messageElement);
    }

    messageElement.textContent = message;
}

async function verifyInvitation() {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");

    if (!token) {
        showMessage("This invitation link is missing or invalid.");
        openInvitationBtn.disabled = true;
        return;
    }

    openInvitationBtn.disabled = true;
    showMessage("Please wait, verifying your invitation...");

    try {
        const response = await fetch(
            `${WORKER_URL}/verify?token=${encodeURIComponent(token)}`
        );

        if (!response.ok) {
            throw new Error("Invitation verification failed.");
        }

        const result = await response.json();

        if (
            !result.invitation ||
            typeof result.invitation.guestName !== "string" ||
            !Array.isArray(result.invitation.events) ||
            !result.invitation.persons
        ) {
            throw new Error("Invalid invitation data.");
        }

        invitationData = result.invitation;

        document.getElementById("invitationMessage")?.remove();
        openInvitationBtn.disabled = false;

    } catch (error) {
        console.error("Invitation error:", error);
        showMessage("Sorry! This invitation link is invalid or expired.");
        openInvitationBtn.disabled = true;
    }
}

// Create colourful detail rows
function createDetailRow(icon, label, value, color) {
    const row = document.createElement("p");

    row.style.display = "flex";
    row.style.alignItems = "center";
    row.style.gap = "10px";
    row.style.margin = "12px 0";
    row.style.color = "#ffffff";

    const iconElement = document.createElement("span");
    iconElement.textContent = icon;
    iconElement.style.fontSize = "22px";
    iconElement.style.minWidth = "28px";

    const textElement = document.createElement("span");
    textElement.textContent = `${label}: ${value}`;
    textElement.style.color = color || "#ffffff";

    row.append(iconElement, textElement);

    return row;
}

function showInvitation() {
    if (!invitationData) return;

    guestNameElement.textContent = invitationData.guestName;
    eventsContainer.innerHTML = "";

    const allowedEvents = ["Mehndi", "Baraat", "Walima"];

    invitationData.events.forEach(eventName => {
        if (!allowedEvents.includes(eventName)) return;

        const details = eventDetails[eventName];
        if (!details) return;

        const personInfo = invitationData.persons[eventName];
        if (!personInfo) return;

        let personsText = "";

        if (personInfo.mode === "all") {
            personsText = "All Persons";
        } else if (
            personInfo.mode === "limited" &&
            Number.isInteger(personInfo.count) &&
            personInfo.count >= 1 &&
            personInfo.count <= 100
        ) {
            personsText = `${personInfo.count} Persons`;
        } else {
            return;
        }

        const eventBox = document.createElement("div");
        eventBox.className = "event-box";

        const heading = document.createElement("h3");
        heading.textContent = eventName;

        heading.style.color = "#e8c45b";
        heading.style.textAlign = "center";
        heading.style.fontSize = "24px";

        const date = createDetailRow(
            "📅", "Date", details.date, "#ffffff"
        );

        const time = createDetailRow(
            "🕒", "Time", details.time, "#ffffff"
        );

        const venue = createDetailRow(
            "📍", "Venue", details.venue, "#ffffff"
        );

        const persons = createDetailRow(
            "👥", "Invitation", personsText, "#ffffff"
        );

        eventBox.append(
            heading,
            date,
            time,
            venue,
            persons
        );

        if (details.map) {
            const mapLink = document.createElement("a");

            mapLink.href = details.map;
            mapLink.target = "_blank";
            mapLink.rel = "noopener noreferrer";
            mapLink.textContent = "🗺️ View Location";

            mapLink.style.display = "inline-block";
            mapLink.style.marginTop = "10px";
            mapLink.style.color = "#f8d878";
            mapLink.style.textDecoration = "none";

            eventBox.appendChild(mapLink);
        }

        eventsContainer.appendChild(eventBox);
    });

    welcomeScreen.classList.add("hidden");
    invitationScreen.classList.remove("hidden");

    startCountdown();
}

openInvitationBtn.addEventListener("click", showInvitation);

function startCountdown() {
    const countdownElement = document.getElementById("countdown");
    if (!countdownElement) return;

    const targetDate =
        new Date("2027-01-05T19:00:00+05:00").getTime();

    function updateCountdown() {
        const now = Date.now();
        const difference = targetDate - now;

        if (difference <= 0) {
            countdownElement.textContent =
                "The wedding celebrations have started!";
            return;
        }

        document.getElementById("days").textContent =
            Math.floor(difference / (1000 * 60 * 60 * 24));

        document.getElementById("hours").textContent =
            Math.floor((difference / (1000 * 60 * 60)) % 24);

        document.getElementById("minutes").textContent =
            Math.floor((difference / (1000 * 60)) % 60);

        document.getElementById("seconds").textContent =
            Math.floor((difference / 1000) % 60);
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

function setupRSVP() {
    const attendBtn = document.getElementById("attendBtn");
    const declineBtn = document.getElementById("declineBtn");

    function sendRSVP(status) {
        if (!invitationData) return;

        const message =
            `Assalam-o-Alaikum!\n` +
            `Guest: ${invitationData.guestName}\n` +
            `RSVP: ${status}\n` +
            `Ali ♥ Rabia Wedding Invitation`;

        window.open(
            `https://wa.me/923252467216?text=${encodeURIComponent(message)}`,
            "_blank"
        );
    }

    attendBtn?.addEventListener("click", () => sendRSVP("I will attend"));
    declineBtn?.addEventListener("click", () => sendRSVP("I cannot attend"));
}

setupRSVP();
verifyInvitation();
