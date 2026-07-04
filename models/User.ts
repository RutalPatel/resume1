import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  name: { type: String },
  image: { type: String },
  hasPaid: { type: Boolean, default: false },
  paymentId: { type: String },
  paymentMethod: { type: String },
  resumeData: {
    personal: {
      fullName: String,
      email: String,
      phone: String,
      location: String,
      linkedin: String,
      github: String,
      website: String,
      summary: String,
    },
    experience: [{
      company: String,
      role: String,
      startDate: String,
      endDate: String,
      current: Boolean,
      description: String,
    }],
    education: [{
      school: String,
      degree: String,
      field: String,
      startDate: String,
      endDate: String,
      grade: String,
    }],
    skills: [String],
    projects: [{
      name: String,
      description: String,
      link: String,
      technologies: [String],
    }],
    certifications: [{
      name: String,
      issuer: String,
      date: String,
      link: String,
    }],
  },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.User || mongoose.model("User", UserSchema);