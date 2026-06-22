document.addEventListener("DOMContentLoaded", () => {
    // Menu for hamburger on Handheld devices
    const hamburger = document.getElementById("hamburger"); //the three horizontal line button
    const navMenu = document.getElementById("navMenu"); //list of items in the navigation to be linked

    if (hamburger && navMenu) {

        hamburger.addEventListener("click", () => {
            navMenu.classList.toggle("active");

            const icon = hamburger.querySelector("i");

            if (navMenu.classList.contains("active")) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");
            } else {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }
        });

        document.querySelectorAll(".nav-menu a").forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("active");

                const icon = hamburger.querySelector("i");
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            });
        });
    }

    // Dark Mode (Light and dark toggle)
    const darkModeToggle = document.getElementById("darkModeToggle");

    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
        darkModeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }

    darkModeToggle.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
            darkModeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
        } else {
            localStorage.setItem("theme", "light");
            darkModeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
        }

    });

    // Contact Us form(this will make the messag eappear on the webpage instead of actually sending the data filled out)
    const contactForm = document.getElementById("contact-form");
    const thankYouMessage = document.getElementById("thank-you-message");
    const currentTime = document.getElementById("current-time");

    if (currentTime) {
        currentTime.value = new Date().toLocaleString();
    }

    if (contactForm && thankYouMessage) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            contactForm.style.display = "none"; //after clicking the submit here button,it will hide the form and make the message appear
            thankYouMessage.style.display = "block";
        });
    }

    // The list of jobs available (database)
    const allJobs = [
        {
            "id": 1,
            "title": "Frontend Developer",
            "category": "Information Technology",
            "location": "Spain",
            "salary": "Rs20,000 - Rs25,000"
        },
        {
            "id": 2,
            "title": "Audit Senior",
            "category": "Accounting",
            "location": "Mauritius",
            "salary": "Rs35,000"
        },
        {
            "id": 3,
            "title": "Accounts Clerk",
            "category": "Accounting",
            "location": "Mauritius",
            "salary": "Rs15,000 - Rs20,000"
        },
        {
            "id": 4,
            "title": "Sales Representative",
            "category": "Marketing",
            "location": "London",
            "salary": "Rs23,000 - Rs27,000"
        },
        {
            "id": 5,
            "title": "IT Officer",
            "category": "Information Technology",
            "location": "Mauritius",
            "salary": "Rs21,000 - Rs25,000"
        },
        {
            "id": 6,
            "title": "Health-Care Assistant",
            "category": "Healthcare",
            "location": "Mauritius",
            "salary": "Rs24,000 - Rs26,000"
        }
    ];

    const jobsContainer = document.getElementById("jobsContainer");
    const resultsCount = document.getElementById("resultsCount");
    const searchInput = document.getElementById("jobSearch");
    const searchBtn = document.getElementById("searchBtn");

    // Display jobs
    function displayJobs(jobs) {
        if (!jobsContainer) return;

        jobsContainer.innerHTML = "";
        resultsCount.textContent = `${jobs.length} Job(s) Found`; //updates of how many jobs are found after searching

        if (jobs.length === 0) {
            jobsContainer.innerHTML = `
                <div class="job-card" style="grid-column: 1/-1; text-align: center; padding: 40px;">
                    <h3>No jobs found</h3>
                    <p style="color: #64748b; margin-top: 10px;">Try adjusting your search or filter</p>
                </div>
            `;
            return;
        }

        jobs.forEach(job => {
            jobsContainer.innerHTML += `
                <div class="job-card">
                    <h3>${job.title}</h3>
                    <p class="job-info">Category: ${job.category}</p>
                    <p class="job-info">Location: ${job.location}</p>
                    <p class="job-salary">${job.salary}</p>
                    <button class="apply-btn">Apply Now</button>
                </div>
            `;
        });
    }

    // Filtering jobs by category
    window.filterCategory = function (category, element) {
        document.querySelectorAll(".tag").forEach(tag => tag.classList.remove("active"));
        if (element) element.classList.add("active");
        
        searchInput.value = "";

        if (category === "all") {
            displayJobs(allJobs);
            return;
        }

        const filtered = allJobs.filter(job =>
            job.category.toLowerCase() === category.toLowerCase()
        );
        displayJobs(filtered);
    };

    // Searching jobs
    function searchJobs() {
        const keyword = searchInput.value.trim().toLowerCase();

        document.querySelectorAll(".tag").forEach(tag => tag.classList.remove("active"));

        if (!keyword) {
            displayJobs(allJobs);
            scrollToJobs();
            return;
        }

        const results = allJobs.filter(job => {
            const category = job.category.toLowerCase();
            const title = job.title.toLowerCase();
            const location = job.location.toLowerCase();
            
            return category.includes(keyword) || 
                   title.includes(keyword) || 
                   location.includes(keyword);
        });

        displayJobs(results);
        scrollToJobs();
    }

    function scrollToJobs() {
        document.getElementById("jobs")?.scrollIntoView({ behavior: "smooth" });
    }

    // Events
    if (searchBtn) {
        searchBtn.addEventListener("click", searchJobs);
    }

    if (searchInput) {
        searchInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                searchJobs();
            }
        });
    }

    // Showing all jobs when first loaded
    displayJobs(allJobs);
});