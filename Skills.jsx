import React from 'react';

const Skills = () => {
  const skills = ['BAKING', 'GAMER', 'C#', 'CSS', ];

  return (
    <div className="skills">
      <h2>Skills</h2>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
};

export default Skills;