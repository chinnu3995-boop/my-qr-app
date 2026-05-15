'use client';
import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { motion } from 'framer-motion';

export default function AppPage() {
  const [qrUrl, setQrUrl] = useState('');
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    const res = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
    });

    const data = await res.json();
    setQrUrl(data.url);
    setUploading(false);
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold mb-8">Upload Your Image</h1>

      <input
        type="file"
        accept="image/*"
        onChange={handleUpload}
        className="mb-8 text-gray-300"
      />

      {uploading && <p className="text-purple-400">Uploading...</p>}

      {qrUrl && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-6 rounded-xl"
        >
        <QRCodeSVG id="qr-code" value={qrUrl} size={256} />
<p className="text-black text-center mt-4 text-sm">{qrUrl}</p>
<button
  onClick={() => {
    const canvas = document.getElementById('qr-code') as HTMLCanvasElement;
    const svg = document.querySelector('#qr-code') as SVGElement;
    const svgData = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([svgData], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'qrcode.svg';
    a.click();
  }}
  className="mt-4 bg-purple-500 hover:bg-purple-600 text-white font-semibold px-6 py-2 rounded-full"
>
  Download QR Code
</button>  
        </motion.div>
      )}
    </main>
  );
}