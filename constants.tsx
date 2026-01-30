
import { Module } from './types';

export const COURSE_MODULES: Module[] = [
  {
    id: 'm1',
    title: 'The Magic of Generative AI',
    description: 'The tectonic shift from traditional computing to probabilistic intelligence.',
    duration: '15 mins',
    category: 'Foundations',
    icon: '✨',
    isLocked: false,
    content: `
      # The New Era of Creation
      Generative AI represents the most significant shift in human-computer interaction since the graphical user interface. For decades, we told computers exactly *how* to do things using rigid code. Today, we tell them *what* we want using natural language.
      
      ### What exactly is Generative AI?
      Generative AI is a subset of Artificial Intelligence that focuses on creating new content—be it text, images, code, audio, or video. While traditional AI was designed to categorize or predict (e.g., "Is this a picture of a cat?"), Generative AI is designed to create (e.g., "Draw me a cat wearing a space suit").
      
      ### The Journey from Turing to Transformers
      To understand where we are, we must look back. The dream started with Alan Turing in the 1950s, but for years, AI was limited by hardware and data. 
      
      1. **Rule-Based Systems:** If-this-then-that logic.
      2. **Machine Learning:** Teaching models to find patterns in data.
      3. **Deep Learning:** Using neural networks inspired by the human brain.
      4. **Generative AI:** The current frontier, powered by "Large Language Models" (LLMs).
      
      ### Why Does it Feel So Human?
      The "magic" comes from the model's ability to understand **semantic meaning**. It doesn't just store words; it stores the relationships between concepts in a multi-dimensional mathematical space. When you say "King" and "Woman," the model's math leads it toward "Queen."
      
      **Key Takeaway:** We are moving from the era of "Information Retrieval" (Google Search) to the era of "Information Synthesis."
    `,
    quiz: [
      {
        id: 'q1-1',
        question: 'What is the fundamental shift Generative AI brings to computing?',
        options: [
          'It makes computers run on solar power',
          'It shifts from telling computers "how" to "what" using natural language',
          'It replaces the need for internet connection',
          'It only works for mathematics'
        ],
        correctAnswer: 1
      },
      {
        id: 'q1-2',
        question: 'Which AI era are we currently in?',
        options: [
          'Rule-Based Systems',
          'The era of Information Retrieval only',
          'Information Synthesis (Generative AI)',
          'Analog computing'
        ],
        correctAnswer: 2
      }
    ]
  },
  {
    id: 'm2',
    title: 'Inside the Brain: How LLMs Work',
    description: 'Demystifying the "black box" through tokens and attention.',
    duration: '25 mins',
    category: 'Technical',
    icon: '🧠',
    isLocked: true,
    content: `
      # Tokens, Weights, and Attention
      How does a machine "speak"? It doesn't actually understand words the way we do. It understands math.
      
      ### 1. The Token: The DNA of Text
      When you input text, the model breaks it down into "tokens." A token is usually a piece of a word. For example, the word "unbelievable" might be split into "un", "believe", and "able". 
      
      - **Why?** Tokens allow the model to handle millions of words by combining a smaller set of pieces. It's more efficient and allows the model to understand the relationship between word roots.
      
      ### 2. The Transformer Architecture
      In 2017, Google researchers published a paper titled "Attention Is All You Need." This introduced the **Transformer**. Unlike older models that read text one word at a time (left to right), Transformers look at the entire sentence simultaneously.
      
      ### 3. The Power of "Attention"
      Imagine the sentence: *"The animal didn't cross the street because it was too tired."*
      
      How does the model know "it" refers to the animal and not the street? It uses an **Attention Mechanism**. It calculates a score for every word in the sentence to determine which words are most relevant to the word "it." This context-awareness is what makes LLMs so coherent.
      
      ### 4. Training: The Massive Reading List
      Models like Gemini are trained on petabytes of data—books, code, articles, and conversations. During training, the model tries to predict the next token billions of times. Every time it gets it wrong, it adjusts its internal "weights" (mathematical knobs).
      
      **Key Takeaway:** An LLM is effectively a giant, multi-dimensional probability map of human knowledge.
    `,
    quiz: [
      {
        id: 'q2-1',
        question: 'What does the "Attention Mechanism" allow an LLM to do?',
        options: [
          'Ignore the user if the prompt is too long',
          'Focus on specific parts of the input to determine context and meaning',
          'Search the internet faster',
          'Check for spelling errors only'
        ],
        correctAnswer: 1
      },
      {
        id: 'q2-2',
        question: 'A "token" is usually...',
        options: [
          'A full paragraph of text',
          'A piece of a word or a common character sequence',
          'A physical coin inside the GPU',
          'A security password'
        ],
        correctAnswer: 1
      }
    ]
  },
  {
    id: 'm3',
    title: 'Mastery of Prompts',
    description: 'The art of precision engineering your AI interactions.',
    duration: '20 mins',
    category: 'Applied',
    icon: '🎨',
    isLocked: true,
    content: `
      # Prompt Engineering: The Steering Wheel
      If the LLM is a powerful engine, the prompt is the steering wheel. To get high-quality results, you need high-quality inputs.
      
      ### The CREATE Framework
      To build a perfect prompt, remember **CREATE**:
      1. **C**haracter: Give the AI a role (e.g., "Act as an expert travel agent").
      2. **R**equest: State the task clearly ("Plan a 3-day trip to Tokyo").
      3. **E**xamples: Provide 1-2 examples of the style you want (Few-shot prompting).
      4. **A**udience: Who is this for? ("Write for a budget-conscious student").
      5. **T**ype of output: Specify the format ("Use a markdown table").
      6. **E**xtra constraints: "Do not include flights."
      
      ### Advanced Strategies
      
      #### Chain-of-Thought (CoT)
      Simply adding the phrase **"Let's think step-by-step"** to your prompt can significantly increase the accuracy of the AI on complex reasoning tasks. It forces the model to layout its logic before giving a final answer.
      
      #### Iterative Refinement
      Never expect the first result to be perfect. Treat the AI like a junior employee. Give feedback: "That's good, but make the tone more professional and add a section on local food."
      
      **Key Takeaway:** The quality of the AI's "thought" is directly proportional to the clarity of your instructions.
    `,
    quiz: [
      {
        id: 'q3-1',
        question: 'What is the benefit of "Chain-of-Thought" prompting?',
        options: [
          'It makes the response shorter',
          'It helps the model solve complex problems by breaking them into logical steps',
          'It saves battery life on your device',
          'It hides the model\'s thought process'
        ],
        correctAnswer: 1
      }
    ]
  },
  {
    id: 'm4',
    title: 'Vibe Coding: Build Your First App',
    description: 'Software development at the speed of thought.',
    duration: '30 mins',
    category: 'Creation',
    icon: '🚀',
    isLocked: true,
    content: `
      # Welcome to the World of Vibe Coding
      "Vibe Coding" is a new term describing the process of building full software applications by simply describing the "vibe" and functionality to an AI. You are no longer writing lines of code; you are architecting experiences.
      
      ### The Workflow
      1. **Conceptualize:** Decide on a simple utility (e.g., a calorie tracker, a habit builder, or a recipe generator).
      2. **The Prompt:** Use your new engineering skills. *"Build a modern, responsive web application for tracking daily water intake. Include a circular progress bar and a log of past days. Use Tailwind CSS for styling."*
      3. **The Environment:** Use platforms designed for this:
         - **Google Gemini:** Ask it to generate the code, then copy it into a site like CodePen.
         - **Loveable:** A specialized platform where you describe the UI, and it instantly builds and hosts it for you.
         - **Replit Agent:** An AI that has its own code editor and can run back-end servers for you.
      
      ### The "First Build" Challenge
      **Your Task:**
      1. Open [Loveable.dev](https://loveable.dev) or [Gemini](https://gemini.google.com).
      2. Ask for a "Simple Personal Task Manager with a glassmorphism design."
      3. Observe how the AI handles the layout, the buttons, and the data logic.
      4. **Refine:** Ask it to "add a feature to categorize tasks as Work, Personal, or Urgent."
      
      **Wait!** You've just created a dynamic software tool in under 5 minutes. This is the future of work.
    `,
    quiz: [
      {
        id: 'q4-1',
        question: 'Which platform is specifically mentioned as being able to build and host apps from a description?',
        options: [
          'Microsoft Word',
          'Loveable',
          'Instagram',
          'Spotify'
        ],
        correctAnswer: 1
      }
    ]
  },
  {
    id: 'm5',
    title: 'The Frontier: AGI & Ethics',
    description: 'Looking toward the horizon of human-level intelligence.',
    duration: '20 mins',
    category: 'Future',
    icon: '🔭',
    isLocked: true,
    content: `
      # Beyond the Hype: The Future of AI
      We are currently in the era of **Narrow AI**—AI that is very good at specific tasks (writing code, generating images). The next step is **AGI (Artificial General Intelligence)**—the point at which a machine can perform any intellectual task a human can.
      
      ### The Responsibility of the User
      As an AI-literate citizen, you must navigate several challenges:
      
      - **Hallucinations:** LLMs are word-guessers, not truth-tellers. They can confidently state falsehoods. Always "Human-in-the-loop" verify critical information.
      - **Bias:** AI is trained on human data, which contains human prejudices. Be critical of the perspectives the AI provides.
      - **The Great Displacement:** AI will change jobs. The key is not to fight the AI, but to become **AI-augmented**. People who use AI will replace people who don't.
      
      ### Congratulations!
      You have traveled from the basics of probability to the doorstep of AGI. You are now equipped with the vocabulary and the tools to thrive in this new landscape. 
      
      **Keep building. Keep prompting. Keep curious.**
    `,
    quiz: [
      {
        id: 'q5-1',
        question: 'What does "Human-in-the-loop" mean in AI ethics?',
        options: [
          'Putting humans inside the computer',
          'Ensuring a human reviews and verifies AI outputs before they are used critically',
          'Connecting all humans via a neural link',
          'Only using AI for human-related tasks'
        ],
        correctAnswer: 1
      }
    ]
  }
];
