const walkthroughs = {
  1: {
    description:
      "A seller lists a parcel and a buyer reviews the documents. Three signatures authorize the transfer, which the ledger records for audit. This local walkthrough uses fictional accounts. The demo cannot transfer real property or money.",
    slides: [
      ["assets/screens/1-1.jpg", "Browse the listed parcels as a buyer and select a property."],
      ["assets/screens/1-2.jpg", "Review the sample property document before signing."],
      [
        "assets/screens/1-3.jpg",
        "Check the seller, buyer and inspector signatures in the inspector dashboard.",
      ],
      ["assets/screens/1-4.jpg", "Verify the completed transfer in the blockchain ledger."],
    ],
  },
  2: {
    description:
      "Ask for a dish in plain language. The agent checks options in the selected city and updates the cart as the conversation changes. Delivery is simulated. The live site opens at sign-in.",
    slides: [
      ["assets/screens/2-1.png", "Ask for a meal and compare the suggestions in chat."],
      ["assets/screens/2-2.png", "Review items, quantities and the total before checkout."],
      ["assets/screens/2-3.png", "Follow the simulated order on the delivery map."],
    ],
  },
  31: {
    description:
      "Change one building feature at a time to see how the model’s heating and cooling estimates respond. For larger comparisons, upload a CSV of building designs.",
    slides: [
      ["assets/screens/31-1.jpg", "Enter the building geometry, orientation and glazing details."],
      ["assets/screens/31-2.jpg", "Upload multiple designs using the CSV template."],
      [
        "assets/screens/31-3.jpg",
        "The analytics dashboard shows the comparison metrics once data is available.",
      ],
    ],
  },
  17: {
    description:
      "The analyzer compares a résumé with a job description using keywords and semantic similarity. It identifies missing skills and suggests edits by section. These local screens show the interface only. Scoring requires a connected backend.",
    slides: [
      ["assets/screens/17-1.jpg", "Start a new résumé analysis from the home screen."],
      ["assets/screens/17-2.jpg", "Choose a résumé and add the target job description."],
    ],
  },
  4: {
    description:
      "Browse the training catalog and open a course to see its syllabus and price. Enrolled students take a quiz after each lesson and need 80% to unlock the next one.",
    slides: [
      ["assets/screens/4-1.jpg", "Explore engineering training and upcoming workshops."],
      ["assets/screens/4-2.jpg", "Filter the course catalog to narrow down the options."],
      ["assets/screens/4-3.jpg", "Review the ANSYS course objectives and enrollment details."],
    ],
  },
  14: {
    description:
      "Raksha Shield helps users examine suspicious messages and report potential scams. These local screens show the reporting flow. Use fictional examples for testing.",
    slides: [
      ["assets/screens/14-1.jpg", "Choose a tool from the fraud prevention dashboard."],
      ["assets/screens/14-2.jpg", "Enter the transcript of a suspected digital arrest scam for review."],
      ["assets/screens/14-3.jpg", "Open Citizen Shield for guided help."],
    ],
  },
  16: {
    description:
      "An organization sets up reference materials and a scoring rubric. Users practice a conversation, then review feedback with citations to the source material.",
    slides: [["assets/screens/16-1.jpg", "Local preview of the coaching platform’s entry screen."]],
  },
  8: {
    description:
      "Start a handwriting project from the desktop dashboard, choose the source material and use the writing tools to prepare the output.",
    slides: [["assets/screens/8-1.jpg", "Local dashboard with recent documents and quick actions."]],
  },
  19: {
    description:
      "Browse policy types, compare services and use an account to manage policies or arrange an appointment with an agent.",
    slides: [
      ["assets/screens/19-1.jpg", "The local home page introduces the insurance platform."],
      ["assets/screens/19-2.jpg", "Compare the types of insurance available in the service catalog."],
    ],
  },
  20: {
    description:
      "Choose a category, set a budget and describe what matters most. The model uses those preferences to suggest products. Recommendations require Groq API access.",
    slides: [
      [
        "assets/screens/20-1.jpg",
        "The shopping assistant opens with product categories and a chat prompt.",
      ],
    ],
  },
  42: {
    description:
      "The ambulance dashboard brings active trips and locations into one view. Switch to the history page to review past trips.",
    slides: [
      ["assets/screens/42-1.jpg", "Check the current ambulance dashboard."],
      ["assets/screens/42-2.jpg", "Open the trip history view."],
    ],
  },
  23: {
    description:
      "The app extracts text from a PDF and compares the skills it finds with a job posting to calculate a match score. Use a sample PDF without personal details.",
    slides: [
      ["assets/screens/23-1.jpg", "Choose a sample PDF, paste the job description and select Check Match."],
    ],
  },
  40: {
    description:
      "Explore the safety features and navigation of the web prototype. For a real emergency, contact local emergency services.",
    slides: [["assets/screens/40-1.jpg", "The opening view of the personal safety website."]],
  },
  28: {
    description:
      "The React client sends a message to the FastAPI server, which requests a response from Groq and sends it back to the conversation.",
    slides: [["assets/screens/28-1.jpg", "Local chat interface before the first message."]],
  },
  7: {
    description:
      "The desktop tool supports fitness-for-service assessments. Start an assessment and enter the component and flaw geometry to evaluate a surface crack.",
    slides: [["assets/screens/7-1.jpg", "Local start screen for Pythagoras FFS."]],
  },
  13: {
    description:
      "The solver uses bearing geometry and operating conditions to calculate the oil film and pressure distribution. Compare the output plots to see how these quantities change around the bearing.",
    slides: [
      ["assets/screens/13-1.png", "Analysis outputs in the engineering application."],
      ["assets/screens/13-2.png", "Pressure distribution across the bearing surface."],
      ["assets/screens/13-3.png", "Film thickness around the journal."],
    ],
  },
  10: {
    description:
      "Set the crack dimensions and loading conditions. The calculator applies the API 579-1 equations to produce a stress intensity factor.",
    slides: [
      ["assets/screens/10-1.jpg", "Local calculator with input fields, a computed value and a plot."],
    ],
  },
  11: {
    description:
      "Enter the bearing geometry, lubricant properties and operating conditions. The calculation uses these values to evaluate journal bearing performance.",
    slides: [["assets/screens/11-1.jpg", "Local input panel for the bearing analysis."]],
  },
  12: {
    description:
      "Read the bearing solver specifications, inspect example plots and find the desktop application download.",
    slides: [["assets/screens/12-1.jpg", "Product page for AHBS Professional."]],
  },
  22: {
    description:
      "Explore the track list and the play, pause and navigation controls in the browser player.",
    slides: [["assets/screens/22-1.jpg", "Music player layout and controls."]],
  },
  41: {
    description:
      "Students choose a department from the festival website to look up its events and schedule.",
    slides: [
      ["assets/screens/41-1.jpg", "Local preview of the ANITS festival homepage."],
      ["assets/screens/41-2.jpg", "The computer science department’s event schedule."],
    ],
  },
  45: {
    description:
      "Use the navigation to move between sections of a technology landing page built with HTML and CSS.",
    slides: [["assets/screens/45-1.jpg", "SmartTech landing page."]],
  },
  47: {
    description:
      "Open the individual web exercises to explore the player controls or browse the image gallery layouts.",
    slides: [
      ["assets/screens/47-1.jpg", "Local preview of the player interface from the CodeAlpha exercises."],
    ],
  },
  44: {
    description:
      "Explore the festival overview, then open the computer science page to find department activities.",
    slides: [
      ["assets/screens/44-1.jpg", "The festival home page."],
      ["assets/screens/44-2.jpg", "Computer science festival information."],
    ],
  },
  43: {
    description:
      "Explore the feedback form and its field layout. Use fictional information to try the form.",
    slides: [["assets/screens/43-1.jpg", "The feedback form and its input fields."]],
  },
  46: {
    description:
      "Try the registration fields with sample information and explore how the form groups related inputs.",
    slides: [["assets/screens/46-1.jpg", "Registration form in the browser."]],
  },
  0: {
    description:
      "The homepage introduces my featured work. Browse the archive by category, view project walkthroughs and use the contact form to draft an email.",
    slides: [["assets/screens/0-1.jpg", "The portfolio homepage with links to projects and my résumé."]],
  },
  39: {
    description:
      "Use the page navigation to browse the skills and projects in my earlier HTML and CSS portfolio.",
    slides: [["assets/screens/39-1.jpg", "Opening section of my first portfolio."]],
  },
  32: {
    description:
      "Run a test container to confirm Docker is installed. Launch Python inside a container, exit the interpreter and list the local images.",
    slides: [
      ["assets/screens/32-1.png", "The hello-world container confirms Docker is running."],
      ["assets/screens/32-2.png", "A Python interpreter running inside Docker."],
      ["assets/screens/32-3.png", "Docker lists the images available locally."],
    ],
  },
  36: {
    description:
      "Review the training data, then adjust experience and assessment scores. The regression model estimates a salary based on those inputs. These results come from a local run with the project dataset.",
    slides: [
      ["assets/screens/36-1.jpg", "Explore the dataset and summary statistics."],
      ["assets/screens/36-2.jpg", "Adjust the sliders and run the model to see an estimate."],
    ],
  },
  37: {
    description:
      "The model combines years of experience with test and interview scores to estimate a salary in rupees. The example uses a local build trained on the repository data.",
    slides: [
      ["assets/screens/37-1.jpg", "Set the experience, test and interview values."],
      ["assets/screens/37-2.jpg", "Select Predict Salary to see the estimated amount."],
    ],
  },
  15: {
    description:
      "The scheduling API receives a list of vehicles and a mechanic-hour budget for each depot. A knapsack algorithm selects the combination with the highest impact that fits the available hours.",
    slides: [["assets/screens/15-1.png", "A sample scheduling request and the API response in Postman."]],
  },
  34: {
    description:
      "This exercise follows the Git workflow from initializing a local repository through staging a README, committing it and pushing the branch to GitHub.",
    slides: [],
  },
  3: {
    description:
      "A Salesforce order checks the available stock and calculates the total from quantity and price. Completed purchases update customer loyalty, and cancelling an order restores stock. Campaigns use those customer records for targeted email.",
    slides: [],
  },
  5: {
    description:
      "A loan application passes through Salesforce eligibility checks. Approval rules route it to the right reviewer based on the loan amount. Approved applications generate a repayment schedule.",
    slides: [],
  },
  29: {
    description:
      "This Streamlit project explores the Adult Income dataset. The model uses factors such as education, occupation and hours worked to predict whether annual income exceeds $50,000.",
    slides: [],
  },
  24: {
    description:
      "Jenkins checks out the Java project and compiles Main.java with javac. It runs the compiled class and prints “Hello from Jenkins CI/CD” in the job log.",
    slides: [],
  },
  25: {
    description:
      "The Jenkinsfile walks through checkout, build, test and deployment stages. Each stage writes a message to the job log to demonstrate the sequence without deploying a service.",
    slides: [],
  },
  33: {
    description:
      "The slides follow a Git change from the local working directory to the staging area and commit history. The final step pushes the branch to a remote repository. Open Task-2.pptx in the repository to read the deck.",
    slides: [],
  },
};
