# Project-12: AI-Powered PPT Generator Chat

This project is an AI-powered chat application built with **Next.js(Pages Router)** and **TypeScript**. Its core purpose is to generate and dynamically edit PowerPoint presentations (`.pptx`) based on user prompts, leveraging the **Gemini API** for content structuring and **pptxgenjs** for file generation.

## Features

* **Chat Interface:** A clean UI built with React/Next.js for user interaction.
* **AI Content Generation:** Uses the **`gemini-2.5-flash`** model with strict **JSON schema** enforcement to generate structured slide content.
* **Dynamic Editing:** The application sends the current presentation content back to the AI, allowing users to modify existing slides via new prompts.
* **PPTX Generation:** Uses `pptxgenjs` to convert the structured JSON content into a downloadable `.pptx` file.
* **Quota Optimization:** Includes robust retry logic (up to 3 attempts with a 10-second delay) for handling **HTTP 429 Quota Exceeded** errors, ensuring a better experience within the Gemini API free tier limits.
* **Technical Stack:** **TypeScript** is used throughout for enhanced code quality and type safety.

## Project Setup

### 1. Prerequisites

* Node.js (Version **v20.9.0** or higher, required by Next.js 16 and the Google GenAI SDK).
* A Gemini API Key (obtained from Google AI Studio).

### 2. Installation

1.  **Clone the Repository:**
    ```bash
    git clone [YOUR-REPO-URL]
    cd Project-12
    ```

2.  **Install Dependencies:**
    ```bash
    npm install
    ```

### 3. Environment Configuration

Create a file named **`.env.local`** in the project root and add your API key:

Project-12/.env.local
GEMINI_API_KEY=*******************


## Usage Instructions

1.  **Start the Application:**
    ```bash
    npm run dev
    ```

2.  **Access the App:** Open your browser and navigate to `http://localhost:3000`.

3.  **Generate a Presentation:**
    Enter a detailed request in the chat input, for example:
    > "Create a 4-slide presentation on the history and future of electric vehicles."

4.  **View and Edit:**
    * The structured content will appear in the **Presentation Preview** pane.
    * To edit, enter a new prompt, for example:
        > "Update the final slide to focus entirely on solid-state battery technology."

5.  **Download:**
    Click the **Download PPTX** button to generate and save the final file.
