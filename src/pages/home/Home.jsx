import React, { useState } from 'react'
import logo from '../../assets/Logo1.svg'
import './home.css'
import { use } from 'react'
import { GoogleGenAI, Modality, } from "@google/genai";
import * as fs from "node:fs";

const Home = () => {
    const [toggle,setToggle] = useState(true)
    const [input,setInput] = useState('')
    const [prompt,setPrompt] = useState('')
    const [promptR,setPromptR] = useState('')
    const [isloading,setIsLoading] = useState(false)
    const [imageUrl,setImageUrl] = useState('')
    const [imageInput,setImageInput] = useState('')
    const [chat,setChat] = useState([])
    const [showResult,setShowResult] = useState(false)

    const downloadImage = (imageBase64, fileName = "generated-image.png") => {
      const link = document.createElement("a");           // Create an invisible <a> tag
      link.href = imageBase64;                            // Set its href to the base64 image
      link.download = fileName;                           // Set the name it should be saved as
      document.body.appendChild(link);                    // Add it temporarily to the page
      link.click();                                       // Simulate a click
      document.body.removeChild(link);                    // Remove it after download starts
    };



    function handleToggle() {
        setToggle(!toggle)
        console.log(toggle)
    }



    /*For image generation*/
    function imageGeneration(params) {
        setIsLoading(true)
        setShowResult(true)

        try {

           /* async function main() {
                const editImage = async () => {
                    if (!imageInput || !prompt) return;
                  
                    setIsLoading(true);
                  
                    const ai = new GoogleGenAI({ apiKey: "AIzaSyC4_j0rAv-PqZjALn5rDrIuzzFGgWDSsDM" });
                  
                    const reader = new FileReader();
                  
                    // Read the file, then run this when done
                    reader.onloadend = async () => {
                      try {
                        const base64Image = reader.result.split(',')[1];
                        console.log("Image Base64:", base64Image);
                  
                        const contents = [
                          { text: prompt },
                          {
                            inlineData: {
                              mimeType: "image/png",
                              data: base64Image,
                            },
                          },
                        ];
                  
                        const response = await ai.models.generateContent({
                          model: "gemini-2.0-flash-preview-image-generation",
                          contents,
                          config: {
                            responseModalities: [Modality.TEXT, Modality.IMAGE],
                          },
                        });
                  
                        let responseText = "";
                        let imageOutput = "";
                  
                        for (const part of response.candidates[0].content.parts) {
                          if (part.text) {
                            console.log("Gemini response:", part.text);
                            responseText += part.text;
                          } else if (part.inlineData) {
                            const base64 = part.inlineData.data;
                            imageOutput = `data:image/png;base64,${base64}`;
                            setImageUrl(imageOutput); // update state
                          }
                        }
                  
                        // ✅ Add to chat history
                        setChat((prev) => [
                          ...prev,
                          {
                            prompt,
                            response: promptR,
                            ...(imageOutput && { image: imageOutput }), // only if image exists
                          },
                        ]);
                  
                        setPrompt(""); // Reset input if needed
                      } catch (error) {
                        console.error("Error generating image:", error);
                      } finally {
                        setIsLoading(false);
                      }
                    };
                  
                    // Trigger file reading
                    reader.readAsDataURL(imageInput); // imageInput must be a File object
                  };

                  editImage()
                  

              /*  const ai = new GoogleGenAI({ apiKey: "AIzaSyC4_j0rAv-PqZjALn5rDrIuzzFGgWDSsDM" });
              
                // Load the image from the local file system
                /*const imagePath = imageInput;
                const imageData = fs.readFileSync(imagePath);
                const base64Image = imageData.toString("base64");
                const reader = new FileReader();

                /*reader.onloadend = () => {};
                const base64Image = reader.result.split(',')[1]; // This is your base64 image
                console.log("Image Base64:", base64Image);
                



              
                // Prepare the content parts
                const contents = [
                  { text: prompt },
                  {
                    inlineData: {
                      mimeType: "image/png",
                      data: base64Image,
                    },
                  },
                ];
              
                // Set responseModalities to include "Image" so the model can generate an image
                const response = await ai.models.generateContent({
                  model: "gemini-2.0-flash-preview-image-generation",
                  contents: contents,
                  config: {
                    responseModalities: [Modality.TEXT, Modality.IMAGE],
                  },
                });
                for (const part of response.candidates[0].content.parts) {
                  // Based on the part type, either show the text or save the image
                  if (part.text) {
                    console.log(part.text);
                  } else if (part.inlineData) {
                    /*const imageData = part.inlineData.data;
                    const buffer = Buffer.from(imageData, "base64");
                    fs.writeFileSync("gemini-native-image.png", buffer);
                    console.log("Image saved as gemini-native-image.png");
                    const base64 = part.inlineData.data;
                    const imgSrc = await `data:image/png;base64,${base64}`;
                    setImageUrl(imgSrc);

                  }
                }
                reader.readAsDataURL(imageInput);
                setChat((prev) =>[...prev,{
                    prompt: prompt,
                    image: imageUrl,
                    response: promptR,
                }])
                
                setIsLoading(false)
                console.log(imageInput)
              }*/
  

        async function main() {

        const ai = new GoogleGenAI({ apiKey: "AIzaSyC4_j0rAv-PqZjALn5rDrIuzzFGgWDSsDM" });

        const contents = [{ text: prompt }];


        // Set responseModalities to include "Image" so the model can generate  an image
        const response = await ai.models.generateContent({
            model: "gemini-2.0-flash-preview-image-generation",
            contents: contents,
            config: {
            responseModalities: [Modality.TEXT, Modality.IMAGE],
            },
        });

        let currentResponse = '';
        let currentImageUrl = '';

        for (const part of response.candidates[0].content.parts) {
            // Based on the part type, either show the text or save the image
            if (part.text) {
            console.log(part.text);
            currentResponse = part.text;
            } else if (part.inlineData) {
           /* const imageData = part.inlineData.data;
            const buffer = Buffer.from(imageData, "base64");
            fs.writeFileSync("gemini-native-image.png", buffer);
            console.log("Image saved as gemini-native-image.png");*/
            const base64 = part.inlineData.data;
            const imgSrc = `data:image/png;base64,${base64}`;
            currentImageUrl = imgSrc;
            }
        }

        setPromptR(currentResponse);
        setImageUrl(currentImageUrl);

        setChat((prev) =>[...prev,{
            prompt: prompt,
            image: currentImageUrl,
            response: currentResponse,
        }])
        
        setIsLoading(false)
        console.log(imageUrl)

       
        }
    
    console.log(main());
    
        } catch (error) {
            console.log(error)
        }

        setPrompt('')
        console.log( imageUrl)
        console.log(chat)

      


       
       
    }
  return (
    <div className={`w-[100vw] h-[100vh] overflow   dark:bg-gray-900 ${toggle ? 'dark' : ''}  `}>
      <div className='sticky top-0 w-full px-5 mb-8 md:mb-8 bg-[] md:h-[4.5rem]  py-[8px] borde-b-[1px] flex items-center justify-between borde-black m-auto    dark:b-gray-700  dark:borde-white '>
        <div className='text-center justify-center'>
            <img src={logo} alt="" className=' w-14 h-14 m-auto ' />

        </div>
        <input id="checkboxInput" type="checkbox" onClick={handleToggle}/>
        <label class="toggleSwitch" for="checkboxInput">
        </label>
        
      </div>
      
      <div  className=' text-center ' >
        {!showResult?(
        <div>
        <div className='text-center mt-24 mb-8'>
            
            <p className=' text-[18px] font-space   dark:text-white '>Hi there!</p>
            <h1 class="text-[40px] md:text-[48px] my-1 font-space font-bold bg-gradient-to-r leading-tight from-pinkie to-[#00c3ff] bg-clip-text text-transparent underline">
                Welcome to Vert Studio
            </h1>
            <p className=' text-[18px] font-space     dark:text-white '>What can i help you design?</p>
        </div>
 
 
 
 
 
 
 
         <div className='gap-5 m-auto w-fit flex md:flex mb-10 '>
 
             <div class=" e-card playing w-[100px] h-[50px] md:w-[300px] md:h-[180px]  ">
                 <div class="image"></div>
                 
                 <div class="wave"></div>
                 <div class="wave"></div>
                 <div class="wave"></div>
                 
 
                 <div className="infotop flex justify-center items-center">
                     <h1 className='text-[12px] md:text-[24px] font-bold font-space text-black dark:text-white md:text-white z-50  '>Text to image</h1>
 
                 </div>
             </div>
 
 
             <div class="w-[100px] h-[50px] md:w-[300px] md:h-[180px] e-card playing">
                 <div class="image"></div>
                 
                 <div class="wave1"></div>
                 <div class="wave1"></div>
                 <div class="wave1"></div>
                 
 
                 <div className="infotop flex justify-center items-center">
                     <h1 className='md:text-[24px] text-[12px] font-bold font-space text-black dark:text-white md:text-white z-50 '>Imagine big</h1>
 
                 </div>
             </div>
 
 
         </div>
         </div>
        ):(
            <div className='h-screen w-[100vw] overflow-y-auto p-2 md:p-4  '>
                {chat.map(item =>(
                    <div className='mb-24 text-left '>
                        <div className=' bg-pinkie px-5 py-2 w-fit max-w-[70%] rounded-lg rounded-br-none mb-10  flex justify-end '><h1 className='text-[16px] font-space text-white  '>{item.prompt}</h1></div>
                        <div className=' grid justify-items-end '>
                            <div className=' bg-[#00c3ff] px-5 py-2 w-fit max-w-[70%] rounded-lg rounded-br-none mb-4  flex justify-end   '><h1 className='text-[16px] font-space text-black  '>{item.response}</h1></div>
                        
                            {item.image && (<img src={item.image} alt="" className='w-[40%] -[500px] object-cover rounded-lg  flex justify-end' />)}
                            <button  onClick={() => downloadImage(item.image, "my-ai-image.png")}className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"><i class="fa-solid fa-download"></i></button>
                        </div>
                        
                        
                    </div>
                ))}

                {isloading && (
                    <div class="flex flex-row gap-2">
                    <div class="animate-pulse bg-gray-300 w-12 h-12 rounded-full"></div>
                    <div class="flex flex-col gap-2">
                        <div class="animate-pulse bg-gray-300 w-28 h-5 rounded-full"></div>
                        <div class="animate-pulse bg-gray-300 w-36 h-5 rounded-full"></div>
                    </div>
                    </div>
                
                )}

                
                
            </div>

        )}
       









        <div className='m-auto text-center flex justify-center fixed bottom-0 left-[50%] translate-x-[-50%] '>
            <div className=" bg-[#fafafa]  messageBox     dark:bg-gray-700 ">
            <div class="fileUploadWrapper">
                <label for="file">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 337 337">
                    <circle
                    stroke-width="20"
                    stroke="#6c6c6c"
                    fill="none"
                    r="158.5"
                    cy="168.5"
                    cx="168.5"
                    ></circle>
                    <path
                    stroke-linecap="round"
                    stroke-width="25"
                    stroke="#6c6c6c"
                    d="M167.759 79V259"
                    ></path>
                    <path
                    stroke-linecap="round"
                    stroke-width="25"
                    stroke="#6c6c6c"
                    d="M79 167.138H259"
                    ></path>
                </svg>
                <span class="tooltip">Add an image</span>
                </label>
                <input type="file" id="file" name="file" onChange={(e)=>(setImageInput(e.target.files[0]))} />
            </div>
            <div className='w-[320px] md:w-[1000px]'>
                <input onChange={(e)=>setPrompt(e.target.value)} value={prompt} className='placeholder-gray-300 text-black dark:text-white  ' required="" placeholder="Message..." type="text" id="messageInput" />
            </div>
            <button id="sendButton" onClick={()=>imageGeneration()}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 664 663">
                <path
                    fill="none"
                    d="M646.293 331.888L17.7538 17.6187L155.245 331.888M646.293 331.888L17.753 646.157L155.245 331.888M646.293 331.888L318.735 330.228L155.245 331.888"
                ></path>
                <path
                    stroke-linejoin="round"
                    stroke-linecap="round"
                    stroke-width="33.67"
                    stroke="#6c6c6c"
                    d="M646.293 331.888L17.7538 17.6187L155.245 331.888M646.293 331.888L17.753 646.157L155.245 331.888M646.293 331.888L318.735 330.228L155.245 331.888"
                ></path>
                </svg>
            </button>
            </div>

        </div>
      </div>
    </div>
  )
}

export default Home


/*

My Skills
🔹 Web UX/UI design
🔹 Webflow and WordPress development
🔹 SaaS UX/UI design and development
🔹 Web app design and development
🔹 E-commerce design and development
🔹 Fintech design
🔹 Medical app design
🔹 Crypto | blockchain | NFT product design
*/