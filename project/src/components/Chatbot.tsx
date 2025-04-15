// import React, { useState, useRef, useEffect } from 'react';
// import { X, Send, Image as ImageIcon, FileText, Volume2, Mic } from 'lucide-react';
// import { GoogleGenerativeAI, GenerativeModel } from '@google/generative-ai';

// interface Message {
//   role: 'user' | 'assistant' | 'system';
//   content: string;
//   imageUrl?: string;
// }

// const CosmicChatbot: React.FC = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [input, setInput] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [isListening, setIsListening] = useState(false);
//   const [selectedFile, setSelectedFile] = useState<File | null>(null);
//   const [fileData, setFileData] = useState<string | null>(null);
//   const fileInputRef = useRef<HTMLInputElement>(null);
//   const recognitionRef = useRef<any>(null);
//   const synthRef = useRef<SpeechSynthesis | null>(null);
//   const isSpeakingRef = useRef<boolean>(false);

//   // Gemini API setup with hardcoded API key
//   const API_KEY = 'AIzaSyAr36mv2KIQ8KLvVl7lXuZKf6EMh7piaYg'; // Replace with your actual Gemini API key
//   let model: GenerativeModel | null = null;
//   try {
//     if (!API_KEY) {
//       throw new Error('Gemini API key is missing.');
//     }
//     const genAI = new GoogleGenerativeAI(API_KEY);
//     model = genAI.getGenerativeModel({
//       model: 'gemini-1.5-flash',
//       generationConfig: {
//         temperature: 0.8,
//         topP: 0.95,
//         topK: 40,
//         maxOutputTokens: 4096,
//         responseMimeType: 'text/plain',
//       },
//     });
//     console.log('Gemini Model Initialized Successfully.');
//   } catch (e) {
//     console.error(`FATAL ERROR initializing Gemini: ${e}`);
//     console.log('Please ensure the Gemini API key is set correctly.');
//     model = null;
//   }

//   // Initialize with cosmic welcome message (no speech)
//   useEffect(() => {
//     if (isOpen && messages.length === 0) {
//       setTimeout(() => {
//         const welcomeMessage: Message = {
//           role: 'assistant',
//           content:
//             '🌌 *Welcome, celestial traveler...* \n\nI am your guide to the cosmos. \n\nWhat mysteries of the universe shall we explore today?',
//         };
//         setMessages([welcomeMessage]);
//       }, 1500);
//     }
//   }, [isOpen]);

//   // Initialize speech recognition and synthesis
//   useEffect(() => {
//     if (typeof window !== 'undefined') {
//       synthRef.current = window.speechSynthesis;

//       if ('webkitSpeechRecognition' in window) {
//         const SpeechRecognition = (window as any).webkitSpeechRecognition;
//         recognitionRef.current = new SpeechRecognition();
//         recognitionRef.current.continuous = false;
//         recognitionRef.current.interimResults = false;
//         recognitionRef.current.lang = 'en-US';

//         recognitionRef.current.onresult = (event: any) => {
//           const transcript = event.results[0][0].transcript;
//           setInput(transcript);
//           setIsListening(false);
//         };

//         recognitionRef.current.onerror = (event: any) => {
//           console.error('Speech recognition error', event.error);
//           setIsListening(false);
//         };
//       }
//     }

//     return () => {
//       if (recognitionRef.current) {
//         recognitionRef.current.stop();
//       }
//       if (synthRef.current) {
//         synthRef.current.cancel();
//       }
//     };
//   }, []);

//   const speakMessage = (text: string) => {
//     if (synthRef.current) {
//       if (isSpeakingRef.current) {
//         // Stop speaking if already speaking
//         synthRef.current.cancel();
//         isSpeakingRef.current = false;
//       } else {
//         // Speak the full reply, cleaned of markdown and newlines
//         const cleanedText = text.replace(/\*/g, '').replace(/\n/g, ' ');
//         const utterance = new SpeechSynthesisUtterance(cleanedText);
//         utterance.rate = 0.9;
//         utterance.pitch = 0.8;

//         const voices = synthRef.current.getVoices();
//         const selectedVoice = voices.find((v: SpeechSynthesisVoice) => v.name.includes('Google US English') || v.default) || null;

//         if (selectedVoice) {
//           utterance.voice = selectedVoice;
//         }

//         utterance.onend = () => {
//           isSpeakingRef.current = false;
//         };

