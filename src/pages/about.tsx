import { Link } from "react-router-dom";
import {
  ArrowRight,
  Users,
  Target,
  Lightbulb,
  Shield,
  Zap,
  Globe,
} from "lucide-react";
import { useState } from "react";

function About() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const mission = [
    {
      icon: Target,
      title: "Our Mission",
      description:
        "To democratize cryptocurrency management by providing secure, user-friendly, and accessible wallet solutions for everyone.",
    },
    {
      icon: Lightbulb,
      title: "Our Vision",
      description:
        "To become the most trusted EVM-compatible wallet platform, enabling millions of users to safely manage their digital assets.",
    },
    {
      icon: Shield,
      title: "Our Values",
      description:
        "Security, transparency, and user empowerment are at the core of everything we do.",
    },
  ];

  const features = [
    {
      icon: Shield,
      title: "256-bit Encryption",
      description: "Military-grade security for your private keys",
    },
    {
      icon: Zap,
      title: "Multi-Chain Support",
      description: "Access 5+ blockchain networks from one wallet",
    },
    {
      icon: Globe,
      title: "Global Access",
      description: "Manage crypto anytime, anywhere with 24/7 availability",
    },
    {
      icon: Users,
      title: "Community First",
      description: "Built by and for the crypto community",
    },
  ];

  const team = [
    {
      name: "John Doe",
      role: "Co-Founder & CEO",
      image: "JD",
      bio: "Blockchain enthusiast with 10+ years in fintech",
    },
    {
      name: "Jane Smith",
      role: "Co-Founder & CTO",
      image: "JS",
      bio: "Security expert and full-stack developer",
    },
    {
      name: "Mike Johnson",
      role: "Lead Designer",
      image: "MJ",
      bio: "UX/UI specialist passionate about web3",
    },
    {
      name: "Sarah Williams",
      role: "Community Manager",
      image: "SW",
      bio: "Crypto advocate and community builder",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-indigo-700 to-purple-500">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            About DEX
          </h1>
          <p className="text-xl text-white/90">
            Empowering the future of secure cryptocurrency management
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {mission.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg border border-white/20 p-8 hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              );
            })}
          </div>

          {/* Story Section */}
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 p-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p>
                DEX was founded in 2023 by a group of passionate blockchain
                enthusiasts and security experts who witnessed the growing need
                for accessible yet secure cryptocurrency wallet solutions.
              </p>
              <p>
                We recognized that while blockchain technology is revolutionary,
                managing digital assets remained complex and risky for average
                users. Our mission became clear: create a wallet that
                prioritizes security without compromising on user experience.
              </p>
              <p>
                Today, DEX serves thousands of users globally, helping them
                securely manage their crypto assets across multiple blockchain
                networks. We continue to innovate and improve our platform based
                on community feedback and emerging security standards.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            Why Choose DEX?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="flex items-start space-x-4 bg-white/80 backdrop-blur-xl rounded-xl p-6 border border-white/20 hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg border border-white/20 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="w-full h-32 bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                  <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-2xl font-bold text-white">
                    {member.image}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900">
                    {member.name}
                  </h3>
                  <p className="text-sm text-blue-600 font-semibold mb-3">
                    {member.role}
                  </p>
                  <p className="text-sm text-gray-600">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Ready to Get Started?
          </h2>
          <Link
            to="/register"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            <span>Start Your Journey</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default About;
