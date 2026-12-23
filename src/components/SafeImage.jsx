import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

const SafeImage = ({ src, alt, className = '', loading = 'lazy', ...rest }) => {
  const [failedSrc, setFailedSrc] = useState('');
  const hasError = failedSrc === src;

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gray-800/90 text-gray-300 text-sm p-4 ${className}`}
      >
        <ImageOff size={28} className="mb-2 opacity-70" />
        <span className="text-center font-medium">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setFailedSrc(src)}
      className={className}
      {...rest}
    />
  );
};

export default SafeImage;
