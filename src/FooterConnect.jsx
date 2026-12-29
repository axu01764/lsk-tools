import React from 'react';
import site from './site-config.json';
import HeroShare from './HeroShare.jsx';

export function DirectContacts() {
  return <div className="direct-contacts">
    <a href={site.social.whatsapp}><b>WhatsApp</b><span>+86 176 0138 2093</span></a>
    <a href={site.social.line}><b>LINE</b><span>@480ljyun</span></a>
    <a href={site.social.facebook}><b>Facebook</b><span>Locanex Power Tools</span></a>
  </div>;
}

export default function FooterConnect() {
  return <div className="footer-connect">
    <h3>LINE<small>Scan or tap to chat</small></h3>
    <a className="footer-qr" href={site.social.line} aria-label="Chat on LINE with @480ljyun">
      <img src={site.social.lineQr} alt="Locanex Power Tools LINE QR code" loading="lazy" width="180" height="180"/>
    </a>
    <HeroShare className="footer-share"/>
  </div>;
}
