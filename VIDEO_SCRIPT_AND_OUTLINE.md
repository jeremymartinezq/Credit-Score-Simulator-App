# Smart Credit Score Simulator - Video Presentation Script & Outline

**Duration:** 7-10 minutes  
**Format:** Screen recording + voiceover + slide presentation  
**Team:** [Your Team Names]  
**Date:** November 29, 2025

---

## Video Structure Overview

**Total Duration:** ~9 minutes

| Section | Duration | Content |
|---------|----------|---------|
| Introduction | 0:30 | Project overview, team intro |
| Slide Presentation | 2:00 | Key topics overview |
| Code Walkthrough | 2:30 | Backend + Frontend |
| Live Demonstration | 3:30 | Working system demo |
| Conclusion | 0:30 | Summary, future work |

---

## SECTION 1: Introduction (0:00 - 0:30)

### Video: Opening slide + team members

**[Speaker 1]**

"Hello! Welcome to our final project presentation for the FinTech course. We are [Team Name], and today we're excited to present the **Smart Credit Score Simulator**—an interactive web application designed to help users understand how their financial decisions affect their credit scores.

Our team consists of [Name 1], [Name 2], [Name 3], and [Name 4]. We've been working on this project for [duration], and we're proud to demonstrate what we've built.

This presentation will cover four main areas: an overview of our project through slides, a walkthrough of our code architecture, a live demonstration of the working system, and our conclusions about what we learned and where this project could go next. Let's get started!"

---

## SECTION 2: Slide Presentation (0:30 - 2:30)

### Video: Screen recording of slides with voiceover

### Slide 1-3: Problem & Solution (0:30 - 1:00)

**[Speaker 2]**

"First, let's talk about **why we built this**. Credit scores are fundamental to financial life in America—they affect mortgage rates, loan approvals, rental applications, and even job opportunities. Yet, studies show that 78% of Americans don't fully understand how credit scores work.

Poor credit knowledge costs people thousands of dollars. Someone with a credit score of 620 versus 760 could pay over $100,000 more in mortgage interest over 30 years. The problem is that learning about credit through real-world mistakes is incredibly expensive.

That's where our **Smart Credit Score Simulator** comes in. We provide a risk-free environment where users can experiment with different financial scenarios, see immediate results, and learn credit concepts interactively. Think of it as a flight simulator, but for your financial life."

### Slide 4-5: Technology & Architecture (1:00 - 1:30)

**[Speaker 3]**

"Let's talk about **how we built this**. We used a modern full-stack architecture with industry-standard technologies.

On the frontend, we built a React 18 application using Vite for fast development. We styled it with Tailwind CSS for a beautiful, responsive design. For data visualization, we used Chart.js to create interactive credit score gauges and projection charts. State management is handled by Zustand, a lightweight alternative to Redux.

On the backend, we used FastAPI—a modern Python framework that's incredibly fast and includes automatic API documentation. For data persistence, we chose PostgreSQL with SQLAlchemy as our ORM. Authentication is handled with JWT tokens, and passwords are securely hashed using bcrypt.

The architecture is straightforward: the React frontend communicates with the FastAPI backend through REST API endpoints, all secured with JWT authentication. The backend processes credit simulations using our custom algorithm and stores results in PostgreSQL."

### Slide 6-7: Credit Algorithm & Features (1:30 - 2:30)

**[Speaker 4]**

"The heart of our application is the **credit scoring algorithm**. We researched FICO's methodology and implemented a weighted model based on the five key factors that affect credit scores:

- Payment History at 35%—the most important factor
- Credit Utilization at 30%—how much credit you're using
- Credit History Length at 15%—older accounts are better
- New Credit Inquiries at 10%—too many applications hurt
- Credit Mix at 10%—variety of credit types

Users can adjust all five factors using interactive sliders and simulate three major financial actions: missing a payment, which can drop your score by 60-100 points; paying off debt, which can boost your score by up to 50 points; and opening a new credit card, which has a temporary negative impact of 5-15 points.

