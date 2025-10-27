import React from 'react';
import {Slide} from '../../services/aiService';

interface PPTSlideProps{
  slide:Slide;
  index:number;
}

const PPTSlide:React.FC<PPTSlideProps>=({slide,index})=>{
  return (
    <li style={styles.slideItem}>
      <strong>Slide {index+1}:{slide.title}</strong>
      <ul style={styles.contentList}>
        {slide.content.map((point,pIndex)=>(
          <li key={pIndex}>{point}</li>
        ))}
      </ul>
    </li>
  );
};

export default PPTSlide;

const styles={
    slideItem:{
        backgroundColor:'white',
        border:'1px solid #ddd',
        borderRadius:'5px',
        padding:'15px',
        marginBottom:'15px',
        boxShadow:'0 2px 4px rgba(0,0,0,0.05)',
        listStyleType:'none',
    },
    contentList:{
        paddingLeft:'20px',
        marginTop:'10px',
        color:'#333',
        fontSize:'14px',
    },
};