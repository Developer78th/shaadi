

const params = new URLSearchParams(window.location.search);

const guestName = params.get("guest");
const events = params.get("events");

const welcomeScreen = document.getElementById("welcomeScreen");
const invitationScreen = document.getElementById("invitationScreen");
const openInvitationBtn = document.getElementById("openInvitationBtn");
const guestNameElement = document.getElementById("guestName");
const eventsContainer = document.getElementById("eventsContainer");


const eventDetails = {
    Mehndi: {
        title: "Mehndi Ceremony",
        date: "05 January 2027",
        time: "7:00 PM",
        venue: "At House",
        description: "Join us for a beautiful Mehndi celebration.",
        map: ""
    },
    Baraat: {
        title: "Baraat Ceremony",
        date: "06 January 2027",
        time: "8:00 PM",
        venue: "Diamond Marquee",
        description: "We warmly invite you to our Baraat celebration.",
        map: ""
    },
    Walima: {
        title: "Walima Ceremony",
        date: "07 January 2027",
        time: "7:00 PM",
        venue: "Guddu Marquee",
        description: "Join us to celebrate this special occasion.",
        map: ""
    }
};

function showInvitation() {
    welcomeScreen.classList.add("hidden");
    invitationScreen.classList.remove("hidden");

    guestNameElement.textContent = guestName || "Dear Guest";
    eventsContainer.innerHTML = "";

    const selectedEvents = events
        ? events.split(",").map(event => event.trim())
        : [];

    selectedEvents.forEach(event => {
        const details = eventDetails[event];

        if (!details) return;

        const eventBox = document.createElement("div");
        eventBox.className = "event-box";

        const heading = document.createElement("h2");
        heading.textContent = details.title;

        const description = document.createElement("p");
        description.textContent = details.description;

        const date = document.createElement("p");
        date.textContent = "📅 " + details.date;

        const time = document.createElement("p");
        time.textContent = "🕒 " + details.time;

        const venue = document.createElement("p");
        venue.textContent = "📍 " + details.venue;

        const persons = document.createElement("p");
        const personValue = params.get("persons_" + event) || "1";

        if (personValue.toLowerCase() === "all") {
            persons.textContent = "👥 Invitation for: All Persons";
        } else {
            const count = Number(personValue);
            persons.textContent =
                "👥 Invitation for: " + count +
                (count === 1 ? " Person" : " Persons");
        }

        eventBox.append(
            heading,
            description,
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
            mapLink.textContent = "View Venue on Google Maps";
            eventBox.appendChild(mapLink);
        }

        eventsContainer.appendChild(eventBox);
    });
}

openInvitationBtn.addEventListener("click", showInvitation);


// Countdown to Mehndi
const countdownDate = new Date("2027-01-05T19:00:00+05:00").getTime();

function updateCountdown() {
    const now = Date.now();
    const distance = countdownDate - now;

    if (distance < 0) return;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);

// WhatsApp RSVP
const rsvpNumber = "923252467216";

function sendRSVP(response) {
    const guest = params.get("guest") || "Guest";

    const selectedEvents = events
        ? events.split(",").map(event => event.trim())
        : [];

    const eventLimits = selectedEvents.map(event => {
        const value = params.get("persons_" + event) || "1";

        if (value.toLowerCase() === "all") {
            return event + ": All Persons";
        }

        return event + ": " + value +
            (Number(value) === 1 ? " Person" : " Persons");
    }).join("\n");

    const message =
        "Wedding RSVP Confirmation 💚\n\n" +
        "Guest Name: " + guest + "\n" +
        "Invited Events:\n" + eventLimits + "\n\n" +
        "Attendance: " + response;

    window.open(
        "https://wa.me/" + rsvpNumber +
        "?text=" + encodeURIComponent(message),
        "_blank"
    );
}

document.getElementById("attendBtn").addEventListener("click", function () {
    sendRSVP("Attending");
});

document.getElementById("declineBtn").addEventListener("click", function () {
    sendRSVP("Not Attending");
});
