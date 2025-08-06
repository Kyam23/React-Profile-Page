import React from 'react';
import ProfilePicture from './ProfilePicture';
import AboutMe from './AboutMe';
import Skills from './Skills';
import Button from './Button';

const Profile = () => {
  return (
    <main className="profile-container">
      <ProfilePicture />
      <AboutMe />
      <Skills />
      <div className="button-group">
        <Button text="Facebook" link="https://www.facebook.com/april.jhon.de.atras.2024/" />
        <Button text="Github" link="https://github.com/Kyam23" />
      </div>
    </main>
  );
};

export default Profile;