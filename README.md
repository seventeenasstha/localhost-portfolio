# LocalHost Portfolio
ITC 240 Web Fluency, Fall 2026
Students: Astha Pattnaik and Yagillson Johnsan | UMB emails: astha.pattnaik001@umb.edu, yagillson.johnsan001@umb.edu

## About this project
LocalHost is a responsive, single-page professional portfolio website that showcases our academic backgrounds, technical skills, and projects as Information Technology students at the University of Massachusetts Boston. The website is designed for potential employers, recruiters, and anyone interested in learning about our work. It also includes interactive features such as dark mode, project filtering, and a contact form.

## Live site
https://yagillson.github.io/localhost-portfolio/
https://seventeenasstha.github.io/localhost-portfolio/

## Features
- **FR1 Dark mode toggle (`click`):** When the user clicks the Dark mode button, JavaScript adds or removes the `dark` class from the body to switch between light and dark mode. The button text also changes based on the current mode.

- **FR2 Projects built from an array (`none` — runs on page load):** The `renderProjects` function goes through each object in the projects array and dynamically creates the project cards using DOM methods instead of manually creating them in HTML. JavaScript also automatically displays the current year in the footer.

- **FR3 Category filter buttons (`click`):** When the user clicks a category button, JavaScript retrieves its category using `data-category` and uses the `filter()` method to display only the projects that belong to that category, or all projects if All is selected. The `active` class is also removed from all filter buttons and added to the selected button.

- **FR4 Contact form validation and live counter (`submit` and `input`):** When the user submits the form, JavaScript prevents the page from reloading, trims the inputs, and checks whether the name is provided, the email contains an @ followed by a dot, and the message contains at least 20 characters. If any of the requirements are not met, an error message is displayed; otherwise, the form is hidden and a personalized thank-you message is displayed, while the input event updates the character counter whenever the user changes the message.

- **FR5 Technical Skills button on project cards (`click`):** Each project card has its own Boolean variable called `showingSkills` to keep track of whether the description or technical skills are being displayed. When the user clicks the button, JavaScript switches between the description and technical skills and updates the button text accordingly.

## How to run it
1. Download or clone the project folder so `index.html`, `styles.css`, `script.js`, `README.md`, and the `images/` folder remain in the same directory.
2. Open `index.html` in Google Chrome (either by double-clicking `index.html` or using VS Code Live Server).
3. Test the navigation links, category filter buttons, Technical Skills buttons, dark mode toggle, and contact form directly in the browser.

## Files
- `index.html`: Contains the semantic HTML structure for all eight required portfolio sections, navigation links, education table, and contact form.
- `styles.css`: Controls the page layout, Flexbox grids, color palette, hover states, dark mode styles (`body.dark`), and responsive phone layout (`@media (max-width: 600px)`).
- `script.js`: Handles all five interactive features (dark mode, dynamic project cards, category filtering, form validation with live counter, and per-card technical skills toggles) plus the dynamic footer year.
- `images/`: Stores the two partner profile illustrations (`astha.png`, `yagillson.png`) and the six project preview images (`campus-events.png`, `database.png`, `harbor-books.png`, `study-planner.png`, `digital-lookbook.jpeg`, `fashion-trends.jpeg`).

## What I learned
### Astha Pattnaik
Through building this portfolio, I learned how semantic HTML5 tags like `header`, `main`, `section`, and `footer` organize a multi-section webpage cleanly without relying on inline styles. In CSS, I learned how to use Flexbox (`flex-wrap` and `gap`) along with a `max-width: 600px` media query so two-column project cards and navigation links stack smoothly on mobile screens without sideways scrolling. Working with JavaScript taught me how to generate HTML elements dynamically with `document.createElement` and `textContent` instead of hardcoding cards, as well as how `event.preventDefault()` lets us validate form inputs and display error messages directly on the page.

