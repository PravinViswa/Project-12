import PptxGenJS from 'pptxgenjs';
import {Slide} from '../services/aiService';

export function generateAndDownloadPPTX(slideData:Slide[]):void{
  let pptx=new PptxGenJS();
  pptx.layout='LAYOUT_WIDE';
  slideData.forEach((slideContent,index)=>{
    //Add a new slide
    let slide=pptx.addSlide();
    slide.background={color:'F1F1F1'};

    //Set the slide title
    slide.addText(
      slideContent.title||`Slide ${index+1}`,
      {
        x:0.5,y:0.5,w:9.0,h:0.7,
        fontSize:32,bold:true,color:'000000',
        align:'center',
        underline:index===0?{style:'sng'}:undefined 
      }
    );

    if(slideContent.content&&Array.isArray(slideContent.content)){
      const contentText=slideContent.content.map(point=>`•${point}`).join('\n\n');
      
      slide.addText(
        contentText,
        {
          x:0.75,y:1.5,w:8.5,h:5.0,
          fontSize:18,color:'333333',
          bullet:false,
          align:'left'
        }
      );
    }
  });

  //Save the presentation
  pptx.writeFile({fileName:'AI_Generated_Presentation.pptx'});
}