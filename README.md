# MyGPT - AI Chat Application

MyGPT is a full-stack AI-powered chat application inspired by ChatGPT. It supports multi-turn conversations, persistent chat history, markdown rendering, code syntax highlighting, JWT authentication, and dynamic thread management.

The project was mainly built to explore how modern AI chat systems work internally while improving my understanding of frontend architecture, backend APIs, authentication, and database relationships.

---

## Features

* Multi-turn AI conversations
* Persistent chat history
* Create and delete chat threads
* Chat search popup
* Markdown rendering for AI responses
* Code syntax highlighting
* JWT Authentication
* Protected API routes
* Cookie-based authentication
* Sidebar collapse/expand animation
* Responsive chat interface
* Thread-based conversation system

---

## Tech Stack

### Frontend

* React.js
* Context API
* Axios
* React Markdown
* Highlight.js
* CSS3

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcrypt

### AI API

* Groq API
* Llama 3.3 70B Versatile model

---

## Why I Switched from OpenAI API to Groq API

Initially, the project used the OpenAI API. However, I was using the application as a single-turn conversation agent because I wanted to avoid excessive token usage and API costs.

As the project grew, I wanted to support persistent multi-turn conversations where the model could remember previous messages in a thread. This significantly increases token usage.

For financial reasons and experimentation purposes, I switched to the Groq API. Groq offered:

* Extremely fast inference speed
* Generous free usage
* Easy SDK integration
* Strong open-source model support

Working with the Groq API was genuinely fun and helped me better understand how LLM APIs work under the hood.

---

## Security Configurations

* Password hashing using bcrypt
* JWT-based authentication
* HttpOnly cookie authentication
* Protected backend routes using middleware
* CORS configuration with credentials
* Environment variables for API keys and secrets

---

## API & Token Handling

The AI model uses multi-turn conversation history by sending recent thread messages to the LLM API.

To avoid excessive token usage:

* Only the latest messages are sent
* Context history is limited
* Old messages are trimmed before API calls

---

## Project Limitations

* No streaming AI responses yet
* No image upload support
* No mobile optimization for all screen sizes
* No rate limiting yet
* AI memory is limited to recent thread messages
* Search currently works only by thread titles

---

## Challenges I Faced

* Managing multi-turn AI conversation history
* Understanding token/context limitations
* Implementing secure authentication with cookies and JWT
* Designing proper MongoDB relationships
* Handling markdown rendering and code block styling
* Preventing empty AI responses and database validation errors
* Managing frontend state across multiple chat threads

---

## What I Learned

This project helped me learn:

* Full-stack MERN application architecture
* AI API integration
* Authentication and route protection
* Context API state management
* MongoDB schema relationships
* Multi-turn LLM conversation handling
* Cookie-based authentication
* Error handling and debugging
* UI/UX improvements for chat applications

---

## Future Improvements

* Streaming AI responses
* Voice input/output
* Image generation support
* Better mobile responsiveness
* Rate limiting
* Real-time collaboration
* AI model switching
* Conversation summarization

---

## Inspiration

I wanted to understand how modern conversational AI products work beyond simple tutorials. Instead of building only a basic chatbot, I wanted to explore authentication, persistent memory, thread systems, markdown rendering, and real-world frontend/backend interaction.

This project became a great learning experience for both AI integration and full-stack development.
