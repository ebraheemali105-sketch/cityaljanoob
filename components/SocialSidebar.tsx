import React from 'react';
import { Phone, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const SocialSidebar: React.FC = () => {
  const getIcon = (platform: string) => {
    switch (platform) {
      case 'whatsapp': return <Phone size={24} />;
      case 'facebook': return <Facebook size={24} />;
      case 'twitter': return <Twitter size={24} />;
      case 'instagram': return <Instagram size={24} />;
      case 'linkedin': return <Linkedin size={24} />;
      default: return <Phone size={24} />;
    }
  };

  const getBgColor = (platform: string) => {
    switch (platform) {
      case 'whatsapp': return 'bg-green-500';
      case 'facebook': return 'bg-blue-600';
      case 'twitter': return 'bg-sky-500';
      case 'instagram': return 'bg-pink-600';
      case 'linkedin': return 'bg-blue-700';
      default: return 'bg-gray-700';
    }
  };

  return (
    <div className="fixed left-0 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-1">
      {SOCIAL_LINKS.map((link, index) => (
        <a
          key={index}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`${getBgColor(link.platform)} text-white p-3 hover:pl-5 transition-all duration-300 shadow-lg rounded-r-md`}
          aria-label={link.platform}
        >
          {getIcon(link.platform)}
        </a>
      ))}
    </div>
  );
};

export default SocialSidebar;