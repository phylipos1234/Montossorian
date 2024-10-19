import React, { useEffect, useRef } from 'react';
import { useFormContext } from 'react-hook-form';

const FileUploader = ({ name }) => {
  const { register, setValue, trigger, getValues } = useFormContext();
  const fileInputRef = useRef(null);

  const handleDocumentChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setValue(name, e.target.files[0]);
      trigger(name);
    }
  };

  useEffect(() => {
    const storedFile = getValues(name);
    if (storedFile) {
      const dataTransfer = new DataTransfer();
      dataTransfer.items.add(storedFile);
      fileInputRef.current.files = dataTransfer.files;
    }
  }, [getValues, name]);

  return (
    <div>
      <input
        ref={fileInputRef}
        className="w-full text-gray-400 font-semibold text-sm bg-white border file:cursor-pointer cursor-pointer file:border-0 file:py-3 file:px-4 file:mr-4 file:bg-gray-100 file:hover:bg-gray-200 file:text-gray-500 rounded"
        type="file"
        onChange={handleDocumentChange}
      />
    </div>
  );
};

export default FileUploader;