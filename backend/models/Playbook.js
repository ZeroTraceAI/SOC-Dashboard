const mongoose = require('mongoose');

const playbookSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Malware', 'Social Engineering', 'Network', 'Web App', 'Identity', 'Physical', 'Other']
  },
  severity: {
    type: String,
    enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
    required: true
  },
  source: {
    type: String,
    enum: ['NIST', 'CISA', 'OWASP', 'MITRE', 'Custom', 'Internal'],
    default: 'Custom'
  },
  estimated_resolution_time: String,
  last_updated: Date,
  steps: [{
    order: Number,
    title: String,
    description: String,
    automated: Boolean,
    tool: String,
    command: String
  }],
  author: String,
  version: String,
  is_active: {
    type: Boolean,
    default: true
  },
  tags: [String]
}, {
  timestamps: true
});

module.exports = mongoose.model('Playbook', playbookSchema);
