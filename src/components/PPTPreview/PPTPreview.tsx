import React from 'react';
import {PresentationData} from '../../services/aiService';
import PPTSlide from './PPTSlide';

interface PPTPreviewProps{
  slides:PresentationData;
  onDownload:()=>void;
  isGenerating:boolean;
}

const PPTPreview:React.FC<PPTPreviewProps>=({slides,onDownload,isGenerating})=>{
  
  if(isGenerating){
    return(
      <div style={styles.previewContainer}>
        <h3 style={styles.previewHeader}>PPT Generation In Progress...</h3>
        <p style={{textAlign:'center'}}>Using Gemini to structure the presentation content.</p>
        <div style={styles.loadingSpinner}></div>
      </div>
    );
  }

  if(slides.length===0){
    return(
      <div style={styles.previewContainer}>
        <h3 style={styles.previewHeader}>Start by prompting the AI to create a presentation!</h3>
        <p style={{textAlign:'center',color:'#5f6368'}}>Example: Create a 5-slide presentation on the future of remote work.</p>
      </div>
    );
  }

  return(
    <div style={styles.previewContainer}>
      <h3 style={styles.previewHeader}>Current Presentation Preview ({slides.length} slides)</h3>
      <button
        onClick={onDownload}
        style={styles.downloadButton}
      >
        Download PPTX
      </button>

      <ul style={styles.slideList}>
        {slides.map((slide,index)=>(
          <PPTSlide key={index} slide={slide} index={index}/>
        ))}
      </ul>
    </div>
  );
};

export default PPTPreview;

const styles={
    previewContainer:{
        padding:'20px',
        minHeight:'100%',
    },
    previewHeader:{
        textAlign:'center' as 'center',
        color:'#34a853',
        borderBottom:'2px solid #34a853',
        paddingBottom:'10px',
        marginBottom:'20px',
    },
    downloadButton:{
        display:'block',
        width:'80%',
        margin:'0 auto 20px auto',
        padding:'10px',
        backgroundColor:'#fbbc05',
        color:'black',
        border:'none',
        borderRadius:'5px',
        fontSize:'16px',
        cursor:'pointer',
        fontWeight:'bold' as 'bold',
    },
    slideList:{
        padding:0,
        margin:0,
        listStyleType:'none',
    },
    loadingSpinner:{
        border:'4px solid #f3f3f3',
        borderTop:'4px solid #3498db',
        borderRadius:'50%',
        width:'20px',
        height:'20px',
        animation:'spin 1s linear infinite',
        margin:'20px auto',
    }
};