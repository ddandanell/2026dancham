import { useState, useRef } from 'react';
import { Upload, X, Loader2 } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
}

export default function ImageUpload({ value, onChange, label = 'Featured Image' }: ImageUploadProps) {
  const [preview, setPreview] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);
  const uploadMutation = trpc.upload.image.useMutation({
    onSuccess: (data) => {
      onChange(data.url);
      setPreview(data.url);
      toast.success('Image uploaded');
    },
    onError: (err) => {
      toast.error(err.message || 'Upload failed');
    },
  });

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image too large (max 5MB)');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setPreview(dataUrl);
      uploadMutation.mutate({ dataUrl, filename: file.name });
    };
    reader.readAsDataURL(file);
  };

  const handleClear = () => {
    onChange('');
    setPreview('');
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div>
      <label className="text-sm font-medium text-gray-700 mb-2 block">{label}</label>
      {preview ? (
        <div className="relative rounded-xl overflow-hidden border border-gray-200 bg-gray-50">
          <img src={preview} alt="Preview" className="w-full h-48 object-cover" />
          <button
            type="button"
            onClick={handleClear}
            className="absolute top-2 right-2 p-1.5 bg-black/50 hover:bg-black/70 text-white rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          {uploadMutation.isPending && (
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <Loader2 className="w-8 h-8 text-white animate-spin" />
            </div>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploadMutation.isPending}
          className="w-full h-48 rounded-xl border-2 border-dashed border-gray-200 hover:border-warm-gold hover:bg-warm-gold/5 transition-colors flex flex-col items-center justify-center gap-2 text-gray-400"
        >
          {uploadMutation.isPending ? (
            <Loader2 className="w-8 h-8 animate-spin" />
          ) : (
            <>
              <Upload className="w-8 h-8" />
              <span className="text-sm">Click to upload image</span>
              <span className="text-xs text-gray-300">JPG, PNG, WebP up to 5MB</span>
            </>
          )}
        </button>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
}
