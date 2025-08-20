
"use client";
import React, { useState } from 'react';
import { UploadButton } from "../../utils/uploadthing";
 
export default function Home() {
  const [fileUrl, setFileUrl] = useState('');
  const [fileKey, setFileKey] = useState('');
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <UploadButton
        endpoint="imageUploader"
        onClientUploadComplete={(res) => {
          if (res.length > 0) {
            // Assuming you're interested in the first item's details
            const firstItem = res[0];
            setFileUrl(firstItem.url); // Direct URL
            setFileKey(firstItem.key); // Direct key
            console.log("First file details: ", firstItem.url, firstItem.key);
          }
          alert("Upload Completed");
        }}
        onUploadError={(error: Error) => {
          // Do something with the error.
          alert(`ERROR! ${error.message}`);
        }}
      />
      
      {fileUrl && (
        <div>
          <h3>Uploaded File Details:</h3>
          <img src={fileUrl} alt="Uploaded File" style={{ maxWidth: '100%', height: 'auto' }} />
          <p>File Key: {fileKey}</p>
          <p>File URL: <a href={fileUrl} target="_blank">{fileUrl}</a></p>
        </div>
      )}
    </main>
  );
}