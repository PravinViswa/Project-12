import React from 'react';

export interface Message{
  role:'user'|'ai';
  text:string;
}

const ChatMessage:React.FC<{message:Message}>=({message})=>{
  const isUser=message.role==='user';
  
  const style:React.CSSProperties={
    margin:'10px 0',
    padding:'10px',
    borderRadius:'10px',
    maxWidth:'80%',
    backgroundColor:isUser?'#dcf8c6':'#f0f0f0',
    alignSelf:isUser?'flex-end':'flex-start',
    wordBreak:'break-word',
    whiteSpace:'pre-wrap',
    boxShadow:'0 1px 1px rgba(0,0,0,0.05)',
  };

  return(
    <div style={{display:'flex',justifyContent:isUser?'flex-end':'flex-start',width:'100%'}}>
      <div style={style}>
        <strong>{isUser?'You':'AI'}</strong>:{message.text}
      </div>
    </div>
  );
};

export default ChatMessage;