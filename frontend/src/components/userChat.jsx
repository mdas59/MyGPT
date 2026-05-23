import "./userChat.css";
import React, { useContext, useState, useEffect } from "react";
import { ChatContext } from "../chatContext";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";

function UserChat() {
  // context state values
  const { newChat, prevChats, reply } = useContext(ChatContext);
  // the recent assistant reply
  const [latestReply, setLatestReply] = useState(null);

  // typing effect for assistant latest reply
  useEffect(() => {
    if (reply === null) {
      setLatestReply(null);
      return;
    }

    if (!prevChats?.length) return;

    setLatestReply("");

    // getting the last reply from GPT
    const content = reply.split(" ");

    let idx = 0;
    // using setInterval to print reply word by word and joining them word by word
    const interval = setInterval(() => {
      setLatestReply(content.slice(0, idx + 1).join(" "));

      idx++;
      // when we have exceeded the word limit we clear interval
      if (idx >= content.length) clearInterval(interval);
    }, 40);

    return () => clearInterval(interval);
  }, [reply]);

  return (
    <>
      {newChat && <h2>Where should we begin?</h2>}

      <div className="all-chat">
        {/* to print all the previous chat messages */}
        {prevChats?.map((chat, idx) => {
          const isLastAssistant =
            idx === prevChats.length - 1 && chat.role === "assistant";

          if (isLastAssistant) return null;

          return (
            <div
              className={chat.role === "user" ? "userMsg" : "gptMsg"}
              key={idx}
            >
              {chat.role === "user" ? (
                <p className="userPrompt">{chat.content}</p>
              ) : (
                // getting the formatting and styling for the message content
                <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
                  {chat.content}
                </ReactMarkdown>
              )}
            </div>
          );
        })}

        {/* to print the latest reply from assistant */}
        {prevChats?.length > 0 &&
          prevChats[prevChats.length - 1].role === "assistant" && (
            <div className="gptMsg">
              <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
                {latestReply ?? prevChats[prevChats.length - 1].content}
              </ReactMarkdown>
            </div>
          )}
      </div>
    </>
  );
}

export default UserChat;
