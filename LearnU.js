document.addEventListener("DOMContentLoaded", () => {
    const navItems = document.querySelectorAll(".nav-item")
    const sections = document.querySelectorAll(".section")
    const sectionTitle = document.getElementById("section-title")

    // Map of section IDs to display titles
    const sectionTitles = {
        modules: "Modules",
        worksheets: "Worksheets",
        "visual-aids": "Visual Aids",
        videos: "Videos & Tutorials",
        reading: "Reading Materials",
    }

    // Add click event listeners to navigation items
    navItems.forEach((item) => {
        item.addEventListener("click", function () {
            const sectionId = this.getAttribute("data-section")

            // Remove active class from all nav items and sections
            navItems.forEach((nav) => nav.classList.remove("active"))
            sections.forEach((section) => section.classList.remove("active"))

            // Add active class to clicked nav item and corresponding section
            this.classList.add("active")
            document.getElementById(sectionId).classList.add("active")

            // Update section title
            sectionTitle.textContent = sectionTitles[sectionId] || "Content"

            console.log("[v0] Navigated to section:", sectionId)
        })
    })

    // Logout button functionality
    const logoutBtn = document.querySelector(".logout-btn")
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            alert("You have been logged out successfully!")
            console.log("[v0] User logged out")
        })
    }

    // Card button interactions
    const cardButtons = document.querySelectorAll(".btn-primary")
    cardButtons.forEach((button) => {
        button.addEventListener("click", function (e) {
            e.preventDefault()
            const cardTitle = this.closest(".card").querySelector("h4").textContent
            console.log("[v0] Clicked on:", cardTitle)
            alert(`Opening: ${cardTitle}`)
        })
    })

    // Initialize with modules section active
    console.log("[v0] Platform initialized successfully")
})
