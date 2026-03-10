import { useState } from "react"; 
import { Webchat, Fab } from "@botpress/webchat"; 

export default function BotpressChat() { 
  const [open, setOpen] = useState(false); 

  return ( 
    <> 
      {/* Webchat component – replace $YOUR_CLIENT_ID$ with the value from step 2 */} 
      <Webchat 
        clientId="6d5513f5-6583-4cd2-903b-af35bd7d6ff8" 
        style={{ 
          width: "400px", 
          height: "600px", 
          display: open ? "flex" : "none", 
          position: "fixed", 
          bottom: "90px", 
          right: "20px", 
        }} 
      /> 

      {/* Optional floating button to toggle the chat */} 
      <Fab 
        onClick={() => setOpen((prev) => !prev)} 
        style={{ 
          position: "fixed", 
          bottom: "20px", 
          right: "20px", 
          width: "64px", 
          height: "64px", 
        }} 
      /> 
    </> 
  ); 
} 
