const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { 
    type: String, 
    required: true,
    enum: ['Frontend', 'Backend', 'Database', 'Tools']
  },
  level: { type: Number, min: 1, max: 100, default: 70 },
  icon: { type: String }
});

module.exports = mongoose.model('Skill', skillSchema);
