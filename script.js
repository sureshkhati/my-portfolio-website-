// Add your projects here
const projects = [
    {
        title: "Student Management System",
        description: "A simple system for managing student information.",
        image: "",
        technologies: "HTML, CSS, JavaScript",
        github: "",
        live: ""
    }
];

const projectList = document.getElementById("project-list");

projects.forEach(project => {
    projectList.innerHTML += `
        <div class="project-card">
            ${project.image ? `<img src="${project.image}" alt="${project.title}">` : ""}
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <p>${project.technologies}</p>
            ${project.github ? `<a href="${project.github}" target="_blank">GitHub</a>` : ""}
            ${project.live ? `<a href="${project.live}" target="_blank">Live Demo</a>` : ""}
        </div>
    `;
});

// Feedback form
document.getElementById("feedbackForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const formData = Object.fromEntries(new FormData(this).entries());
    const status = document.getElementById("feedbackStatus");

    try {
        const response = await fetch("/api/feedback", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(formData)
        });

        const result = await response.json();

        if (!response.ok) throw new Error(result.error);

        status.textContent = "Thank you! Your feedback has been sent.";
        this.reset();

    } catch(error) {
        status.textContent = error.message || "Unable to send feedback.";
    }
});