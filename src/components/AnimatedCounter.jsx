import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

const AnimatedCounter = ({ end, suffix = '', prefix = '', duration = 2.4, decimals = 0 }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  return (
    <span ref={ref} className="inline-block">
      {inView ? (
        <CountUp end={end} duration={duration} suffix={suffix} prefix={prefix} decimals={decimals} separator="," />
      ) : (
        `${prefix}0${suffix}`
      )}
    </span>
  );
};

export default AnimatedCounter;
