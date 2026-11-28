import React, { createContext, useContext, useState } from 'react';
import ResumeModal from '../components/ResumeModal';

const ResumeModalContext = createContext({
  openResumeModal: () => {},
  closeResumeModal: () => {},
  isResumeModalOpen: false,
});

export const ResumeModalProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const openResumeModal = () => setIsOpen(true);
  const closeResumeModal = () => setIsOpen(false);

  return (
    <ResumeModalContext.Provider value={{ openResumeModal, closeResumeModal, isResumeModalOpen: isOpen }}>
      {children}
      <ResumeModal open={isOpen} onClose={closeResumeModal} />
    </ResumeModalContext.Provider>
  );
};

export const useResumeModal = () => {
  const context = useContext(ResumeModalContext);
  if (!context) {
    throw new Error('useResumeModal must be used within a ResumeModalProvider');
  }
  return context;
};
