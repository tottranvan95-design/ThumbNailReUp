import React, { useRef, useState, useCallback } from 'react';
import { UploadIcon, PhotoIcon } from './Icons';

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  isLoading: boolean;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect, isLoading }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
        alert("Please upload an image file.");
        return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
    onImageSelect(file);
  };

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  }, [onImageSelect]);

  const triggerSelect = () => {
    if (!isLoading) {
        fileInputRef.current?.click();
    }
  };

  return (
    <div className="w-full">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/*"
        disabled={isLoading}
      />

      <div
        onClick={triggerSelect}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
            relative group cursor-pointer transition-all duration-300 ease-in-out
            border-2 border-dashed rounded-xl p-8
            flex flex-col items-center justify-center min-h-[300px]
            ${isDragging 
                ? 'border-indigo-500 bg-indigo-500/10' 
                : 'border-slate-700 bg-slate-900/50 hover:border-indigo-400 hover:bg-slate-800'}
            ${isLoading ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}
        `}
      >
        {preview ? (
            <div className="relative w-full h-full flex flex-col items-center">
                 <img 
                    src={preview} 
                    alt="Preview" 
                    className="max-h-[300px] w-auto rounded-lg shadow-md object-contain"
                />
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                    <p className="text-white font-medium flex items-center gap-2">
                        <PhotoIcon className="w-5 h-5" /> Change Image
                    </p>
                </div>
            </div>
        ) : (
            <>
                <div className={`
                    w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-colors
                    ${isDragging ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-400 group-hover:bg-slate-700 group-hover:text-indigo-400'}
                `}>
                    <UploadIcon className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-semibold text-slate-200 mb-2">
                    {isDragging ? 'Drop it here!' : 'Upload an Image'}
                </h3>
                <p className="text-sm text-slate-500 text-center max-w-xs">
                    Drag and drop your image here, or click to browse.
                    Supported formats: JPG, PNG, WEBP.
                </p>
            </>
        )}
      </div>
    </div>
  );
};

export default ImageUploader;