const walkthroughs = {
  1: {
    description:
      "In my final-year project, a seller lists a parcel and a buyer reviews the documents. Three signatures authorize the transfer, which the ledger records for audit. This local walkthrough uses fictional accounts. The demo cannot transfer real property or money.",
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
  23: {
    description:
      "The app extracts text from a PDF and compares the skills it finds with a job posting to calculate a match score. Use a sample PDF without personal details.",
    slides: [
      ["assets/screens/23-1.jpg", "Choose a sample PDF, paste the job description and select Check Match."],
    ],
  },
  28: {
    description:
      "The React client sends a message to the FastAPI server, which requests a response from Groq and sends it back to the conversation.",
    slides: [["assets/screens/28-1.jpg", "Local chat interface before the first message."]],
  },
  22: {
    description:
      "Explore the track list and the play, pause and navigation controls in the browser player.",
    slides: [["assets/screens/22-1.jpg", "Music player layout and controls."]],
  },
  39: {
    description:
      "Use the page navigation to browse the skills and projects in my earlier HTML and CSS portfolio.",
    slides: [["assets/screens/39-1.jpg", "Opening section of my first portfolio."]],
  },
  37: {
    description:
      "The model combines years of experience with test and interview scores to estimate a salary in rupees. The example uses a local build trained on the repository data.",
    slides: [
      ["assets/screens/37-1.jpg", "Set the experience, test and interview values."],
      ["assets/screens/37-2.jpg", "Select Predict Salary to see the estimated amount."],
    ],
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
};
