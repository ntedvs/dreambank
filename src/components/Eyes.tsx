import { EyeState } from '../types';
import './Eyes.css';

interface EyesProps {
  state: EyeState;
}

function Eyes({ state }: EyesProps) {
  return (
    <div className={`eyes-container eyes-${state}`}>
      <div className="eye-wrapper">
        <svg className="eyebrow right-eyebrow flipped" viewBox="0 0 220 80" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M 15,44 Q 30,36 50,32 Q 80,26 110,30 Q 140,36 160,48 Q 180,56 200,60 Q 210,70 200,68 Q 170,60 140,52 Q 110,46 80,42 Q 50,48 30,52 Q 20,56 15,56 Q 15,44 15,44 Z"
            fill="#3D2817"
          />
        </svg>
        <div className="eye left-eye">
          <div className="bloodshot-veins">
          <svg className="vein-svg" viewBox="0 0 100 100">
            <path d="M10,50 Q30,30 50,50" stroke="#FF0000" strokeWidth="1" fill="none" opacity="0.6" />
            <path d="M90,50 Q70,30 50,50" stroke="#FF0000" strokeWidth="1" fill="none" opacity="0.6" />
            <path d="M50,10 Q60,30 50,50" stroke="#FF0000" strokeWidth="1" fill="none" opacity="0.5" />
            <path d="M20,20 Q35,35 50,50" stroke="#FF0000" strokeWidth="0.8" fill="none" opacity="0.4" />
            <path d="M80,20 Q65,35 50,50" stroke="#FF0000" strokeWidth="0.8" fill="none" opacity="0.4" />
          </svg>
        </div>
        <div className="sclera">
          <div className="iris">
            <div className="pupil"></div>
          </div>
        </div>
        </div>
      </div>

      <div className="eye-wrapper">
        <svg className="eyebrow right-eyebrow" viewBox="0 0 220 80" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M 15,44 Q 30,36 50,32 Q 80,26 110,30 Q 140,36 160,48 Q 180,56 200,60 Q 210,70 200,68 Q 170,60 140,52 Q 110,46 80,42 Q 50,48 30,52 Q 20,56 15,56 Q 15,44 15,44 Z"
            fill="#3D2817"
          />
        </svg>
        <div className="eye right-eye">
        <div className="bloodshot-veins">
          <svg className="vein-svg" viewBox="0 0 100 100">
            <path d="M10,50 Q30,30 50,50" stroke="#FF0000" strokeWidth="1" fill="none" opacity="0.6" />
            <path d="M90,50 Q70,30 50,50" stroke="#FF0000" strokeWidth="1" fill="none" opacity="0.6" />
            <path d="M50,10 Q60,30 50,50" stroke="#FF0000" strokeWidth="1" fill="none" opacity="0.5" />
            <path d="M20,20 Q35,35 50,50" stroke="#FF0000" strokeWidth="0.8" fill="none" opacity="0.4" />
            <path d="M80,20 Q65,35 50,50" stroke="#FF0000" strokeWidth="0.8" fill="none" opacity="0.4" />
          </svg>
        </div>
        <div className="sclera">
          <div className="iris">
            <div className="pupil"></div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

export default Eyes;
