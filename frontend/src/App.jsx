import "./App.css";
import Sidebar from "./components/sidebar.jsx";
import ChatWindow from "./components/chatWindow.jsx";
import UserChat from "./components/userChat.jsx";
import Login from "./components/login.jsx";
import axios from "axios";
import { ChatContext } from "./chatContext.jsx";
import { useState, useEffect } from "react";
import { v1 as uuidv1 } from "uuid";

function App() {
  // stores current user prompt
  const [prompt, setPrompt] = useState("");
  //   stores recent assistant reply
  const [reply, setReply] = useState(null);
  //   stores current threadID being used
  const [currThreadId, setCurrThreadId] = useState(uuidv1());
  //   stores all the chat of current thread
  const [prevChats, setPrevChats] = useState([]);
  //   check if chat is new or not
  const [newChat, setNewChat] = useState(true);
  //   stores all available threadIDs
  const [allThreads, setAllThreads] = useState([]);
  // sets authentication for user
  const [auth, setAuth] = useState(false);
  // waits for server response
  const [loading, setLoading] = useState(true);
  // set search box display
  const [showSearch, setShowSearch] = useState(false);

  const providerStateValues = {
    prompt,
    setPrompt,
    reply,
    setReply,
    currThreadId,
    setCurrThreadId,
    newChat,
    setNewChat,
    prevChats,
    setPrevChats,
    allThreads,
    setAllThreads,
    auth,
    setAuth,
    showSearch,
    setShowSearch,
  };

  // verify user authentication and set auth
  useEffect(() => {
    const verifyUser = async () => {
      try {
        await axios.get("http://localhost:8000/api/verify", {
          withCredentials: true,
        });

        setAuth(true);
      } catch (error) {
        setAuth(false);
      }

      setLoading(false);
    };

    verifyUser();
  }, []);

  if (loading) {
    return <div className="loadingScreen">Loading...</div>;
  }

  // if not authenticated navigate to log In page
  if (!auth) {
    return (
      <ChatContext.Provider value={providerStateValues}>
        <Login />
      </ChatContext.Provider>
    );
  }

  return (
    <div className="app">
      <ChatContext.Provider value={providerStateValues}>
        <Sidebar></Sidebar>
        <ChatWindow></ChatWindow>
      </ChatContext.Provider>
    </div>
  );
}

export default App;
