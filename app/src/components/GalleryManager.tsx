import { useState, useRef } from 'react';
import { X, Plus, GripVertical, Image } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ImageUpload from './ImageUpload';

interface GalleryManagerProps {
  images: string[];
  onChange: (images: string[]) => void;
}

export default function GalleryManager({ images, onChange }: GalleryManagerProps) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result as string;
        onChange([...images, base64]);
      };
      reader.readAsDataURL(file);
    });

    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleRemove = (index: number) => {
    const newImages = [...images];
    newImages.splice(index, 1);
    onChange(newImages);
  };

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;
    const newImages = [...images];
    const draggedItem = newImages[draggedIndex];
    newImages.splice(draggedIndex, 1);
    newImages.splice(index, 0, draggedItem);
    setDraggedIndex(index);
    onChange(newImages);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
        <Image className="w-4 h-4 text-warm-gold" /> Event Gallery
      </label>
      <p className="text-xs text-gray-400">Drag to reorder. Click + to add photos.</p>

      {images.length === 0 && (
        <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center">
          <Image className="w-8 h-8 mx-auto mb-2 text-gray-300" />
          <p className="text-sm text-gray-400">No gallery images yet</p>
        </div>
      )}

      <div className="grid grid-cols-3 gap-2">
        {images.map((img, index) => (
          <div
            key={`${img}-${index}`}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragOver={(e) => handleDragOver(e, index)}
            onDragEnd={handleDragEnd}
            className={`relative group aspect-square rounded-lg overflow-hidden border border-gray-100 cursor-move ${draggedIndex === index ? 'opacity-50' : ''}`}
          >
            <img src={img} alt={`Gallery ${index + 1}`} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <GripVertical className="w-4 h-4 text-white" />
                <button
                  onClick={() => handleRemove(index)}
                  className="p-1 bg-red-500/80 rounded-full text-white hover:bg-red-500 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            </div>
            <span className="absolute bottom-1 left-1 text-[10px] text-white bg-black/50 px-1 rounded">{index + 1}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <ImageUpload
          value=""
          onChange={(url) => onChange([...images, url])}
          label="Add Image"
        />
        <Button
          type="button"
          variant="outline"
          className="text-sm"
          onClick={() => fileInputRef.current?.click()}
        >
          <Plus className="w-4 h-4 mr-1" /> Multi Upload
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={handleFileUpload}
        />
      </div>
    </div>
  );
}
