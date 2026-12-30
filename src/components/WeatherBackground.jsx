import { motion } from 'framer-motion'
import { weatherMood } from '../utils/weatherCodes'

export default function WeatherBackground({ code, isDay }) {
  const mood = weatherMood(code, isDay)
  return (
    <div className={`weather-scene scene-${mood}`} aria-hidden="true">
      <motion.div className="scene-orb" animate={{ y: [0, -12, 0], scale: [1, 1.03, 1] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div className="scene-cloud cloud-one" animate={{ x: [0, 18, 0] }} transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div className="scene-cloud cloud-two" animate={{ x: [0, -14, 0] }} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }} />
      {mood === 'rainy' && <div className="rain-streaks"><i /><i /><i /><i /><i /><i /><i /><i /></div>}
      {mood === 'night' && <div className="night-stars"><i /><i /><i /><i /><i /></div>}
    </div>
  )
}
