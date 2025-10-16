# Frontend Challenge Submission

**Candidate Name:** Madhumitha Anbazhagan
**Date:** 16-10-2025
**Time Spent:** 6 hours

---

## ✅ Completed Features

Mark which features you completed:

### Core Features
- [*] Day View calendar (time slots 8 AM - 6 PM)
- [*] Week View calendar (7-day grid)
- [*] Doctor selector dropdown
- [*] Appointment rendering with correct positioning
- [*] Color-coding by appointment type
- [*] Service layer implementation
- [*] Custom hooks (headless pattern)
- [*] Component composition

### Bonus Features (if any)
- [ ] Current time indicator
- [ ] Responsive design (mobile-friendly)
- [ ] Empty states
- [ ] Loading states
- [*] Error handling
- [ ] Appointment search/filter
- [ ] Dark mode
- [ ] Accessibility improvements
- [ ] Other: _________________

---

## 🏗️ Architecture Decisions

### Component Structure

Describe your component hierarchy:

```
Example:
ScheduleView (main container)
├── DoctorSelector (doctor dropdown)
├── DayView (day calendar)
│   ├── TimeSlotRow
│   └── AppointmentCard
└── WeekView (week calendar)
    └── AppointmentCard (reused)
```

**Your structure:**
```
SchedulePage (page.tsx)
 └── ScheduleView
      ├── DoctorSelector
      ├── DatePicker (native <input type="date"> inside ScheduleView)
      ├── ViewToggleButtons (Day / Week)
      ├── DayView   ← when view === 'day'
      │     └── AppointmentCard
      └── WeekView  ← when view === 'week'
            └── AppointmentCard

```

**Why did you structure it this way?**
I structured my project so that data fetching, logic, and presentation are clearly separated.
ScheduleView acts as the main controller, useAppointments manages data logic, and DayView/WeekView focus purely on display.
This separation makes the codebase modular, easier to maintain, and scalable

---

### State Management

**What state management approach did you use?**
- [*] useState + useEffect only
- [*] Custom hooks (headless pattern)
- [ ] React Context
- [ ] External library (Redux, Zustand, etc.)
- [ ] Other: _________________

**Why did you choose this approach?**

I used a hook-based state management approach leveraging React’s built-in useState, useMemo, and a custom hook useAppointments.
This pattern keeps my state localized and my business logic separated from the UI.
Since the scheduling state isn’t global, I didn’t use Redux or Context — keeping the architecture simple, performant, and modular

---

### Service Layer

**How did you structure your data access?**

I implemented a service layer architecture using a class-based design — specifically, the AppointmentService class — to abstract all data-related operations away from the UI.This creates a clean separation between business logic, data fetching, and presentation.
**What methods did you implement in AppointmentService?**

- [*] getAppointmentsByDoctor
- [*] getAppointmentsByDoctorAndDate
- [*] getAppointmentsByDoctorAndDateRange
- [*] getPopulatedAppointment
- [*] getAllDoctors
- [ ] Other: _________________

---

### Custom Hooks

**What custom hooks did you create?**

1. `useAppointments` - It encapsulates all the logic for fetching, filtering, and managing appointments — so your components stay clean, focused, and reusable.
2. [Other hooks if any]

**How do they demonstrate the headless pattern?**

[Explain how you separated logic from presentation]

---

## 🎨 UI/UX Decisions

### Calendar Rendering

**How did you generate time slots?**

I generated time slots dynamically using a simple loop that creates 30-minute intervals between 8 AM and 6 PM.
Each slot is represented as an object with start, end, and a formatted label.
This structure makes it easy to reuse the same logic for both DayView and WeekView components, ensuring consistency across different calendar views.
The slots are then used to position appointments accurately along the timeline based on their start and end times
**How did you position appointments in time slots?**

I used absolutely positioned elements within relative containers so overlapping or concurrent appointments can be stacked visually.
**How did you handle overlapping appointments?**

[Your approach to conflicts/overlaps]

---

### Responsive Design

**Is your calendar mobile-friendly?**
- [ ] Yes, fully responsive
- [ ] Partially (some responsive elements)
- [ ] No (desktop only)

**What responsive strategies did you use?**

[Describe - media queries, flexbox, grid, horizontal scroll, etc.]
i used flexbox, grid, horizontal scroll

---

## 🧪 Testing & Quality

### Code Quality

**Did you run these checks?**
- [*] `npm run lint` - No errors
- [*] `npm run type-check` - No TypeScript errors
- [*] `npm run build` - Builds successfully
- [*] Manual testing - All features work

### Testing Approach

**Did you write any tests?**
- [ ] Yes (describe below)
- [*] No (ran out of time)