The simulator generates a realistic 12-month projection showing how your score would evolve over time, along with AI-style personalized insights that explain the changes and provide actionable recommendations."

---

## SECTION 3: Code Walkthrough (2:30 - 5:00)

### Video: VS Code or IDE screen recording

### Backend Code (2:30 - 3:45)

**[Speaker 1 - Navigate to backend folder]**

"Now let's dive into the code. I'll start with the **backend architecture**.

[Show file structure in VS Code]

Our backend is organized into several key modules:

**[Open `main.py`]**

This is our FastAPI application entry point. Here we configure CORS to allow our frontend to communicate with the backend, set up the database connection, and include all our API routers. You can see we have routers for authentication, user profiles, and simulations.

**[Open `models.py`]**

These are our SQLAlchemy database models. We have two main models: User and Simulation. The User model stores authentication information—email, hashed password, and creation timestamp. The Simulation model stores all the parameters of a simulation along with the results. Notice the foreign key relationship linking simulations to users.

**[Open `credit_model.py` - scroll to simulate_credit_score function]**

This is the core of our application—the credit simulation engine. Let me walk through the logic:

[Scroll through the function]

We start by defining the industry-standard weight distribution. Then we process any major actions—if the user missed a payment, we apply a penalty of 60-100 points depending on their payment history. If they paid off debt, we calculate a boost based on their utilization rate.

[Scroll to factor calculations]

Next, we calculate impacts from each of the five credit factors. For example, utilization has a non-linear penalty—anything over 30% starts hurting significantly. Payment history has the biggest weight at 35%, so even small decreases have large impacts.

[Scroll to timeline generation]

Finally, we generate a 12-month projection. If the user missed a payment, we model a gradual recovery over 24 months. If they have good habits, we project steady growth of 2 points per month.

**[Open `routers/simulate.py`]**

This router handles simulation requests. When a user clicks 'Run Simulation,' this endpoint is called. We validate the JWT token to identify the user, validate all input parameters using Pydantic, call our credit_model function to calculate results, save the simulation to the database, and return the results to the frontend."

### Frontend Code (3:45 - 5:00)

**[Speaker 2 - Navigate to frontend folder]**

"Now let's look at the **frontend architecture**.

[Show folder structure]

Our React application is organized into pages, components, stores, and services.

**[Open `src/pages/Dashboard.jsx`]**

This is the main dashboard page. At the top, we're using Zustand hooks to access our simulation state—current score, results, parameters, and actions.

[Scroll through the component]

The dashboard is composed of several key components:
- CreditScoreGauge shows the current or projected score
- ProjectionChart displays the 12-month timeline
- CreditFactors renders the five interactive sliders
- ActionButtons provides the three financial action toggles
- InsightsPanel shows the AI-generated advice
- SimulationHistory displays past simulations

When the user clicks 'Run Simulation,' we call the handleRunSimulation function, which triggers the Zustand store action, which in turn calls our API.

**[Open `src/store/useSimulationStore.js`]**

This is our Zustand store for simulation state. It manages all the credit parameters—current score, utilization, payment history, account age, and inquiries—as well as the action flags.

[Scroll to runSimulation function]

Here's the runSimulation action. We gather all the current state, make an API call using Axios to our FastAPI backend, handle any errors, and update the state with the results. This triggers a re-render of all components that depend on this data.

**[Open `src/components/Dashboard/CreditScoreGauge.jsx`]**

This component uses Chart.js to render the credit score gauge. We configure it as a doughnut chart with a custom range from 300 to 850, color-coded by credit score rating—red for poor, yellow for fair, purple for good, blue for very good, and green for exceptional.

[Show the chart configuration]

The gauge updates smoothly whenever the score changes thanks to Chart.js's built-in animations."

---

