import {PresentationData} from './aiService';
import {generateAndDownloadPPTX} from '../utils/jsonToPPT';
export function downloadPresentation(data:PresentationData):void{
  if (data.length===0){
    console.warn('Cannot download empty presentation.');
    return;
  }
  generateAndDownloadPPTX(data);
}