import React,{useState} from 'react';

interface ChatInputProps{
  onSend:(prompt:string)=>void;
  isLoading:boolean;
}

const ChatInput:React.FC<ChatInputProps>=({onSend,isLoading})=>{
  const [prompt,setPrompt]=useState('');

  const handleSubmit=(e:React.FormEvent)=>{
    e.preventDefault();
    if (!prompt.trim()||isLoading) return;
    onSend(prompt.trim());
    setPrompt('');
  };

  return(
    <form onSubmit={handleSubmit} style={styles.inputForm}>
      <input
        type="text"
        value={prompt}
        onChange={(e)=>setPrompt(e.target.value)}
        placeholder={isLoading?'Wait for the AI to finish...':'Type your prompt to generate or edit the presentation...'}
        disabled={isLoading}
        style={styles.inputField}
      />
      <button type="submit" disabled={isLoading} style={styles.sendButton}>
        {isLoading?'Processing...':'Send'}
      </button>
    </form>
  );
};

export default ChatInput;

const styles={
  inputForm:{
    display:'flex',
    padding:'10px 0',
    borderTop:'1px solid #eee',
  },
  inputField:{
    flexGrow:1,
    padding:'10px',
    borderRadius:'20px',
    border:'1px solid #ccc',
    marginRight:'10px',
  },
  sendButton:{
    padding:'10px 20px',
    borderRadius:'20px',
    border:'none',
    backgroundColor:'#1a73e8',
    color:'white',
    cursor:'pointer',
    fontWeight:'bold' as 'bold',
  },
};