## SECTION 4: Live Demonstration (5:00 - 8:30)

### Video: Screen recording of application in browser

### Registration & Login (5:00 - 5:30)

**[Speaker 3 - Navigate to http://localhost:5173]**

"Now let's see the application in action. I'll start by registering a new user.

[Click 'Register' button]

Here's our registration page. It has a clean, modern design with our navy blue color scheme. I'll enter an email and password.

[Fill in: test@example.com, password123456]

Notice the password requirements are clearly stated—minimum 6 characters. Let me click 'Register.'

[Click Register]

Excellent! We're automatically logged in and redirected to the dashboard. This happens because the backend generates a JWT token upon registration, which is stored in localStorage and used for all subsequent API requests."

### Dashboard Overview (5:30 - 6:15)

**[Speaker 3 - Scroll through dashboard]**

"Here's the main dashboard. At the top, we have a header explaining the simulator's purpose. On the left side, we see our credit factor sliders and action buttons. In the center, there's the credit score gauge showing a default score of 700, which is considered 'Good.'

Below that is the 12-month projection chart—since we haven't run a simulation yet, it shows a flat line at 700. On the right, we'll see insights appear after running simulations.

Let me scroll down to show the educational footer. This explains each credit factor and its weight, providing context for users who are new to credit concepts."

### Running Simulations (6:15 - 7:30)

**[Speaker 4 - Interact with dashboard]**

"Now let's run some simulations to see how different scenarios affect credit scores.

**Scenario 1: High Utilization**

[Adjust sliders]

Let me set a common problem scenario—high credit utilization. I'll move the utilization slider up to 80%. Notice the real-time feedback turns red and says 'Poor' because this is well above the recommended 30% threshold.

I'll keep payment history at 100%, set account age to 5 years, and leave inquiries at 1.

[Click 'Run Simulation']

Watch what happens when I click 'Run Simulation.'

[Wait for results]

The score dropped from 700 to 642—a 58-point decrease! The gauge animates to the new score and changes color to yellow because we're now in the 'Fair' range.

Looking at the projection chart, you can see the score would gradually improve over the next 12 months if we maintained good habits. The chart projects we'd reach about 665 in a year.

The insights panel explains why: 'Reducing utilization from 80% to 30% could raise your score by approximately 38 points.' This is specific, actionable advice.

**Scenario 2: Missed Payment**

[Reset parameters with the reset button]

Now let's simulate a more serious scenario—missing a payment. I'll reset the parameters first.

[Click reset, then adjust]

I'll keep score at 700, set utilization to a good 20%, payment history at 95%, and toggle on 'Miss a Payment.'

[Click 'Miss a Payment' button to turn it green]

See how the button turns green to indicate it's active?

[Click 'Run Simulation']

Now watch this...

[Wait for results]

Ouch! The score dropped from 700 to 625—a massive 75-point decrease! Payment history is the most important factor at 35%, so missing a payment has severe consequences.

The projection chart now shows a gradual recovery curve. It will take about 18-24 months to fully recover, assuming perfect payment history going forward.

The insights say: 'Missing a payment caused a 75-point drop. It may take 12-24 months to fully recover with perfect payment history.' This teaches users the long-term impact of late payments.

**Scenario 3: Paying Off Debt**

[Reset and adjust]

Let me show a positive scenario. I'll reset, set utilization high at 70%, toggle 'Pay Off Debt,' and run the simulation.

[Adjust sliders, toggle 'Pay Off Debt', click simulate]

[Wait for results]

Great news! The score increased by 42 points, from 700 to 742, moving us into the 'Very Good' range. The projection chart shows continued steady growth if we maintain low utilization.

The insights say: 'Paying down debt and reducing utilization to under 30% could increase your score by 42 points!' This demonstrates the power of reducing credit utilization."

### Additional Features (7:30 - 8:30)

**[Speaker 4 - Continue demo]**

"Let me quickly show some additional features we built beyond the MVP requirements.

**Simulation History**

[Scroll to simulation history section]

Here at the bottom of the dashboard, you can see all three simulations we just ran, displayed as cards with all the parameters and results. Users can review past scenarios to compare outcomes.

**Achievements**

[Click achievements panel icon]

We implemented a gamification system with achievement badges. I just earned 'First Simulation' and 'Credit Explorer' for running multiple simulations. This encourages users to engage more with the tool.

**Comparison View**

[Click 'View Before & After Comparison' button]

This comparison view shows a side-by-side comparison of the before and after scores, making it easy to visualize the impact of changes.

**Export & Share**

[Click Export button]

Users can export their simulation results as a PDF report or image, and even share their results on social media with custom cards.

**Dark Mode**

[Click theme toggle]

We also built dark mode support for users who prefer it. See how the entire interface seamlessly transitions?

**Mobile Responsive**

[Resize browser window to mobile size or show on phone]

The entire application is fully responsive. On mobile, the layout adapts with a bottom sheet for navigation and touch-optimized controls."

---

## SECTION 5: Conclusion (8:30 - 9:00)

### Video: Return to slides, show final slides

**[Speaker 1]**

"To wrap up, let's summarize what we've accomplished.

We successfully built a **production-ready FinTech application** that:
- Delivers real educational value through interactive simulations
- Implements industry-standard technologies and best practices
- Exceeds our original proposal with additional features like gamification, export capabilities, and PWA support
- Demonstrates professional-quality code, comprehensive documentation, and beautiful UI design

**Key learnings** from this project include mastering full-stack development with modern tools, understanding the importance of user-centered design in educational software, and experiencing effective team collaboration in a distributed environment.

**Future enhancements** we'd pursue with more time include:
- Integration with real credit data through Plaid API
- Native mobile apps for iOS and Android
- AI chatbot for answering credit questions
- Credit card recommendation engine
- Expansion into other financial literacy tools like budgeting and debt management

We believe this simulator has the potential to help thousands of people make better financial decisions, avoid costly mistakes, and build stronger financial futures. Credit literacy is a critical life skill, and we're proud to have created a tool that makes this knowledge accessible and engaging.

Thank you for watching our presentation! We're happy to answer any questions."

---

## Recording Setup & Tips

### Equipment Needed
- **Screen Recording Software**: OBS Studio, Camtasia, or Loom
- **Microphone**: USB microphone or good quality headset
- **Editing Software**: DaVinci Resolve (free), iMovie, or Adobe Premiere

### Recording Tips

**Before Recording:**
1. ✅ Close unnecessary browser tabs and applications
2. ✅ Clear browser cache and cookies
3. ✅ Ensure backend and frontend servers are running
4. ✅ Have a test account already registered or clear database
5. ✅ Set browser zoom to 100%
6. ✅ Hide desktop clutter and personal information
7. ✅ Test microphone levels
8. ✅ Practice the demo flow 2-3 times

**During Recording:**
1. ✅ Speak clearly and at a moderate pace
2. ✅ Pause briefly between sections
3. ✅ Use mouse highlighting if available
4. ✅ Slow down mouse movements for clarity
5. ✅ If you make a mistake, pause and restart that section
6. ✅ Keep energy and enthusiasm in your voice

**After Recording:**
1. ✅ Trim dead space at beginning and end
2. ✅ Add title slide and credits
3. ✅ Normalize audio levels
4. ✅ Add smooth transitions between sections
5. ✅ Include on-screen text annotations for key points
6. ✅ Export in 1080p MP4 format
7. ✅ Test the final video before submission

### Video Structure Recommendations

**Option 1: Single Continuous Recording**
- Record the entire presentation in one take
- Requires more practice but feels more natural
- Easier to maintain consistent energy

**Option 2: Section-by-Section Recording**
- Record each section separately
- Allows for retakes and perfection
- Edit together with transitions
- Recommended approach for teams

**Option 3: Picture-in-Picture**
- Show speaker webcam in corner during slides
- Screen recording during code and demo
- More engaging and personal
- Requires video editing skills

### File Submission

**Video File:**
- Format: MP4 (H.264 codec)
- Resolution: 1920x1080 (1080p)
- Frame Rate: 30 fps
- Max Size: <500MB (compress if needed)

**Alternative: YouTube Upload**
- Upload to YouTube as **Unlisted** (not private)
- Include in submission: YouTube link
- Benefits: No file size limits, easy sharing, higher quality

---

## Speaker Assignments (Customize for Your Team)

**Speaker 1:** [Name]
- Introduction (0:00-0:30)
- Backend code walkthrough (2:30-3:45)
- Conclusion (8:30-9:00)

**Speaker 2:** [Name]
- Problem & Solution slides (0:30-1:00)
- Frontend code walkthrough (3:45-5:00)

**Speaker 3:** [Name]
- Technology & Architecture slides (1:00-1:30)
- Registration & Dashboard overview (5:00-6:15)

**Speaker 4:** [Name]
- Algorithm & Features slides (1:30-2:30)
- Running simulations & features demo (6:15-8:30)

---

## Quick Reference: Demo Flow Checklist

**✅ Pre-Demo Setup:**
- [ ] Servers running (backend port 8000, frontend port 5173)
- [ ] Database cleared or test account ready
- [ ] Browser at 100% zoom
- [ ] OBS/recording software ready
- [ ] Microphone tested

**✅ Demo Sections:**
1. [ ] Show registration page and register user
2. [ ] Navigate to dashboard
3. [ ] Explain dashboard layout
4. [ ] Run simulation 1: High utilization
5. [ ] Show results: score drop, projection, insights
6. [ ] Run simulation 2: Missed payment
7. [ ] Show severe impact and recovery curve
8. [ ] Run simulation 3: Pay off debt
9. [ ] Show positive impact
10. [ ] Show simulation history
11. [ ] Demo achievements panel
12. [ ] Show comparison view
13. [ ] Demo export feature
14. [ ] Toggle dark mode
15. [ ] Show mobile responsive (resize or phone)

**✅ Post-Demo:**
- [ ] Review video for errors
- [ ] Add title slides and credits
- [ ] Normalize audio
- [ ] Export final video
- [ ] Upload to YouTube (unlisted) or file
- [ ] Test playback
- [ ] Submit on time!

---

## Sample Time Markers for Editing

Use these markers when reviewing your submission requirements:

**0:30-2:00** - Slide Presentation (Introduction, Methodology, Results overview)

**2:00-5:00** - Code Walkthrough
- Backend: credit_model.py, routers, database models
- Frontend: Dashboard.jsx, components, state management

**5:00-8:30** - Demonstration of Working System
- User authentication
- Interactive dashboard
- Multiple simulations
- Visualizations and insights
- History tracking
- Advanced features

---

## Tips for a Great Presentation

**DO:**
✅ Practice multiple times before recording
✅ Speak with enthusiasm and energy
✅ Explain WHY, not just WHAT
✅ Highlight unique features and achievements
✅ Show the application actually working (not just slides)
✅ Demonstrate multiple scenarios
✅ Acknowledge challenges and solutions
✅ Keep within time limit (7-10 minutes)

**DON'T:**
❌ Read directly from slides word-for-word
❌ Speak too fast (rushing through)
❌ Show personal information or passwords
❌ Spend too long on any one section
❌ Skip the code walkthrough
❌ Forget to demonstrate the working system
❌ Go significantly over time limit
❌ Submit without testing the video

---

**END OF VIDEO SCRIPT**

*Good luck with your recording!*

**Remember:** The goal is to clearly demonstrate:
1. What you built
2. How you built it
3. That it actually works
4. What you learned

Your enthusiasm and understanding of the project will shine through!