//         isSpeakingRef.current = true;
//         synthRef.current.speak(utterance);
//       }
//     }
//   };

//   const fileToBase64 = (file: File): Promise<string> => {
//     return new Promise((resolve, reject) => {
//       const reader = new FileReader();
//       reader.readAsDataURL(file);
//       reader.onload = () => resolve(reader.result as string);
//       reader.onerror = error => reject(error);
//     });
//   };

//   const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files && e.target.files.length > 0) {
//       const file = e.target.files[0];
//       setSelectedFile(file);

//       if (file.type.startsWith('image/') && file.size < 50 * 1024 * 1024) {
//         try {
//           const base64Data = await fileToBase64(file);
//           setFileData(base64Data);
//         } catch (error) {
//           console.error('Error converting file to base64:', error);
//           setFileData(null);
//         }
//       } else {
//         setFileData(null);
//       }
//     }
//   };

//   const analyzeImageWithGemini = async (base64Image: string, prompt: string): Promise<string> => {
//     if (!model) {
//       return 'Gemini API is not initialized. Please check the API key.';
//     }

//     try {
//       const imagePart = {
//         inlineData: {
//           data: base64Image.split(',')[1],
//           mimeType: 'image/jpeg',
//         },
//       };

//       const result = await model.generateContent([prompt, imagePart]);
//       const response = await result.response;
//       return response.text() || 'No analysis available';
//     } catch (error) {
//       console.error('Gemini image analysis error:', error);
//       return 'Failed to analyze the cosmic image. Please try again.';
//     }
//   };

//   const sendMessage = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!input.trim() && !selectedFile) return;

//     const userMessage = input.trim();
//     setInput('');

//     const newUserMessage: Message = {
//       role: 'user',
//       content: userMessage || (selectedFile ? 'I want to analyze this cosmic image:' : ''),
//       imageUrl: selectedFile && fileData ? fileData : undefined,
//     };

//     setMessages(prev => [...prev, newUserMessage]);
//     setIsLoading(true);

//     try {
//       if (!model) {
//         throw new Error('Gemini API not initialized');
//       }

//       let assistantMessage: Message = {
//         role: 'assistant',
//         content: '',
//         imageUrl: selectedFile && fileData ? fileData : undefined,
//       };

//       if (selectedFile && fileData && selectedFile.type.startsWith('image/')) {
//         const analysisPrompt = userMessage || 'Describe this cosmic image in detail, focusing on its celestial features';
//         const analysis = await analyzeImageWithGemini(fileData, analysisPrompt);
//         assistantMessage.content = `Image Analysis: ${analysis}\n\n*Summary:* ${analysis.slice(0, 100)}...`;
//       } else {
//         const result = await model.generateContent(userMessage || 'Tell me about the cosmos');
//         const response = await result.response;
//         assistantMessage.content = response.text() || 'No cosmic wisdom available';
//       }

//       setMessages(prev => [...prev, assistantMessage]);
//     } catch (error) {
//       console.error('Error:', error);
//       const errorMessage: Message = {
//         role: 'assistant',
//         content: 'The cosmic signals are weak... Please try again, traveler.',
//       };
//       setMessages(prev => [...prev, errorMessage]);
//     } finally {
//       setIsLoading(false);
//       setSelectedFile(null);
//       setFileData(null);
//       if (fileInputRef.current) {
//         fileInputRef.current.value = '';
//       }
//     }
//   };

//   const toggleSpeechRecognition = () => {
//     if (isListening) {
//       recognitionRef.current?.stop();
//       setIsListening(false);
//     } else {
//       recognitionRef.current?.start();
//       setIsListening(true);
//     }
//   };

//   const triggerFileInput = () => {
//     if (fileInputRef.current) {
//       fileInputRef.current.click();
//     }
//   };

//   const removeSelectedFile = () => {
//     setSelectedFile(null);
//     setFileData(null);
//     if (fileInputRef.current) {
//       fileInputRef.current.value = '';
//     }
//   };

