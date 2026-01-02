import React, { useRef } from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelected: (file: File) => void;
  isAnalyzing: boolean;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected, isAnalyzing }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageSelected(e.target.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onImageSelected(e.dataTransfer.files[0]);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-8">
      <div
        className={`
          border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ease-in-out cursor-pointer
          ${isAnalyzing ? 'border-teal-300 bg-teal-50 opacity-50 pointer-events-none' : 'border-stone-300 hover:border-teal-500 hover:bg-white bg-stone-100'}
        `}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />
        
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="p-4 bg-white rounded-full shadow-sm">
            {isAnalyzing ? (
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600"></div>
            ) : (
              <Upload className="w-8 h-8 text-teal-600" />
            )}
          </div>
          
          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-stone-800">
              {isAnalyzing ? 'Analyzing your space...' : 'Upload a room photo'}
            </h3>
            <p className="text-stone-500">
              Drag & drop or click to upload
            </p>
          </div>
          
          {!isAnalyzing && (
            <div className="flex items-center space-x-2 text-xs text-stone-400 mt-4">
              <ImageIcon className="w-4 h-4" />
              <span>Supports JPG, PNG, WEBP</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageUploader;
