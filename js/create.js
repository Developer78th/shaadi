
const invitationForm = document.getElementById("invitationForm");
const guestInput = document.getElementById("guestInput");
const resultBox = document.getElementById("resultBox");
const generatedLink = document.getElementById("generatedLink");
const copyLinkBtn = document.getElementById("copyLinkBtn");
const whatsappBtn = document.getElementById("whatsappBtn");

const eventInputs = {
    Mehndi: {
        mode: document.getElementById("modeMehndi"),
        persons: document.getElementById("personsMehndi")
    },
    Baraat: {
        mode: document.getElementById("modeBaraat"),
        persons: document.getElementById("personsBaraat")
    },
    Walima: {
        mode: document.getElementById("modeWalima"),
        persons: document.getElementById("personsWalima")
    }
};

// Enable event options when checkbox is selected
document.querySelectorAll('input[name="event"]').forEach(checkbox => {
    checkbox.addEventListener("change", function () {
        const fields = eventInputs[this.value];

        fields.mode.disabled = !this.checked;

        if (!this.checked) {
            fields.persons.disabled = true;
        } else {
            fields.persons.disabled = fields.mode.value !== "limited";
        }
    });
});

// Show person input only for Limited option
Object.values(eventInputs).forEach(fields => {
    fields.mode.addEventListener("change", function () {
        fields.persons.disabled =
            !this.closest(".event-box").querySelector('input[name="event"]').checked ||
            this.value !== "limited";
    });
});

// Generate invitation link
invitationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const guestName = guestInput.value.trim();

    const selectedEvents = Array.from(
        document.querySelectorAll('input[name="event"]:checked')
    );

    if (!guestName) {
        alert("Please enter guest name.");
        return;
    }

    if (selectedEvents.length === 0) {
        alert("Please select at least one event.");
        return;
    }

    const invitationURL = new URL("index.html", window.location.href);

    invitationURL.searchParams.set("guest", guestName);

    const eventNames = [];

    for (const checkbox of selectedEvents) {
        const eventName = checkbox.value;
        const fields = eventInputs[eventName];
        const mode = fields.mode.value;

        eventNames.push(eventName);

        invitationURL.searchParams.set(
            "persons_" + eventName,
            mode === "all" ? "all" : fields.persons.value
        );

        if (
            mode === "limited" &&
            (!Number.isInteger(Number(fields.persons.value)) ||
             Number(fields.persons.value) < 1 ||
             Number(fields.persons.value) > 50)
        ) {
            alert("Enter a valid number of persons for " + eventName);
            return;
        }
    }

    invitationURL.searchParams.set("events", eventNames.join(","));

    generatedLink.value = invitationURL.href;
    resultBox.classList.remove("hidden");
});

// Copy invitation link
copyLinkBtn.addEventListener("click", async function () {
    try {
        await navigator.clipboard.writeText(generatedLink.value);
        alert("Invitation link copied!");
    } catch (error) {
        generatedLink.select();
        document.execCommand("copy");
        alert("Invitation link copied!");
    }
});

// Share on WhatsApp
whatsappBtn.addEventListener("click", function () {
    const message =
        "You are invited to our wedding celebration! 💚\n\n" +
        "Your personal invitation:\n" +
        generatedLink.value;

    window.open(
        "https://wa.me/?text=" + encodeURIComponent(message),
        "_blank"
    );
});
