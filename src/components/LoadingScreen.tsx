import logo from '@/assets/znx-logo.png';

interface LoadingScreenProps {
  isFadingOut: boolean;
}

export const LoadingScreen = ({ isFadingOut }: LoadingScreenProps) => {
  return (
    <div 
      className={`loading-screen ${isFadingOut ? 'fade-out' : ''}`}
    >
      <div className="loading-content">
        <img src={logo} alt="Zenix Project Logo" className="loading-logo" />
        <h1 className="loading-title">Zenix Project</h1>
        <div className="loading-bar"></div>
      </div>
    </div>
  );
};