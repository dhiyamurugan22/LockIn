# AdaptiveLearn: Personalized Programming Language Learning Platform

AdaptiveLearn is an advanced programming language learning platform designed to provide a highly personalized educational experience. The platform adapts the speed, method, and complexity of teaching based on the learner's educational background, technical knowledge, and preferred teaching style—while ensuring the core curriculum remains consistent for everyone.

## 🌟 Key Features

1. **Intelligent Onboarding & Background Analysis**
   - Seamless Google login.
   - Initial questionnaire to gauge academic, technical, and algorithmic background.

2. **Adaptive Learning Paths**
   - **Beginners:** Receive a comprehensive introductory path with concepts connected to their existing academic background.
   - **Experienced Learners:** Take a technical assessment. Scoring above 75% unlocks advanced programming courses, while a lower score safely diverts learners to fundamental algorithm training.

3. **Customizable Teaching Styles**
   - Modify the explanation pace and depth per module:
     - **Level 1:** Easy and Patient Teaching
     - **Level 2:** Moderate Teaching
     - **Level 3:** Advanced Teaching

4. **Interactive Integrated Tools**
   - **Translation Tool:** Instantly translate unfamiliar sentences into a preferred language (including Tanglish/mixed languages).
   - **AI Chat Assistant:** A built-in LLM assistant to clarify concepts, explain code snippets, and assist with debugging in your preferred language.
   - **Personal Notepad:** A categorized note-taking space built right into the platform for jotting down key takeaways.

5. **Gamification & Practice**
   - **Learning Streaks:** Build a consistent learning habit.
   - **Independent Practice Questions:** An independent problem-solving environment where practice doesn't block course progression.

## 🛠️ Technology Stack

- **Framework:** Next.js (React)
- **Styling:** CSS / TailwindCSS
- **Authentication:** NextAuth.js (Google Provider)
- **AI Integration:** LLM integration for the interactive AI Assistant and translations

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or pnpm
- A Google Cloud Console project with OAuth 2.0 Client IDs for NextAuth.

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd learning-platform
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   Create a `.env.local` file in the root directory and add the following:
   ```env
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your_generated_secret
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## 📝 Project Structure

- `src/app/page.tsx`: Main routing and dashboard engine.
- `src/components/BackgroundAnalysis.tsx`: Onboarding and analysis module.
- `src/components/TechnicalAssessment.tsx`: Algorithmic screening quiz.
- `src/components/CourseLibrary.tsx`: Module-based course navigation and teaching style selector.
- `src/components/PracticeQuestions.tsx`: Independent problem-solving section.
- `src/components/AIChatAssistant.tsx`: Floating AI chat widget.
- `src/components/TranslationTool.tsx`: Floating translation widget.
- `src/components/PersonalNotepad.tsx`: Floating note-taking widget.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📜 License

This project is licensed under the MIT License.
