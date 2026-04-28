const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

// Load env vars
dotenv.config();

// Load models
const User = require('./models/User');
const Resource = require('./models/Resource');
const Group = require('./models/Group');

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mindcare')
    .then(() => console.log('MongoDB connected successfully'))
    .catch(err => console.error('MongoDB connection error:', err));

const importData = async () => {
    try {
        await User.deleteMany();
        await Resource.deleteMany();
        await Group.deleteMany();

        console.log('Database cleared. Seeding dummy data...');

        const student = await User.create({
            name: 'Demo Student',
            email: 'student@demo.com',
            password: 'password123',
            role: 'student',
            bio: 'I am a computer science student trying to manage stress.'
        });

        const admin = await User.create({
            name: 'Platform Admin',
            email: 'admin@demo.com',
            password: 'password123',
            role: 'admin'
        });

        const counselor = await User.create({
            name: 'Dr. Sarah Jenkins',
            email: 'counselor@demo.com',
            password: 'password123',
            role: 'counselor',
            bio: 'Licensed therapist specializing in student anxiety.',
            sessionsHandled: 120
        });

        await Resource.create([
            { title: 'Managing Final Exam Stress', category: 'Articles', description: 'A comprehensive guide to handling anxiety during finals week.', createdBy: admin._id },
            { title: '10-Minute Guided Meditation', category: 'Exercises', description: 'Quick breathing exercise to center your mind.', createdBy: admin._id },
            { title: 'Campus Crisis Hotlines', category: 'Guides', description: 'Important numbers to text or call if you need immediate help.', createdBy: admin._id }
        ]);

        await Group.create([
            { name: 'First-Year Support Group', description: 'A safe space for freshmen adjusting to college life.', members: [student._id] },
            { name: 'Anxiety Management', description: 'Peer-led group sharing coping mechanisms for social and academic anxiety.', members: [] },
            { name: 'Grad Student Peer Support', description: 'Discussing thesis stress and imposter syndrome.', members: [] }
        ]);

        console.log('Data Imported successfully! 🌱');
        process.exit();
    } catch (error) {
        console.error('Error importing data:', error);
        process.exit(1);
    }
};

importData();
