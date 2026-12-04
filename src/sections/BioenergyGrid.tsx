
import { bioenergyModules } from "../data/content";
import FeatureCard from "../components/FeatureCard";

export default function BioenergyGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {bioenergyModules.map((item) => (
        <FeatureCard
          key={item.number}
          icon={item.icon}
          number={item.number}
          title={item.title}
          description={item.description}
        />
      ))}
    </div>
  );
}
