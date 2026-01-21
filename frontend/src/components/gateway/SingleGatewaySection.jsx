import { Code, Zap, Shield } from "lucide-react";

const codeSnippet = `const gateway = new AIGateway({
  apiKey: 'your_api_key'
});

const response = await gateway.chat({
  model: 'gpt-4',
  messages: [{ role: 'user', content: 'Hello AI' }]
});`;

const SingleGatewaySection = () => {
  return (
    <section className="py-32 px-4">
      <h2 className="text-center text-4xl font-bold mb-12">
        Single Gateway to All Models
      </h2>

      <div className="grid lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
        <div className="space-y-6">
          <Feature icon={Code} title="Unified API" />
          <Feature icon={Zap} title="Smart Routing" />
          <Feature icon={Shield} title="Enterprise Security" />
        </div>

        <pre className="bg-gray-950 p-6 rounded-xl text-sm">
          <code>{codeSnippet}</code>
        </pre>
      </div>
    </section>
  );
};

const Feature = ({ icon: Icon, title }) => (
  <div className="flex gap-4">
    <Icon className="text-purple-400" />
    <div>
      <h3 className="font-semibold">{title}</h3>
      <p className="text-gray-400 text-sm">
        Same interface across all providers.
      </p>
    </div>
  </div>
);

export default SingleGatewaySection;
