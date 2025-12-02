// Next.js App Component
// Registers Chart.js components globally for use throughout the application

import '../styles/globals.css';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function App({ Component, pageProps }) {
  return <Component {...pageProps} />;
}

