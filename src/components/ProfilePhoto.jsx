import React from "react";

function ProfilePhoto() {
  return (
    <div className="hero-visual">
      <div className="photo-frame">
        <img
          className="profile-photo"
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=960&q=85"
          alt="個人形象照範例"
        />
        <div className="photo-caption">
          <span>你好，很高興認識你！</span>
          <span aria-hidden="true">✳</span>
        </div>
      </div>
      <div className="floating-note">
        <span className="floating-note-icon" aria-hidden="true">
          ✦
        </span>
        <span>
          <strong>Keep learning</strong>
          <small>and stay curious.</small>
        </span>
      </div>
      <span className="decorative-star" aria-hidden="true">
        ✳
      </span>
    </div>
  );
}

export default ProfilePhoto;