**If yes, what did you test?**

[List what you tested]

---

## 🤔 Assumptions Made

List any assumptions you made while implementing:

1. [Assumption 1 - e.g., "Assumed all appointments are within doctor's working hours"]
2. [Assumption 2]
3. [etc.]

---

## ⚠️ Known Issues / Limitations

Be honest about any bugs or incomplete features:

1. [Issue 1 - e.g., "Week view doesn't handle overlapping appointments well"]
2. [Issue 2]  In weekview , it only displays the current week appointments, i tried to debug and find out, but i can't find out where the problem lies.
3. [etc.]

---

## 🚀 Future Improvements

What would you add/improve given more time?

1. [Improvement 1 - e.g., "Add virtualization for better performance with many appointments"]
2. [Improvement 2 - e.g., "Implement drag-and-drop rescheduling"]
3. [Improvement 3]
4. [etc.]

---

## 💭 Challenges & Learnings

### Biggest Challenge

What was the most challenging part of this project?

I don't have a knowlwdgw on TypeScript and Hooks. So implementing my knowlwdge from JavaScript to Typrscript was bit difficult. 

### What Did You Learn?

Did you learn anything new while building this?
I learnt a lot about handling Hooks and implementing in a real-world project. And also i was very useful to find where i need to gain more practice.
### What Are You Most Proud Of?

I'm really proud that I implemented Hooks because i dont have a prior knowledge in it. Ofcourse, AI tools helped me but im still proud of it
---

## 🎯 Trade-offs

### Time vs. Features

**Where did you spend most of your time?**

- [*] Architecture/planning
- [ ] Day view implementation
- [*] Week view implementation
- [ ] Styling/polish
- [ ] Refactoring
- [ ] Other: _________________

**What did you prioritize and why?**
I focused on separating business logic from the UI so that the system could easily handle future changes like new views or APIs.
I also emphasized accurate time-based rendering, ensuring that appointments visually aligned with real-world data.
On the UI side, I prioritized clarity and responsiveness using Tailwind CSS, while keeping state management lightweight with custom React hooks for better maintainability
### Technical Trade-offs

**What technical trade-offs did you make?**

Example: "I chose to use a simple array filter for appointments instead of implementing a more efficient data structure because..."

[Your trade-offs]

---

## 📚 Libraries & Tools Used

### Third-Party Libraries
Did you use any additional libraries beyond what was provided?
I used Tailwind/PostCSS 
**Calendar/UI Libraries:**
- [*] react-big-calendar
- [ ] FullCalendar
- [ ] shadcn/ui
- [ ] Radix UI
- [*] Headless UI
- [ ] Other: _________________

**Utility Libraries:**
- [ ] lodash
- [ ] ramda
- [ ] Other: _________________

**Why did you choose these libraries?**

I built the project using Next.js and React as the core framework.
For styling, I used Tailwind CSS to create a clean and responsive interface.
To handle dates efficiently, I used date-fns, and the entire project is written in TypeScript for type safety.
I structured the logic cleanly with a custom hook (useAppointments) and a service layer (appointmentService) to separate UI from business logic
---

### AI Tools & Documentation

**AI Coding Assistants:**
- [*] GitHub Copilot
- [*] ChatGPT
- [ ] Claude
- [ ] Other: _________________

**How did you use AI tools?**

As i mentioned , i dont have a prior knowledge in hooks or TypeScript. In that case, AI tools really hepled me to get understand whats happenning. I used ChatGPT to get the idea of hooks and how should i implement in my project. And for some syntax error, i used GitHub copilot.

[Be honest - we understand AI is a normal part of modern development. What we want to know:
- What tasks did you use AI for? (boilerplate, debugging, architecture advice, etc.)
- How did you validate and understand AI-generated code?
- What did you modify or customize from AI suggestions?]

**Documentation & Resources:**
- [ ] React documentation
- [ ] Next.js documentation
- [*] date-fns documentation
- [*] TypeScript documentation
- [*] Tailwind CSS documentation
- [ ] Library-specific documentation
- [*] Stack Overflow / GitHub Issues
- [ ] Other: _________________

---

## 📝 Additional Notes

Any other comments or information you'd like to share?

[Your notes]

---

## ✨ Screenshots (Optional)

If you'd like, you can add screenshots of your implementation here.
![alt text](image.png)
![alt text](<Screenshot 2025-10-16 132352.png>)
![alt text](<Screenshot 2025-10-16 132419.png>)
![alt text](<Screenshot 2025-10-16 132318.png>)

---

**Thank you for your submission! We'll review it and get back to you soon.**