//   return (
//     <div className="fixed bottom-4 right-4 z-50">
//       {isOpen ? (
//         <div className="bg-black rounded-lg shadow-xl w-96 h-[600px] flex flex-col border border-indigo-500">
//           <div className="p-4 border-b border-indigo-500 flex justify-between items-center bg-gradient-to-r from-indigo-900 to-purple-900 text-white rounded-t-lg">
//             <h3 className="font-semibold text-xl">🌠 Cosmic Guide</h3>
//             <button
//               onClick={() => {
//                 setIsOpen(false);
//                 if (synthRef.current) {
//                   synthRef.current.cancel();
//                 }
//               }}
//               className="text-white hover:text-gray-200"
//             >
//               <X className="h-6 w-6" />
//             </button>
//           </div>
//           <div className="flex-1 p-4 overflow-y-auto bg-gradient-to-b from-gray-900 to-gray-800">
//             {messages.map((message, index) => (
//               <div key={index} className={`mb-4 ${message.role === 'user' ? 'text-right' : 'text-left'}`}>
//                 <div
//                   className={`inline-block p-3 rounded-lg max-w-[80%] ${
//                     message.role === 'user' ? 'bg-indigo-700 text-white' : 'bg-gray-700 text-indigo-100'
//                   }`}
//                 >
//                   <div className="whitespace-pre-wrap">
//                     {message.content.split('*').map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part))}
//                   </div>
//                   {message.imageUrl && (
//                     <div className="mt-2">
//                       <img
//                         src={message.imageUrl}
//                         alt="Cosmic visualization"
//                         className="max-w-full max-h-48 rounded border border-indigo-400"
//                       />
//                     </div>
//                   )}
//                   {message.role === 'assistant' && (
//                     <button
//                       onClick={() => speakMessage(message.content)}
//                       className="mt-1 text-xs flex items-center text-indigo-300 hover:text-indigo-100"
//                     >
//                       <Volume2 className="h-3 w-3 mr-1" /> Hear this
//                     </button>
//                   )}
//                 </div>
//               </div>
//             ))}
//             {isLoading && (
//               <div className="text-left mb-4">
//                 <div className="inline-block p-3 rounded-lg bg-gray-700 text-indigo-100">
//                   <div className="flex items-center space-x-2">
//                     <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></div>
//                     <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
//                     <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
//                     <span className="text-xs">Consulting the cosmic database...</span>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//           {selectedFile && (
//             <div className="px-4 py-2 bg-gray-800 border-t border-indigo-500">
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center space-x-2">
//                   {selectedFile.type.startsWith('image/') ? (
//                     <ImageIcon className="h-4 w-4 text-indigo-300" />
//                   ) : (
//                     <FileText className="h-4 w-4 text-indigo-300" />
//                   )}
//                   <span className="text-sm text-indigo-200 truncate">{selectedFile.name}</span>
//                 </div>
//                 <button onClick={removeSelectedFile} className="text-red-400 hover:text-red-300">
//                   <X className="h-4 w-4" />
//                 </button>
//               </div>
//             </div>
//           )}
//           <form onSubmit={sendMessage} className="p-4 border-t border-indigo-500 bg-gray-900 flex items-center">
//             <input type="file" ref={fileInputRef} onChange={handleFileSelect} className="hidden" accept="image/*" />
//             <button
//               type="button"
//               onClick={triggerFileInput}
//               className="p-2 text-indigo-300 hover:text-indigo-100"
//               title="Upload cosmic image"
//             >
//               <ImageIcon className="h-5 w-5" />
//             </button>
//             <button
//               type="button"
//               onClick={toggleSpeechRecognition}
//               className={`p-2 mx-2 rounded-full ${
//                 isListening ? 'bg-red-500 text-white animate-pulse' : 'text-indigo-300 hover:text-indigo-100'
//               }`}
//               title={isListening ? 'Listening...' : 'Speak to the cosmos'}
//             >
//               <Mic className="h-5 w-5" />
//             </button>
//             <input
//               type="text"
//               value={input}
//               onChange={e => setInput(e.target.value)}
//               placeholder="Ask about the cosmos..."
//               className="flex-1 p-3 border border-indigo-500 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
//             />
//             <button
//               type="submit"
//               disabled={isLoading || (!input.trim() && !selectedFile)}
//               className={`p-3 ml-2 rounded-full ${
//                 isLoading || (!input.trim() && !selectedFile)
//                   ? 'bg-gray-700 text-gray-500'
//                   : 'bg-indigo-600 text-white hover:bg-indigo-700'
//               }`}
//               title="Send to the stars"
//             >
//               <Send className="h-5 w-5" />
//             </button>
//           </form>
//         </div>
//       ) : (
//         <button
//           onClick={() => setIsOpen(true)}
//           className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-5 rounded-full shadow-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 animate-pulse"
//           style={{ boxShadow: '0 0 20px rgba(99, 102, 241, 0.7)' }}
//         >
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             className="h-8 w-8"
//             fill="none"
//             viewBox="0 0 24 24"
//             stroke="currentColor"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth={2}
//               d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4"
//             />
//           </svg>
//         </button>
//       )}
//     </div>
//   );
// };

