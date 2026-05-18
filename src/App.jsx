import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroCarousel from './components/HeroCarousel';
import ServicesSection from './components/ServicesSection';
import Footer from './components/Footer';
import Modal from './components/Modal';
import LoginForm from './components/LoginForm';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalView, setModalView] = useState('login');

  const openModal = (view) => {
    setModalView(view);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-softwhite text-darknavy">
      <Navbar openModal={openModal} />
      <HeroCarousel />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <ServicesSection />
      </main>

      <Footer />

      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <LoginForm view={modalView} onSwitchMode={openModal} />
      </Modal>
    </div>
  );
}

export default App;
