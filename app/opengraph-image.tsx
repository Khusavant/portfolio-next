import {ImageResponse} from 'next/og';
export const alt='Khusavant Choudhary — AI, with a human in mind.';
export const size={width:1200,height:630};
export const contentType='image/png';
export default function Image(){return new ImageResponse(<div style={{background:'#f8f7f3',width:'100%',height:'100%',display:'flex',flexDirection:'column',padding:'72px 80px',color:'#242723'}}><div style={{display:'flex',justifyContent:'space-between',fontSize:23}}><span>Khusavant Choudhary</span><span style={{color:'#a4492b'}}>THE ENGINEERING NOTEBOOK</span></div><div style={{display:'flex',flexDirection:'column',fontSize:83,lineHeight:1.12,letterSpacing:'-4px',marginTop:70}}><span>A little code.</span><span>A lot of curiosity.</span><span style={{color:'#a4492b'}}>Something useful.</span></div><div style={{display:'flex',fontSize:20,marginTop:38}}>VOICE AGENTS · FULL-STACK AI · COMPUTER VISION</div></div>,size)}