// export default CosmicChatbot;
import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Image as ImageIcon, FileText, Volume2, Mic } from 'lucide-react';
import { GoogleGenerativeAI, GenerativeModel } from '@google/generative-ai';
import * as pdfjsLib from 'pdfjs-dist';

// Set up pdf.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js`;

interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
  imageUrl?: string;
  fileUrl?: string;
  fileType?: string;
}

const CosmicChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileData, setFileData] = useState<string | null>(null);
  const [isFileUploading, setIsFileUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const isSpeakingRef = useRef<boolean>(false);

  // Gemini API setup with hardcoded API key
  const API_KEY = 'AIzaSyAr36mv2KIQ8KLvVl7lXuZKf6EMh7piaYg'; // Replace with your actual Gemini API key
  let model: GenerativeModel | null = null;
  try {
    if (!API_KEY) {
      throw new Error('Gemini API key is missing.');
    }
    const genAI = new GoogleGenerativeAI(API_KEY);
    model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      generationConfig: {
        temperature: 0.8,
        topP: 0.95,
        topK: 40,
        maxOutputTokens: 4096,
        responseMimeType: 'text/plain',
      },
    });
    console.log('Gemini Model Initialized Successfully.');
  } catch (e) {
    console.error(`FATAL ERROR initializing Gemini: ${e}`);
    console.log('Please ensure the Gemini API key is set correctly.');
    model = null;
  }

  // Initialize with cosmic welcome message (no speech)
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setTimeout(() => {
        const welcomeMessage: Message = {
          role: 'assistant',
          content:
            '🌌 *Welcome, celestial traveler...* \n\nI am your guide to the cosmos. \n\nWhat mysteries of the universe shall we explore today?',
        };
        setMessages([welcomeMessage]);
      }, 1500);
    }
  }, [isOpen]);

  // Initialize speech recognition and synthesis
  useEffect(() => {
    if (typeof window !== 'undefined') {
      synthRef.current = window.speechSynthesis;

      if ('webkitSpeechRecognition' in window) {
        const SpeechRecognition = (window as any).webkitSpeechRecognition;
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;
        recognitionRef.current.lang = 'en-US';

        recognitionRef.current.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setInput(transcript);
          setIsListening(false);
        };

        recognitionRef.current.onerror = (event: any) => {
          console.error('Speech recognition error', event.error);
          setIsListening(false);
        };
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  const speakMessage = (text: string) => {
    if (synthRef.current) {
      if (isSpeakingRef.current) {
        // Stop speaking if already speaking
        synthRef.current.cancel();
        isSpeakingRef.current = false;
      } else {
        // Speak the full reply, cleaned of markdown and newlines
        const cleanedText = text.replace(/\*/g, '').replace(/\n/g, ' ');
        const utterance = new SpeechSynthesisUtterance(cleanedText);
        utterance.rate = 0.9;
        utterance.pitch = 0.8;

        const voices = synthRef.current.getVoices();
        const selectedVoice = voices.find((v: SpeechSynthesisVoice) => v.name.includes('Google US English') || v.default) || null;

        if (selectedVoice) {
          utterance.voice = selectedVoice;
        }

        utterance.onend = () => {
          isSpeakingRef.current = false;
        };

        isSpeakingRef.current = true;
        synthRef.current.speak(utterance);
      }
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  const extractPdfText = async (file: File): Promise<string> => {
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      let text = '';
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        text += content.items.map((item: any) => item.str).join(' ') + '\n';
      }
      return text || 'No text extracted from PDF.';
    } catch (error) {
      console.error('Error extracting PDF text:', error);
      return 'Failed to extract text from PDF.';
    }
  };

  const extractCodeText = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsText(file);
      reader.onload = () => resolve(reader.result as string || 'No content in code file.');
      reader.onerror = error => reject(error);
    });
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setIsFileUploading(true);

      // Check file size (50MB limit)
      if (file.size > 50 * 1024 * 1024) {
        setFileData(null);
        setIsFileUploading(false);
        alert('File is too large. Please upload a file under 50MB.');
        return;
      }

      try {
        if (file.type.startsWith('image/')) {
          const base64Data = await fileToBase64(file);
          setFileData(base64Data);
        } else if (file.type === 'application/pdf') {
          const text = await extractPdfText(file);
          setFileData(text);
        } else if (
          file.type === 'application/vnd.ms-powerpoint' ||
          file.type === 'application/vnd.openxmlformats-officedocument.presentationml.presentation'
        ) {
          // PPT/PPTX: Store base64 for Gemini to handle (no client-side text extraction)
          const base64Data = await fileToBase64(file);
          setFileData(base64Data);
        } else if (
          file.type === 'text/plain' ||
          file.name.endsWith('.py') ||
          file.name.endsWith('.js') ||
          file.name.endsWith('.ts') ||
          file.name.endsWith('.cpp') ||
          file.name.endsWith('.java')
        ) {
          const text = await extractCodeText(file);
          setFileData(text);
        } else {
          setFileData(null);
          alert('Unsupported file type. Please upload an image, PDF, PPT, or code file (.py, .js, .ts, .cpp, .java, .txt).');
        }
      } catch (error) {
        console.error('Error processing file:', error);
        setFileData(null);
        alert('Failed to process the file. Please try another file.');
      }
      setIsFileUploading(false);
    }
  };

  const analyzeFileWithGemini = async (fileData: string, fileType: string, prompt: string): Promise<string> => {
    if (!model) {
      return 'Gemini API is not initialized. Please check the API key.';
    }

    try {
      if (fileType.startsWith('image/')) {
        const imagePart = {
          inlineData: {
            data: fileData.split(',')[1],
            mimeType: fileType,
          },
        };
        const result = await model.generateContent([prompt, imagePart]);
        const response = await result.response;
        return response.text() || 'No analysis available';
      } else {
        // For PDF, PPT, or code, send file content as text
        const result = await model.generateContent([`${prompt}\n\nFile content:\n${fileData}`]);
        const response = await result.response;
        return response.text() || 'No analysis available';
      }
    } catch (error) {
      console.error('Gemini file analysis error:', error);
      return 'Failed to analyze the file. Please try again.';
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() && !selectedFile) return;
    if (selectedFile && !fileData) {
      alert('File is still processing or invalid. Please try uploading again.');
      return;
    }

    const userMessage = input.trim();
    setInput('');

    const newUserMessage: Message = {
      role: 'user',
      content: userMessage || (selectedFile ? `Analyze this ${selectedFile.type || selectedFile.name}:` : ''),
      imageUrl: selectedFile && fileData && selectedFile.type.startsWith('image/') ? fileData : undefined,
      fileUrl: selectedFile && fileData && !selectedFile.type.startsWith('image/') ? fileData : undefined,
      fileType: selectedFile?.type || selectedFile?.name.split('.').pop(),
    };

    setMessages(prev => [...prev, newUserMessage]);
    setIsLoading(true);

    try {
      if (!model) {
        throw new Error('Gemini API not initialized');
      }

      let assistantMessage: Message = {
        role: 'assistant',
        content: '',
        imageUrl: selectedFile && fileData && selectedFile.type.startsWith('image/') ? fileData : undefined,
        fileUrl: selectedFile && fileData && !selectedFile.type.startsWith('image/') ? fileData : undefined,
        fileType: selectedFile?.type || selectedFile?.name.split('.').pop(),
      };

      if (selectedFile && fileData) {
        const analysisPrompt = userMessage || `Analyze this ${selectedFile.type || selectedFile.name.split('.').pop()} file and provide relevant details.`;
        const analysis = await analyzeFileWithGemini(fileData, selectedFile.type || selectedFile.name, analysisPrompt);
        assistantMessage.content = `File Analysis: ${analysis}\n\n*Summary:* ${analysis.slice(0, 100)}...`;
      } else {
        const result = await model.generateContent(userMessage || 'Tell me about the cosmos');
        const response = await result.response;
        assistantMessage.content = response.text() || 'No cosmic wisdom available';
      }

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error:', error);
      const errorMessage: Message = {
        role: 'assistant',
        content: 'The cosmic signals are weak... Please try again, traveler.',
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      setSelectedFile(null);
      setFileData(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const toggleSpeechRecognition = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const triggerFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const removeSelectedFile = () => {
    setSelectedFile(null);
    setFileData(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {isOpen ? (
        <div className="bg-black rounded-lg shadow-xl w-96 h-[600px] flex flex-col border border-indigo-500">
          <div className="p-4 border-b border-indigo-500 flex justify-between items-center bg-gradient-to-r from-indigo-900 to-purple-900 text-white rounded-t-lg">
            <h3 className="font-semibold text-xl">🌠 Cosmic Guide</h3>
            <button
              onClick={() => {
                setIsOpen(false);
                if (synthRef.current) {
                  synthRef.current.cancel();
                }
              }}
              className="text-white hover:text-gray-200"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <div className="flex-1 p-4 overflow-y-auto bg-gradient-to-b from-gray-900 to-gray-800">
            {messages.map((message, index) => (
              <div key={index} className={`mb-4 ${message.role === 'user' ? 'text-right' : 'text-left'}`}>
                <div
                  className={`inline-block p-3 rounded-lg max-w-[80%] ${
                    message.role === 'user' ? 'bg-indigo-700 text-white' : 'bg-gray-700 text-indigo-100'
                  }`}
                >
                  <div className="whitespace-pre-wrap">
                    {message.content.split('*').map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part))}
                  </div>
                  {message.imageUrl && (
                    <div className="mt-2">
                      <img
                        src={message.imageUrl}
                        alt="Uploaded image"
                        className="max-w-full max-h-48 rounded border border-indigo-400"
                      />
                    </div>
                  )}
                  {message.fileUrl && !message.imageUrl && (
                    <div className="mt-2 text-sm text-indigo-300">
                      Uploaded {message.fileType || 'file'}
                    </div>
                  )}
                  {message.role === 'assistant' && (
                    <button
                      onClick={() => speakMessage(message.content)}
                      className="mt-1 text-xs flex items-center text-indigo-300 hover:text-indigo-100"
                    >
                      <Volume2 className="h-3 w-3 mr-1" /> Hear this
                    </button>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="text-left mb-4">
                <div className="inline-block p-3 rounded-lg bg-gray-700 text-indigo-100">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></div>
                    <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                    <span className="text-xs">Consulting the cosmic database...</span>
                  </div>
                </div>
              </div>
            )}
          </div>
          {selectedFile && (
            <div className="px-4 py-2 bg-gray-800 border-t border-indigo-500">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {selectedFile.type.startsWith('image/') ? (
                    <ImageIcon className="h-4 w-4 text-indigo-300" />
                  ) : (
                    <FileText className="h-4 w-4 text-indigo-300" />
                  )}
                  <span className="text-sm text-indigo-200 truncate">
                    {isFileUploading ? 'Processing...' : selectedFile.name}
                  </span>
                </div>
                <button onClick={removeSelectedFile} className="text-red-400 hover:text-red-300">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
          <form onSubmit={sendMessage} className="p-4 border-t border-indigo-500 bg-gray-900 flex items-center">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileSelect}
              className="hidden"
              accept="image/*,.pdf,.ppt,.pptx,.py,.js,.ts,.cpp,.java,.txt"
            />
            <button
              type="button"
              onClick={triggerFileInput}
              className="p-2 text-indigo-300 hover:text-indigo-100"
              title="Upload file"
              disabled={isFileUploading}
            >
              <FileText className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={toggleSpeechRecognition}
              className={`p-2 mx-2 rounded-full ${
                isListening ? 'bg-red-500 text-white animate-pulse' : 'text-indigo-300 hover:text-indigo-100'
              }`}
              title={isListening ? 'Listening...' : 'Speak to the cosmos'}
            >
              <Mic className="h-5 w-5" />
            </button>
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask about the cosmos or uploaded file..."
              className="flex-1 p-3 border border-indigo-500 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              disabled={isFileUploading}
            />
            <button
              type="submit"
              disabled={isLoading || isFileUploading || (!input.trim() && !selectedFile)}
              className={`p-3 ml-2 rounded-full ${
                isLoading || isFileUploading || (!input.trim() && !selectedFile)
                  ? 'bg-gray-700 text-gray-500'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
              title="Send to the stars"
            >
              <Send className="h-5 w-5" />
            </button>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-5 rounded-full shadow-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 animate-pulse"
          style={{ boxShadow: '0 0 20px rgba(99, 102, 241, 0.7)' }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4"
            />
          </svg>
        </button>
      )}
    </div>
  );
};

export default CosmicChatbot;