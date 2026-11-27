const mongoose = require('mongoose');

const musicTrackSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Track title is required'],
      trim: true,
      maxlength: [80, 'Track title cannot exceed 80 characters'],
    },
    dataUrl: {
      type: String,
      required: [true, 'Audio data is required'],
    },
    isActive: {
      type: Boolean,
      default: false,
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('MusicTrack', musicTrackSchema);