### Yagillson Johnsan
This project gave me hands-on learning experience on how to apply the concepts covered throughout the semester to build a complete and interactive website. I improved my understanding of how semantic HTML elements help organize the structure and content of a webpage. I also learned how to use Flexbox and media queries to create responsive layouts for different screen sizes. Working with the DOM helped me better understand how JavaScript can dynamically create and modify HTML elements without manually writing each element in HTML. Finally, I gained a better understanding of how event listeners connect user interactions to JavaScript functions, particularly through features such as project filtering, dark mode, and form validation.

## A problem I solved
### Astha Pattnaik
While styling and testing our project, we noticed that our CSS class name `.LocalHost` used capital letters, which did not follow the lowercase CSS naming standard and caused a mismatch when we updated `index.html` to lowercase. We also spotted an invalid universal selector typo at the top of `styles.css` that prevented `box-sizing: border-box` from applying across the page, along with a missing file extension on one of our project image paths in `script.js`. Fixing the CSS selectors to lowercase, restoring `* { box-sizing: border-box; }`, and matching every image path in `script.js` to the exact lowercase filename in `images/` resolved the styling mismatch and cleared all errors in the browser console.

### Yagillson Johnsan
One problem I encountered was that the project images had different dimensions, causing parts of some images to be cropped. I solved this by changing `object-fit: cover` to `object-fit: contain` while maintaining consistent image frame dimensions. Another problem was that some elements, particularly in the education table, did not display the intended colors when switching to dark mode. After reviewing the CSS selectors and identifying the missing styles, I added specific rules under `body.dark` to adjust their background colors, text colors, and borders. These changes helped maintain a consistent and professional appearance across both light and dark modes.

## Who did what
- **Astha Pattnaik:** Built and refined the HTML structure across the eight portfolio sections, wrote personal bio and education entries, styled the responsive Flexbox grids, dark mode rules, and highlighted education table, and debugged JavaScript image paths, scope, and CSS naming consistency.

- **Yagillson Johnsan:** I set up the initial project structure and worked on the overall website design, HTML skeleton, CSS styling, and JavaScript functionality. I added my personal information, academic projects, technical skills, and education details. I also refined the project card layouts, image presentation, dark mode styling, and hover effects.

## Credits

### Images
- `yagillson.png`: https://www.magnific.com/premium-vector/avatar-profile-icon-flat-style-male-user-profile-vector-illustration-isolated-background-man-profile-sign-business-concept_225281788.htm#fromView=keyword&page=1&position=26&uuid=45e2b86e-8347-4491-b68a-d22542b9182b&track=ais_hybrid&query=Male+business+avatar
- `astha.png`: https://www.dreamstime.com/avatar-profile-icon-flat-style-female-user-vector-illustration-isolated-background-women-sign-business-concept-image321407993
- `campus-events.png`: https://dribbble.com/shots/16640665-Perimeter-Institute-Events-Cards
- `database.png`: https://medium.com/@fredmokami/setting-up-a-business-database-8d9cff55a754
- `harbor-books.png`: https://dribbble.com/shots/26910482-Bookstore-Landing-Page
- `study-planner.png`: https://ohyeahitsmelina.medium.com/ux-case-study-a-universal-app-for-curtin-university-students-part-1-801eeef52720
- `digital-lookbook.jpeg`: https://clearorg.eu/en/beauty-department-target-retailers/
- `fashion-trends.jpeg`: https://hercules.app/workflow-automation-statistics-small-businesses

### Course Materials
- ITC 240 Web Fluency Modules 1–9 and Assignments 1–9: Used as references for the HTML structure, CSS styling, responsive design, and JavaScript functionality.

### AI Tools
- **Google Gemini:** Used to review HTML, CSS, and JavaScript code against the ITC 240 rubric requirements, debug CSS selector and image path typos, and structure the `README.md` documentation.

- **ChatGPT:** Used to assist with code development, primarily CSS styling and troubleshooting, since there were many elements, layouts, and dark mode styles to consider. It was also used to explain code, assist with JavaScript functionality, and review the project against the assignment requirements.


