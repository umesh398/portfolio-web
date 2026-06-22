const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Admin = require('../models/Admin');
const Skill = require('../models/Skill');
const Project = require('../models/Project');

dotenv.config({ path: '../.env' }); // Adjust if .env is at root

const seedData = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/portfolio';
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB');

    // Seed Admin
    await Admin.deleteMany();
    await Admin.create({
      username: 'admin',
      password: 'admin123'
    });
    console.log('Admin user seeded (admin / admin123)');

    // Seed Skills
    await Skill.deleteMany();
    const skills = [
      { name: 'HTML5', category: 'Frontend', level: 90 },
      { name: 'CSS3', category: 'Frontend', level: 85 },
      { name: 'JavaScript', category: 'Frontend', level: 80 },
      { name: 'React.js', category: 'Frontend', level: 75 },
      { name: 'Tailwind CSS', category: 'Frontend', level: 80 },
      { name: 'Node.js', category: 'Backend', level: 70 },
      { name: 'Express.js', category: 'Backend', level: 70 },
      { name: 'MongoDB', category: 'Database', level: 65 },
      { name: 'MySQL', category: 'Database', level: 65 },
      { name: 'Git', category: 'Tools', level: 75 },
      { name: 'GitHub', category: 'Tools', level: 80 },
      { name: 'VS Code', category: 'Tools', level: 90 },
      { name: 'Postman', category: 'Tools', level: 70 }
    ];
    await Skill.insertMany(skills);
    console.log('Skills seeded');

    // Seed Projects
    await Project.deleteMany();
    const projects = [
      {
        title: 'Ship Inspection Mobile App',
        description: 'A comprehensive mobile application for ship inspection management with real-time data collection, user authentication, and detailed inspection reports generation.',
        tech: ['React Native', 'Node.js', 'Express.js', 'MySQL'],
        features: ['Inspection Reports', 'User Authentication', 'Real-time Data Collection'],
        github: 'https://github.com/umesh398',
        demo: '#',
        image: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?q=80&w=800&auto=format&fit=crop',
        featured: true,
        order: 1
      },
      {
        title: 'Operational Dashboard System',
        description: 'A powerful operational dashboard for data analytics, reporting, and visualization with real-time metrics and comprehensive data management capabilities.',
        tech: ['React', 'Node.js', 'MySQL', 'Tailwind CSS'],
        features: ['Analytics', 'Reporting', 'Data Visualization'],
        github: 'https://github.com/umesh398',
        demo: '#',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
        featured: true,
        order: 2
      }
    ];
    await Project.insertMany(projects);
    console.log('Projects seeded');

    console.log('Seeding completed successfully');
    process.exit();
  } catch (error) {
    console.error('Error with seeding data:', error);
    process.exit(1);
  }
};

seedData();
