import axios from 'axios';
export interface Slide{
  title:string;
  content:string[];
}

export type PresentationData=Slide[];
const delay=(ms:number)=>new Promise(resolve=>setTimeout(resolve,ms));

export async function generateOrEditPresentation(
  prompt:string,
  currentPresentationData:PresentationData
): Promise<PresentationData>{
  const currentPresentationJson=JSON.stringify(currentPresentationData);
  const MAX_RETRIES=3;
  const RETRY_DELAY_MS=10000; 

  for (let attempt=1;attempt<=MAX_RETRIES;attempt++){
    try{
      const response=await axios.post('/api/generate-ppt',{
        prompt,
        currentPresentationJson,
      });

      return response.data as PresentationData;

    }catch(error){
      if(axios.isAxiosError(error)&&error.response){
        const statusCode=error.response.status;
        const apiResponse=error.response.data;
        
        if(statusCode===500&&apiResponse?.error?.code===429&&attempt<MAX_RETRIES){
          console.warn(`Quota exceeded (429). Retrying in ${RETRY_DELAY_MS / 1000}s... (Attempt ${attempt}/${MAX_RETRIES})`);
          await delay(RETRY_DELAY_MS);
          continue;
        }
        const errorMessage=apiResponse?.error?.message||apiResponse?.error||'Unknown API error.';
        throw new Error(`AI Service Error:${errorMessage}`);
      }

      throw new Error('Network or unexpected error while communicating with the AI service.');
    }
  }

  throw new Error('AI Service failed after multiple retries due to persistent Quota Exceeded error. Please wait and try later.');
}