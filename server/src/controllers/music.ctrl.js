const MusicTrack = require('../models/MusicTrack');

/**
 * Music Controller:
 * Allows admins to upload audio tracks, switch the active BGM song
 * (or revert to the built-in synth melody), and lets all clients fetch the active track.
 */

// GET /api/music/active (Public)
const getActiveTrack = async (req, res, next) => {
  try {
    const active = await MusicTrack.findOne({ isActive: true }).lean();
    res.status(200).json({
      success: true,
      track: active
        ? { _id: active._id, title: active.title, dataUrl: active.dataUrl }
        : null,
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/admin/music (Admin)
const listTracks = async (req, res, next) => {
  try {
    // Exclude large dataUrl from list payload for fast admin table rendering
    const tracks = await MusicTrack.find()
      .select('-dataUrl')
      .sort({ createdAt: -1 })
      .lean();
    res.status(200).json({
      success: true,
      tracks,
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/admin/music (Admin)
const uploadTrack = async (req, res, next) => {
  try {
    const { title, dataUrl, activate = true } = req.body;

    if (!title || !dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:audio/')) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid track title and audio file (MP3, WAV, OGG).',
      });
    }

    if (activate) {
      await MusicTrack.updateMany({}, { isActive: false });
    }

    const track = await MusicTrack.create({
      title: title.trim(),
      dataUrl,
      isActive: Boolean(activate),
      uploadedBy: req.user?.id,
    });

    res.status(201).json({
      success: true,
      message: `Uploaded "${track.title}"${track.isActive ? ' and set as active BGM' : ''}.`,
      track: {
        _id: track._id,
        title: track.title,
        isActive: track.isActive,
        createdAt: track.createdAt,
        dataUrl: track.isActive ? track.dataUrl : undefined,
      },
    });
  } catch (err) {
    next(err);
  }
};

// PATCH /api/admin/music/:id/activate (Admin)
const activateTrack = async (req, res, next) => {
  try {
    const { id } = req.params;

    await MusicTrack.updateMany({}, { isActive: false });

    if (id === 'default') {
      return res.status(200).json({
        success: true,
        message: 'Switched back to built-in Ocean Melody (Synth).',
        track: null,
      });
    }

    const track = await MusicTrack.findByIdAndUpdate(
      id,
      { isActive: true },
      { new: true }
    ).lean();

    if (!track) {
      return res.status(404).json({
        success: false,
        message: 'Music track not found.',
      });
    }

    res.status(200).json({
      success: true,
      message: `Now playing "${track.title}" as global BGM.`,
      track: { _id: track._id, title: track.title, dataUrl: track.dataUrl, isActive: true },
    });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/admin/music/:id (Admin)
const deleteTrack = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await MusicTrack.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Music track not found.',
      });
    }

    res.status(200).json({
      success: true,
      message: `Deleted "${deleted.title}".`,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getActiveTrack,
  listTracks,
  uploadTrack,
  activateTrack,
  deleteTrack,
};
