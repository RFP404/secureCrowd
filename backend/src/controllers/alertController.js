const Alert = require('../models/Alert');
const User = require('../models/User');

exports.createAlert = async (req, res) => {
  try {
    const { type, description, severity, sectionId } = req.body;

    const alert = new Alert({
      reportedBy: req.userId,
      sectionId,
      type,
      description,
      severity,
      aiDetected: false
    });

    await alert.save();

    res.status(201).json({
      message: 'Alert created successfully',
      alert
    });
  } catch (error) {
    console.error('Create alert error:', error);
    res.status(500).json({ error: 'Failed to create alert' });
  }
};

exports.getAlerts = async (req, res) => {
  try {
    const { status, sectionId } = req.query;

    let filter = {};
    if (status) filter.status = status;
    if (sectionId) filter.sectionId = sectionId;

    const alerts = await Alert.find(filter)
      .populate('reportedBy', 'firstName lastName email')
      .populate('respondedBy', 'firstName lastName email')
      .sort({ createdAt: -1 });

    res.status(200).json({ alerts });
  } catch (error) {
    console.error('Get alerts error:', error);
    res.status(500).json({ error: 'Failed to fetch alerts' });
  }
};

exports.updateAlertStatus = async (req, res) => {
  try {
    const { alertId } = req.params;
    const { status, resolution } = req.body;

    const alert = await Alert.findByIdAndUpdate(
      alertId,
      {
        status,
        resolution,
        respondedBy: req.userId,
        resolvedAt: status === 'resolved' ? new Date() : undefined,
        updatedAt: new Date()
      },
      { new: true }
    );

    if (!alert) {
      return res.status(404).json({ error: 'Alert not found' });
    }

    res.status(200).json({
      message: 'Alert updated successfully',
      alert
    });
  } catch (error) {
    console.error('Update alert error:', error);
    res.status(500).json({ error: 'Failed to update alert' });
  }
};

exports.getAlertById = async (req, res) => {
  try {
    const { alertId } = req.params;

    const alert = await Alert.findById(alertId)
      .populate('reportedBy', 'firstName lastName email')
      .populate('respondedBy', 'firstName lastName email')
      .populate('sectionId', 'sectionCode description');

    if (!alert) {
      return res.status(404).json({ error: 'Alert not found' });
    }

    res.status(200).json({ alert });
  } catch (error) {
    console.error('Get alert error:', error);
    res.status(500).json({ error: 'Failed to fetch alert' });
  }
};
