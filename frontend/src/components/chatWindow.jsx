import "./chatWindow.css";
import UserChat from "./userChat.jsx";
import { ChatContext } from "../chatContext.jsx";
import { useContext, useState, useEffect } from "react";
import { ScaleLoader } from "react-spinners";
import axios from "axios";

function ChatWindow() {
  // from context
  const {
    setAuth,
    prompt,
    setPrompt,
    reply,
    setReply,
    currThreadId,
    setCurrThreadId,
    setPrevChats,
    setNewChat,
    allThreads,
    showSearch,
    setShowSearch,
  } = useContext(ChatContext);
  //    waiting time for assistant reply
  const [loading, setLoading] = useState(false);
  // dropdown menu setter
  const [isOpen, setIsOpen] = useState(false);
  // search box input
  const [searchText, setSearchText] = useState("");

  // get assistant reply
  const getReply = async () => {
    if (!prompt.trim() || loading) return;
    setLoading(true);
    setNewChat(false);

    console.log("message ", prompt, " threadId ", currThreadId);

    try {
      const response = await axios.post("http://localhost:8000/api/chat", {
        message: prompt,
        threadId: currThreadId,
      });
      console.log(response);
      setReply(response.data.reply);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  //append the new chat to prevChats messages
  useEffect(() => {
    if (prompt && reply) {
      setPrevChats((prevChats) => [
        ...prevChats,
        {
          role: "user",
          content: prompt,
        },
        {
          role: "assistant",
          content: reply,
        },
      ]);
    }
    //  empties the user input
    setPrompt("");
  }, [reply]);

  // handle logout with authentication check
  const handleLogout = async () => {
    await axios.post("http://localhost:8000/api/logout", {});

    setAuth(false);
  };

  // handling dropdown menu
  const handleUserClick = () => {
    setIsOpen(!isOpen);
  };

  // shows the results from all the threads which matche with the search box input
  const filteredThreads =
    allThreads?.filter((thread) =>
      thread.title.toLowerCase().includes(searchText.toLowerCase()),
    ) || [];

  // set the selected thread in search box as current thread
  const openSearchedThread = async (threadId) => {
    try {
      const response = await axios.get(
        `http://localhost:8000/api/thread/${threadId}`,
      );

      setCurrThreadId(threadId);
      setPrevChats(response.data);
      setNewChat(false);
      setReply(null);
      setShowSearch(false);
      setSearchText("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="chatWindow">
      {/* navbar */}
      <div className="navbar">
        {/* title */}
        <span>
          MyGPT <i className="fa-solid fa-chevron-down"></i>
        </span>
        {/* user */}
        <div className="userDiv" onClick={handleUserClick}>
          <span className="userIcon">
            <i className="fa-solid fa-user"></i>
          </span>
        </div>
      </div>
      {/* dropdown settings */}
      {isOpen && (
        <div className="dropDownMenu">
          <div className="dropDownItem">
            <i className="fa-solid fa-gear"></i> Settings
          </div>
          <div className="dropDownItem">
            <i className="fa-solid fa-cloud-arrow-up"></i> Upgrade plan
          </div>
          <div className="dropDownItem" onClick={handleLogout}>
            <i className="fa-solid fa-arrow-right-from-bracket"></i> Log out
          </div>
        </div>
      )}

      {/* search box */}
      {showSearch && (
        <div className="searchOverlay" onClick={() => setShowSearch(false)}>
          <div className="searchModal" onClick={(e) => e.stopPropagation()}>
            <div className="searchHeader">
              <i className="fa-solid fa-magnifying-glass"></i>
              <input
                type="text"
                placeholder="Search chats..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                autoFocus
              />
              <i
                className="fa-solid fa-xmark closeSearch"
                onClick={() => setShowSearch(false)}
              ></i>
            </div>

            <div className="searchResults">
              {filteredThreads.length > 0 ? (
                filteredThreads.map((thread) => (
                  <div
                    className="searchResultItem"
                    key={thread.threadId}
                    onClick={() => openSearchedThread(thread.threadId)}
                  >
                    <i className="fa-regular fa-message"></i>
                    <span>{thread.title}</span>
                  </div>
                ))
              ) : (
                <p className="noResults">No chats found</p>
              )}
            </div>
          </div>
        </div>
      )}
      {/* displaying all the chats of current thread */}
      <UserChat></UserChat>

      {/* animated spinner */}
      <ScaleLoader color="#fff" loading={loading}></ScaleLoader>

      {/* user input box for prompt */}
      <div className="userInput">
        <div className="inputBox">
          <textarea
            placeholder="Ask anything..."
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                getReply();
              }
            }}
          ></textarea>
          <div id="submit" onClick={!loading ? getReply : undefined}>
            <i className="fa-solid fa-paper-plane"></i>
          </div>
        </div>
        <p className="copyInfo">
          MyGPT can make mistakes. Check important info.
        </p>
      </div>
    </div>
  );
}

export default ChatWindow;
