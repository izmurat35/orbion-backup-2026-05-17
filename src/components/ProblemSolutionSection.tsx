import { CircleAlert, Zap, AlertTriangle, Coins, Cpu, Timer, Globe, Brain, Boxes } from 'lucide-react';
import FeaturesCards from './ui/feature-shader-cards';
import challengeCost from '@/assets/challenge-cost.jpg';
import challengePower from '@/assets/challenge-power.jpg';
import challengeReliability from '@/assets/challenge-reliability.jpg';
import solutionCost from '@/assets/solution-cost.jpg';
import solutionPower from '@/assets/solution-power.jpg';
import solutionRealtime from '@/assets/solution-realtime.jpg';
import solutionIntegration from '@/assets/solution-integration.jpg';
import solutionAi from '@/assets/solution-ai.jpg';
import solutionModular from '@/assets/solution-modular.jpg';

const problems = [
  {
    icon: <CircleAlert className="size-5" strokeWidth={2} />,
    title: 'Prohibitive Cost',
    description: 'Existing radar solutions are priced for defense budgets, making them inaccessible for commercial UAV operators, small militaries, and infrastructure operators.',
    image: challengeCost,
  },
  {
    icon: <Zap className="size-5" strokeWidth={2} />,
    title: 'Excessive Power Draw',
    description: 'Airborne units drawing 30–60 W eliminate battery-powered UAV integration entirely. Ground systems require large fixed installations.',
    image: challengePower,
  },
  {
    icon: <AlertTriangle className="size-5" strokeWidth={2} />,
    title: 'Limited Reliability',
    description: 'Detection gaps and false alarm rates above 10% in cluttered or adverse environments. Stationary and hovering drones remain undetectable by legacy systems.',
    image: challengeReliability,
  },
];

const solutions = [
  {
    icon: <Coins className="size-5" strokeWidth={2} />,
    title: 'Cost Advantage',
    description: 'Affordable, modular radar units delivering high performance at up to three times lower cost compared to legacy radar systems.',
    image: solutionCost,
    flipImage: true,
  },
  {
    icon: <Cpu className="size-5" strokeWidth={2} />,
    title: 'Low-Power Architecture',
    description: 'Innovative RF design and signal processing optimization delivering enterprise-grade performance around 10W power consumption.',
    image: solutionPower,
  },
  {
    icon: <Timer className="size-5" strokeWidth={2} />,
    title: 'Real-Time Processing',
    description: 'Ultra-low latency threat detection and response systems enabling immediate collision avoidance and security countermeasures.',
    image: solutionRealtime,
  },
  {
    icon: <Globe className="size-5" strokeWidth={2} />,
    title: 'Multi-Domain Integration',
    description: 'Seamless integration between airborne and ground-based systems for comprehensive situational awareness and coordinated response capabilities.',
    image: solutionIntegration,
  },
  {
    icon: <Brain className="size-5" strokeWidth={2} />,
    title: 'AI Signal Processing',
    description: 'Machine learning algorithms for intelligent target classification, false alarm reduction, and adaptive threat assessment in complex environments.',
    image: solutionAi,
  },
  {
    icon: <Boxes className="size-5" strokeWidth={2} />,
    title: 'Modular Design',
    description: 'Scalable and adaptable architecture supporting diverse platform integration and future capability expansion requirements.',
    image: solutionModular,
  },
];

const ProblemSolutionSection = () => {
  return (
    <>
      {/* Problem Section */}
      <FeaturesCards
        eyebrow="The Challenge"
        title="Current radar systems are blocking adoption"
        subtitle="Legacy radar technology was designed for large platforms with unlimited power and budget. None of that applies to modern autonomous aviation or lightweight security systems."
        features={problems}
      />

      {/* Solution Section — same style as The Challenge */}
      <FeaturesCards
        eyebrow="Our Solution"
        title="Built for modern autonomous and security platforms"
        subtitle="Cutting-edge radar technology powered by artificial intelligence, delivering unmatched performance, efficiency, and integration flexibility."
        features={solutions}
      />
    </>
  );
};

export default ProblemSolutionSection;
