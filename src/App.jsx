import { useState, useEffect } from 'react';
import PDFParser from './PDFParser';
import Table from './Table';
import Confetti from 'react-confetti';

function App() {
  const [showConfetti, setShowConfetti] = useState(false);
  const [data, setData] = useState([]);
  const [dimensions, setDimensions] = useState({ 
    width: window.innerWidth, 
    height: window.innerHeight 
  });

  useEffect(() => {
    if (data.length > 0) {
      const weightedMean = calculateWeightedMean(data);
      const passed = weightedMean >= 10;
      
      if (passed) {
        setShowConfetti(true);
        const timer = setTimeout(() => {
          setShowConfetti(false);
        }, 30000); // 30 seconds
        return () => clearTimeout(timer);
      }
    }
  }, [data]);

  useEffect(() => {
    const handleResize = () => {
      setDimensions({ 
        width: window.innerWidth, 
        height: window.innerHeight 
      });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const calculateWeightedMean = (data) => {
    const validScores = data.filter(item => 
      !isNaN(item.score) && 
      !isNaN(item.coefficient)
    );
    
    const total = validScores.reduce(
      (sum, item) => sum + (parseFloat(item.score) * parseFloat(item.coefficient)),
      0
    );
    
    const sumCoefficients = validScores.reduce(
      (sum, item) => sum + parseFloat(item.coefficient),
      0
    );
    
    return sumCoefficients > 0 ? total / sumCoefficients : 0;
  };

  return (
    <div className="App bg-gray-100 min-h-screen flex flex-col items-center justify-center">
      <PDFParser setData={setData} />
      {data.length > 0 && <Table data={data} />}
      {showConfetti && (
        <Confetti 
          width={dimensions.width} 
          height={dimensions.height}
          recycle={false} // Stops new confetti from being generated
        />
      )}
    </div>
  );
}

export default App;
