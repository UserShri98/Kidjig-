import { features } from "./featuresData";

const FeaturesSection = () => {
  return (
    <section id="features" className="py-32 px-4">
      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {features.map(({ icon: Icon, title, color }) => (
          <div key={title} className="p-8 bg-white/5 rounded-xl">
            <div className={`w-12 h-12 bg-gradient-to-br ${color} rounded-lg flex items-center justify-center mb-4`}>
              <Icon className="text-white" />
            </div>
            <h3 className="text-xl font-bold">{title}</h3>
            <p className="text-gray-400 text-sm">Powerful feature description.</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
