import {GoogleGenAI} from '@google/genai';
import {NextApiRequest, NextApiResponse} from 'next';

interface ApiRequest extends NextApiRequest{
    body:{
        prompt:string;
        currentPresentationJson:string;
    }
}

const ai=new GoogleGenAI({apiKey:process.env.GEMINI_API_KEY});
const MODEL_NAME='gemini-2.5-flash'; 

const pptSchema={
  type:'array',
  items:{
    type:'object',
    properties:{
      title:{
        type:'string',
        description:'The title of the slide.'
      },
      content:{
        type:'array',
        description:'An array of key bullet points or paragraphs for the slide content.',
        items:{
          type:'string'
        }
      }
    },
    required:['title','content']
  }
};

export default async function handler(req: ApiRequest, res: NextApiResponse){
  if (req.method!=='POST'){
    return res.status(405).json({error:'Method Not Allowed'});
  }
  
  try{
    const{prompt,currentPresentationJson}=req.body;

    if(!prompt){
      return res.status(400).json({ error:'Prompt is required'});
    }

    const systemInstruction =`You are an expert PowerPoint presentation generator. Your task is to generate or edit a presentation's content based on the user's prompt. 
    You MUST respond with a single, valid JSON array object that strictly conforms to the provided JSON schema. 
    
    If the user's prompt is for a *new* presentation, generate the full content (e.g.,5-6 slides).
    
    If the user's prompt is for *editing* the presentation (e.g.,"Change the title of slide 3 to X"), analyze the user's request against the 'CURRENT PRESENTATION CONTENT' provided below, and return the *entire, updated* presentation content as a new JSON object. Do not output only the changes.
    
    CURRENT PRESENTATION CONTENT:${currentPresentationJson||'No presentation exists yet.'}
    `;

    const response=await ai.models.generateContent({
        model:MODEL_NAME,
        contents:prompt,
        config:{
            systemInstruction:systemInstruction,
            responseMimeType:'application/json',
            responseSchema:pptSchema,
        }
    });
    const jsonText=response.text!.trim(); 
    const slideData=JSON.parse(jsonText); 

    return res.status(200).json(slideData);

  } catch(error:any){
    console.error('Gemini API Error:',error);
    const details=error.response?.data||{error:'Failed to generate content from AI.',details:error.message||'An unknown error occurred.'};
    return res.status(500).json(details);
  }
}