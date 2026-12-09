// FR1 - Dark Mode
// Event: click
// Switches between light mode and dark mode

const darkModeButton = document.querySelector("#dark-mode");

darkModeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        darkModeButton.textContent = "Light mode";
    } else {
        darkModeButton.textContent = "Dark mode";
    }
});


// FR2 - Dynamic Projects
// Event: none
// Creates project cards from an array of objects

const projects =[
    {
        title: "Campus Events Board",
        description: "An interactive campus events website that allows users to filter events and view event details.",
        category: "Web",
        image: "images/campus-events.png",
        skills: ["HTML", "CSS", "JavaScript", "DOM Manipulation", "Event Handling"]
    },
    {
        title: "Relational Database Project",
        description: "A relational database project focused on organizing data, designing relationships, and retrieving information using SQL.",
        category: "Data",
        image: "images/database.png",
        skills: ["SQL", "ER Modeling", "Database Design"]
    },
    {
        title: "Harbor Books Website",
        description: "A responsive bookstore website designed to display different book categories across desktop and mobile devices.",
        category: "Web",
        image: "images/harbor-books.png",
        skills: ["HTML", "CSS", "Flexbox", "Responsive Design"]
    },
    {
        title: "Study Planner",
        description: "A JavaScript study planner that organizes academic tasks and displays information about pending and completed activities.",
        category: "Web",
        image: "images/study-planner.png",
        skills: ["JavaScript", "Arrays", "Functions", "DOM Manipulation"]
    },
    {
        title: "Digital Lookbook & Style Finder",
        description: "A responsive fashion-tech web application that lets users browse curated outfits and filter styles by season.",
        category: "Web",
        image: "images/digital-lookbook.jpeg",
        skills: ["HTML5", "CSS Flexbox", "JavaScript", "DOM Manipulation"]
    },
    {
        title: "Retail Fashion Trend Analyzer",
        description: "A data analysis project that tracks seasonal apparel demand and customer style preferences using structured queries.",
        category: "Data",
        image: "images/fashion-trends.jpeg",
        skills: ["SQL", "Data Analysis", "Database Design", "Problem Solving"]
    }
];

const projectContainer = document.querySelector("#project-container");
function renderProjects(list) {

    // Clear existing cards before displaying new ones
    projectContainer.textContent = "";

    for (const project of list) {
        const card = document.createElement("div");
        card.classList.add("card");

        const image = document.createElement("img");
        image.src = project.image;
        image.alt = `Preview of ${project.title}`;
        image.width = 500;
        image.height = 200;

        const title = document.createElement("h3");
        title.textContent = project.title;

        const category = document.createElement("p");
        category.textContent = project.category;
        category.classList.add("category");

        const description = document.createElement("p");
        description.textContent = project.description;
        description.classList.add("card-description");


        // FR5 - Technical Skills Button
        // Event: click
        // Switches between the project description and technical skills

        const skillsButton = document.createElement("button");
        skillsButton.textContent = "Technical Skills";

        // each card has its own Boolean variable
        let showingSkills = false;

        skillsButton.addEventListener("click", () => {
            if (showingSkills) {
                description.textContent = project.description;
                skillsButton.textContent = "Technical Skills";
                showingSkills = false;
            } else {
                description.textContent = `Technical Skills: ${project.skills.join(", ")}`;
                skillsButton.textContent = "Description";
                showingSkills = true;
            }
        });

        // adds the elements to the project card
        card.appendChild(image);
        card.appendChild(title);
        card.appendChild(category);
        card.appendChild(description);
        card.appendChild(skillsButton);

        // finally add the completed card to the project container
        projectContainer.appendChild(card);
    }
}

// Display all projects when the page loads
renderProjects(projects);

// Automatically display the current year in the footer
const year = document.querySelector("#year");
year.textContent = new Date().getFullYear();


// FR3 - Category Filtering
// Event: click
// Displays projects belonging to the selected category

const filterButtons = document.querySelectorAll("#filters button");

filterButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
        const category = event.target.dataset.category;

        let list;

        if (category === "all") {
            list = projects;
        } else {
            list = projects.filter((project) => project.category === category);
        }

        renderProjects(list);

        // Remove the active class from all filter buttons
        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        // Highlight the selected filter button
        button.classList.add("active");
    });
});


// FR4 - Contact Form Validation
// Event: submit and input
// Validates visitor information and updates the character counter

const form = document.querySelector("#contact-form");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");

const counter = document.querySelector("#counter");
const thanks = document.querySelector("#thanks");


// Check whether the email contains an @ followed by a dot
function isValidEmail(email) {
    const atIndex = email.indexOf("@");
    const dotIndex = email.indexOf(".", atIndex + 1);

    if (atIndex !== -1 && dotIndex !== -1) {
        return true;
    } else {
        return false;
    }
}


// Validate the contact form when the visitor presses Send
form.addEventListener("submit", (event) => {
    event.preventDefault();

    // Clear previous error messages
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    thanks.textContent = "";

    // Read and clean the visitor's input
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    let isValid = true;

    // Validate the name
    if (name === "") {
        nameError.textContent = "Please enter your name.";
        isValid = false;
    }

    // Validate the email
    if (!isValidEmail(email)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    }

    // Validate the message
    if (message.length < 20) {
        messageError.textContent = "Message must be at least 20 characters.";
        isValid = false;
    }

    // Hide form and display a thank-you message if all checks pass
    if (isValid) {
        form.classList.add("hidden");
        thanks.textContent = `Thank you, ${name}! Your message has been received by this demo form.`;
    }
});


// Update the character counter whenever user types
messageInput.addEventListener("input", () => {
    counter.textContent = `${messageInput.value.length}/200`;
});


