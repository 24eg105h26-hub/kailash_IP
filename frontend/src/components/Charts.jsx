import React from 'react';
import { Line, Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export function HeartRateChart({ data }) {
  const chartData = {
    labels: data.map((d, i) => `Reading ${i + 1}`),
    datasets: [
      {
        label: 'Heart Rate (bpm)',
        data: data.map(d => d.heartRate),
        borderColor: 'rgb(239, 68, 68)',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        tension: 0.3,
      }
    ]
  };

  return <Line data={chartData} options={{ responsive: true }} />;
}

export function TemperatureChart({ data }) {
  const chartData = {
    labels: data.map((d, i) => `Reading ${i + 1}`),
    datasets: [
      {
        label: 'Body Temperature (°C)',
        data: data.map(d => d.bodyTemperature),
        borderColor: 'rgb(249, 115, 22)',
        backgroundColor: 'rgba(249, 115, 22, 0.1)',
        tension: 0.3,
      }
    ]
  };

  return <Line data={chartData} options={{ responsive: true }} />;
}

export function AQIChart({ data }) {
  const chartData = {
    labels: data.map((d, i) => `Reading ${i + 1}`),
    datasets: [
      {
        label: 'Air Quality Index (AQI)',
        data: data.map(d => d.aqi),
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        tension: 0.3,
      }
    ]
  };

  return <Line data={chartData} options={{ responsive: true }} />;
}

export function RiskLevelDistribution({ data }) {
  const riskCounts = {
    low: data.filter(d => d.riskLevel === 'low').length,
    medium: data.filter(d => d.riskLevel === 'medium').length,
    high: data.filter(d => d.riskLevel === 'high').length,
    critical: data.filter(d => d.riskLevel === 'critical').length,
  };

  const chartData = {
    labels: ['Low', 'Medium', 'High', 'Critical'],
    datasets: [
      {
        data: [riskCounts.low, riskCounts.medium, riskCounts.high, riskCounts.critical],
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)',
          'rgba(251, 191, 36, 0.8)',
          'rgba(249, 115, 22, 0.8)',
          'rgba(239, 68, 68, 0.8)',
        ],
      }
    ]
  };

  return <Pie data={chartData} options={{ responsive: true }} />;
}

export function ActivityLevelChart({ data }) {
  const activityCounts = {
    low: data.filter(d => d.activityLevel === 'low').length,
    moderate: data.filter(d => d.activityLevel === 'moderate').length,
    high: data.filter(d => d.activityLevel === 'high').length,
  };

  const chartData = {
    labels: ['Low', 'Moderate', 'High'],
    datasets: [
      {
        label: 'Activity Level Distribution',
        data: [activityCounts.low, activityCounts.moderate, activityCounts.high],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(236, 72, 153, 0.8)',
        ],
      }
    ]
  };

  return <Bar data={chartData} options={{ responsive: true }} />;
}
