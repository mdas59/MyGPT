import "./sidebar.css";
import { useContext, useEffect, useState } from "react";
import { ChatContext } from "../chatContext.jsx";
import { v1 as uuidv1 } from "uuid";
import axios from "axios";

function Sidebar() {
  // context state values
  const {
    allThreads,
    setAllThreads,
    currThreadId,
    setNewChat,
    setPrompt,
    setReply,
    setCurrThreadId,
    setPrevChats,
    setShowSearch,
  } = useContext(ChatContext);
  // dropdown menu setter
  const [isOpen, setIsOpen] = useState(false);
  const [isIcon, setIcon] = useState("fa-solid fa-angle-right");
  // copllased sidebar
  const [isCollapsed, setIsCollapsed] = useState(false);

  // finding all threads
  const getAllThreads = async () => {
    try {
      const response = await axios.get("http://localhost:8000/api/thread");
      if (response) {
        const threadData = response.data.map((thread) => ({
          threadId: thread.threadId,
          title: thread.title,
        }));
        setAllThreads(threadData);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // whenever our threadId changes we will get all the thraeds
  useEffect(() => {
    getAllThreads();
  }, [currThreadId]);

  // creates a new chat by setting previous messages and user chat box to null with new ID
  const createNewChat = () => {
    setNewChat(true);
    setPrompt("");
    // reinitialize a Reply to null as we don't know the type of reply we will get
    setReply(null);
    setCurrThreadId(uuidv1());
    setPrevChats([]);
  };

  // changing in between threads by resetting the current threadID and previous chats and user chat box to null
  const changeThread = async (newThreadId) => {
    setCurrThreadId(newThreadId);

    try {
      const response = await axios.get(
        `http://localhost:8000/api/thread/${newThreadId}`,
      );
      console.log(response.data);
      setPrevChats(response.data);
      setNewChat(false);
      setReply(null);
    } catch (error) {
      console.log(error);
    }
  };

  // delete a thread with threadID
  const deleteThread = async (threadId) => {
    try {
      const response = await axios.delete(
        `http://localhost:8000/api/thread/${threadId}`,
      );
      console.log(response);

      //updated threads re-render
      setAllThreads((prev) =>
        prev.filter((thread) => thread.threadId !== threadId),
      );

      // if the current chat gets deleted create a new chat
      if (threadId === currThreadId) {
        createNewChat();
      }
    } catch (error) {
      console.log(error);
    }
  };

  // handling dropdown menu
  const handleChatClick = () => {
    if (isOpen) {
      setIcon("fa-solid fa-angle-right");
    } else {
      setIcon("fa-solid fa-chevron-down");
    }
    setIsOpen(!isOpen);
  };

  return (
    <section className={isCollapsed ? "sidebar collapsed" : "sidebar"}>
      {/* to create a new chat */}
      <button className="logoBtn" onClick={() => setIsCollapsed(!isCollapsed)}>
        {!isCollapsed && <h3>MyGPT</h3>}
        <img src="src/assets/logo.png" alt="ai logo" className="logo"></img>
      </button>

      <ul className="sidebar-menu">
        <li onClick={createNewChat}>
          <i className="fa-solid fa-pen-to-square"></i> &nbsp;
          {!isCollapsed && <span>New chat</span>}
        </li>

        <li onClick={() => setShowSearch(true)}>
          <i className="fa-solid fa-magnifying-glass"></i> &nbsp;
          {!isCollapsed && <span>Search chats</span>}
        </li>
      </ul>

      {!isCollapsed && (
        <>
          {/* display the chat histiry with all the threads' title */}
          <span className="dropdown" onClick={handleChatClick}>
            <h5>Recents</h5> <i className={isIcon}></i>
          </span>
          {isOpen && (
            <ul className="chat-history">
              {allThreads?.map((thread, idx) => (
                <li
                  key={idx}
                  onClick={(e) => changeThread(thread.threadId)}
                  className={
                    thread.threadId === currThreadId ? "highlighted" : " "
                  }
                >
                  <span>{thread.title}</span>
                  <i
                    className="fa-solid fa-trash"
                    onClick={(e) => {
                      e.stopPropagation(); //stops event bubbling
                      deleteThread(thread.threadId);
                    }}
                  ></i>
                </li>
              ))}
            </ul>
          )}
          <div className="sign">
            <p>by &reg;madhusreedas009 &hearts;</p>
          </div>
        </>
      )}
    </section>
  );
}

export default Sidebar;
