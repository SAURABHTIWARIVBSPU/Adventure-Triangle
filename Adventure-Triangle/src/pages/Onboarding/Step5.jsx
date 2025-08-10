import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useOnboarding } from "../../context/OnboardingContext";

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
`;

const UploadBox = styled.div`
  border: 2px dashed #cccccc;
  border-radius: 8px;
  padding: 2rem;
  text-align: center;
  margin-bottom: 1.5rem;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    border-color: #4f46e5;
    background: #f8f9fa;
  }
`;

const PreviewGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
`;

const Thumbnail = styled.div`
  position: relative;
  width: 100%;
  padding-bottom: 100%;
  border-radius: 8px;
  overflow: hidden;
`;

const ThumbnailImg = styled.img`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const RemoveBtn = styled.button`
  position: absolute;
  top: 5px;
  right: 5px;
  width: 24px;
  height: 24px;
  background: #ff4444;
  color: white;
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 12px;
`;

const ContinueBtn = styled.button`
  background: #4f46e5;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  margin-top: 1rem;
  transition: all 0.3s;

  &:hover {
    background: #4338ca;
  }
`;

const ErrorText = styled.p`
  color: #ff4444;
  margin: 0.5rem 0;
`;

// Helper to check if value is a File or Blob
function isFileOrBlob(obj) {
  return obj && ((typeof File !== 'undefined' && obj instanceof File) || (typeof Blob !== 'undefined' && obj instanceof Blob));
}

// Helper to safely get image URL
function getImageUrl(image) {
  if (!image) return null;
  if (isFileOrBlob(image)) {
    return URL.createObjectURL(image);
  }
  if (typeof image === 'string' && image.trim() !== '') {
    return image;
  }
  return null;
}

const Step5 = () => {
  const navigate = useNavigate();
  const { onboardingData, updateStep } = useOnboarding();
  const [mainImage, setMainImage] = useState(onboardingData.step5?.mainImage || null);
  const [supportingImages, setSupportingImages] = useState(onboardingData.step5?.supportingImages || []);
  const [error, setError] = useState('');
  const mainImageRef = useRef();
  const supportingRef = useRef();

  const handleMainImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setMainImage(file);
      setError('');
    }
  };

  const handleSupportingImages = (e) => {
    const files = Array.from(e.target.files);
    let newImages = [...supportingImages, ...files];

    // Remove duplicates by name and size
    newImages = newImages.filter(
      (img, idx, arr) => arr.findIndex(f => f.name === img.name && f.size === img.size) === idx
    );

    if (newImages.length > 5) {
      setError('Maximum 5 supporting images allowed');
      return;
    }

    setSupportingImages(newImages);
    setError('');
  };

  const removeMainImage = () => {
    setMainImage(null);
  };

  const removeSupportingImage = (index) => {
    const newImages = [...supportingImages];
    newImages.splice(index, 1);
    setSupportingImages(newImages);
  };

  const handleNext = () => {
    if (!mainImage) {
      setError('Please upload a main featured image');
      return;
    }

    if (supportingImages.length < 3) {
      setError('Please upload at least 3 supporting images');
      return;
    }

    updateStep('step5', { mainImage, supportingImages });
    navigate('/step-6');
  };

  const mainImageUrl = getImageUrl(mainImage);

  return (
    <Container>
      <h2>Upload Your Experience Media</h2>

      {/* Main Image Upload */}
      <UploadBox onClick={() => mainImageRef.current.click()}>
        <input
          type="file"
          accept="image/*"
          ref={mainImageRef}
          onChange={handleMainImage}
          style={{ display: 'none' }}
        />
        {mainImageUrl ? (
          <Thumbnail>
            <ThumbnailImg src={mainImageUrl} alt="Main" />
            <RemoveBtn onClick={(e) => {
              e.stopPropagation();
              removeMainImage();
            }}>×</RemoveBtn>
          </Thumbnail>
        ) : (
          <p>Click to upload main featured image</p>
        )}
      </UploadBox>

      {/* Supporting Images Upload */}
      <UploadBox onClick={() => supportingRef.current.click()}>
        <input
          type="file"
          multiple
          accept="image/*"
          ref={supportingRef}
          onChange={handleSupportingImages}
          style={{ display: 'none' }}
        />
        <p>Upload 3-5 supporting images ({supportingImages.length}/5)</p>

        {supportingImages.length > 0 && (
          <PreviewGrid>
            {supportingImages.map((img, index) => {
              const imgUrl = getImageUrl(img);
              return imgUrl ? (
                <Thumbnail key={index}>
                  <ThumbnailImg src={imgUrl} alt={`Supporting ${index}`} />
                  <RemoveBtn onClick={(e) => {
                    e.stopPropagation();
                    removeSupportingImage(index);
                  }}>×</RemoveBtn>
                </Thumbnail>
              ) : null;
            })}
          </PreviewGrid>
        )}
      </UploadBox>

      {error && <ErrorText>{error}</ErrorText>}

      <ContinueBtn onClick={handleNext}>
        Continue
      </ContinueBtn>
    </Container>
  );
};

export default Step5;
