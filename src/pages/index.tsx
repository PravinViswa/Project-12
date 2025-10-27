import React,{useState,useCallback} from 'react';
import ChatWindow from '../components/Chat/ChatWindow';
import ChatInput from '../components/Chat/ChatInput';
import PPTPreview from '../components/PPTPreview/PPTPreview';
import {Message} from '../components/Chat/ChatMessage';
import {PresentationData,generateOrEditPresentation} from '../services/aiService';
import {downloadPresentation} from '../services/pptService';

const HomePage:React.FC=()=>{
  const [messages,setMessages]=useState<Message[]>([]);
  const [presentationData,setPresentationData]=useState<PresentationData>([]);
  const [isLoading,setIsLoading]=useState(false);

  const handleSendPrompt=useCallback(async(prompt:string)=>{
    const userMessage:Message={role:'user',text:prompt};
    setMessages(prev=>[...prev,userMessage]);
    setIsLoading(true);

    try {
      const newPresentationData=await generateOrEditPresentation(
        prompt,
        presentationData
      );
      const isNew=presentationData.length===0;
      setPresentationData(newPresentationData);
      
      const aiResponseText=isNew
        ?`I have successfully created a ${newPresentationData.length}-slide presentation. Review the preview and provide a new prompt to edit it.`
        :`I have updated the presentation based on your request. It now contains ${newPresentationData.length} slides.`;
        
      setMessages(prev=>[...prev,{role:'ai',text:aiResponseText}]);

    }catch (error:any){
      console.error('Chat Error:',error);
      setMessages(prev=>[...prev,{role:'ai',text:`Error:${error.message||'An unexpected error occurred.'}` }]);
    }finally{
      setIsLoading(false);
    }
  },[presentationData]);

  const handleDownload=useCallback(()=>{
    downloadPresentation(presentationData);
  },[presentationData]);

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>AI PPT Generator</h1>
      <p style={styles.subHeader}>Powered by Gemini Reasoning Model & pptxgenjs</p>
      
      <div style={styles.mainContent}>
        
        {/*Chat Column*/}
        <div style={styles.chatColumn}>
          <ChatWindow messages={messages} isLoading={isLoading}/>
          <ChatInput onSend={handleSendPrompt} isLoading={isLoading}/>
        </div>
        
        {/*PPT Preview Column*/}
        <div style={styles.pptColumn}>
          <PPTPreview 
            slides={presentationData} 
            onDownload={handleDownload} 
            isGenerating={isLoading&&presentationData.length===0}
          />
        </div>
      </div>
    </div>
  );
};

export default HomePage;

const styles={
    container:{
        display:'flex',
        flexDirection:'column' as 'column',
        height:'100vh',
        padding:'20px',
        fontFamily:'Arial, sans-serif',
        backgroundColor:'#f5f5f5',
    },
    header:{
        textAlign:'center' as 'center',
        color:'#1a73e8',
        marginBottom:'5px',
    },
    subHeader:{
        textAlign:'center' as 'center',
        color:'#5f6368',
        marginBottom:'20px',
    },
    mainContent:{
        display:'flex',
        flexGrow:1,
        gap:'20px',
        overflow:'hidden',
    },
    chatColumn:{
        flex:1,
        display:'flex',
        flexDirection:'column' as 'column',
        border:'1px solid #ccc',
        borderRadius:'10px',
        overflow:'hidden',
        padding:'10px',
        backgroundColor:'white',
    },
    pptColumn:{
        flex:1,
        border:'1px solid #ccc',
        borderRadius:'10px',
        overflowY:'auto' as 'auto',
        backgroundColor:'#f9f9f9',
        padding:'10px',
    }
};