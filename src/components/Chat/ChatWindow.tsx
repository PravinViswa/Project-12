import React,{useRef,useEffect} from 'react';
import ChatMessage,{Message} from './ChatMessage';

interface ChatWindowProps{
  messages:Message[];
  isLoading:boolean;
}

const ChatWindow:React.FC<ChatWindowProps>=({messages,isLoading})=>{
  const chatRef=useRef<HTMLDivElement>(null);

  useEffect(()=>{
    if (chatRef.current){
      chatRef.current.scrollTop=chatRef.current.scrollHeight;
    }
  },[messages]);

  const initialMessage:Message={ 
    role:'ai', 
    text:'Hello! I can generate and edit your PowerPoint presentations using Gemini AI. Tell me what you need! (e.g., "Create a 4-slide presentation on quantum computing.")' 
  };

  return(
    <div ref={chatRef} style={styles.chatHistory}>
      <ChatMessage message={initialMessage}/>
      {messages.map((msg,index) =>(
        <ChatMessage key={index} message={msg}/>
      ))}
      {isLoading&&(
        <ChatMessage message={{role:'ai',text:'Generating/Updating presentation...'}}/>
      )}
    </div>
  );
};

export default ChatWindow;

const styles={
    chatHistory:{
        flexGrow:1,
        overflowY:'auto' as 'auto',
        padding:'0 10px',
        display:'flex',
        flexDirection:'column' as 'column',
    }
};