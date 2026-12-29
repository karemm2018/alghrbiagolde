// Convert photos to WebP once in the dashboard before upload.
export async function compressImageToWebP(file: File, quality = 0.8): Promise<File> {
  if (!file.size) throw new Error('Image file is empty.');
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = window.document.createElement('img');
      img.onload = () => {
        const canvas = window.document.createElement('canvas');
        const MAX_WIDTH = 1920;
        let width = img.naturalWidth;
        let height = img.naturalHeight;
        if (!width || !height) return reject(new Error('Invalid image dimensions.'));
        if (width > MAX_WIDTH) {
          height = Math.max(1, Math.round((height * MAX_WIDTH) / width));
          width = MAX_WIDTH;
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return reject(new Error('Unable to initialize image canvas.'));
        try {
          ctx.drawImage(img, 0, 0, width, height);
          canvas.toBlob((blob) => {
            if (!blob?.size || blob.type !== 'image/webp') {
              return reject(new Error('Image conversion to WebP failed.'));
            }
            const newFileName = file.name.replace(/\.[^/.]+$/, '') + '.webp';
            resolve(new File([blob], newFileName, { type: 'image/webp', lastModified: Date.now() }));
          }, 'image/webp', quality);
        } catch (error) {
          reject(error);
        }
      };
      img.onerror = () => reject(new Error('Failed to load image.'));
      img.src = event.target?.result as string;
    };
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}
