const Section = require('../models/Section');
const User = require('../models/User');

exports.getAllSections = async (req, res) => {
  try {
    const sections = await Section.find();
    res.status(200).json({ sections });
  } catch (error) {
    console.error('Get sections error:', error);
    res.status(500).json({ error: 'Failed to fetch sections' });
  }
};

exports.getSectionById = async (req, res) => {
  try {
    const { sectionId } = req.params;

    const section = await Section.findById(sectionId);
    if (!section) {
      return res.status(404).json({ error: 'Section not found' });
    }

    // Get users in section
    const users = await User.find({ sectionId }).select('firstName lastName email role');

    res.status(200).json({
      section,
      usersCount: users.length,
      users
    });
  } catch (error) {
    console.error('Get section error:', error);
    res.status(500).json({ error: 'Failed to fetch section' });
  }
};

exports.createSection = async (req, res) => {
  try {
    const { sectionCode, description, capacity, level } = req.body;

    const existingSection = await Section.findOne({ sectionCode });
    if (existingSection) {
      return res.status(400).json({ error: 'Section code already exists' });
    }

    const section = new Section({
      sectionCode,
      description,
      capacity,
      level
    });

    await section.save();

    res.status(201).json({
      message: 'Section created successfully',
      section
    });
  } catch (error) {
    console.error('Create section error:', error);
    res.status(500).json({ error: 'Failed to create section' });
  }
};

exports.updateSectionStatus = async (req, res) => {
  try {
    const { sectionId } = req.params;
    const { status } = req.body;

    const section = await Section.findByIdAndUpdate(
      sectionId,
      { status, updatedAt: new Date() },
      { new: true }
    );

    if (!section) {
      return res.status(404).json({ error: 'Section not found' });
    }

    res.status(200).json({
      message: 'Section status updated successfully',
      section
    });
  } catch (error) {
    console.error('Update section error:', error);
    res.status(500).json({ error: 'Failed to update section' });
  }
};
