
import './progressBar.scss';

interface ProgressBarProps {
  progress: number; 
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
  const normalizedProgress = Math.max(0, Math.min(100, progress));
  return (
    <div className="progress-bar">
      <div className="progress-fill" style={{ width: `${normalizedProgress}%` }}></div>
    </div>
  );
};

export default ProgressBar;