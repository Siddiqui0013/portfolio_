import React, { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

const ProfileAvatar = ({ variant = 'hero' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className={`avatar-frame ${variant === 'compact' ? 'avatar-frame--compact' : ''}`}>
      {!imgFailed ? (
        <img
          src={PROFILE.photoPath}
          alt={PROFILE.name}
          className="avatar-frame__img"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div className="avatar-fallback" aria-label={PROFILE.name}>
          <div className="avatar-fallback__ring">{PROFILE.initials}</div>
          {variant === 'hero' && (
            <>
              <span className="avatar-fallback__name">{PROFILE.name}</span>
              <span className="avatar-fallback__role">{PROFILE.role}</span>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default ProfileAvatar;
