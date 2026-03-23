const { SecurityEvent } = require('../models');

const getEvents = async (req, res) => {
  try {
    const { limit = 100, severity, status, startDate, endDate } = req.query;
    
    const query = {};
    
    if (severity) {
      query.severity = severity;
    }
    
    if (status) {
      query.status = status;
    }
    
    if (startDate || endDate) {
      query.timestamp = {};
      if (startDate) {
        query.timestamp.$gte = new Date(startDate);
      }
      if (endDate) {
        query.timestamp.$lte = new Date(endDate);
      }
    }
    
    const events = await SecurityEvent.find(query)
      .sort({ timestamp: -1 })
      .limit(parseInt(limit));
    
    res.json({
      success: true,
      count: events.length,
      data: events
    });
  } catch (error) {
    console.error('Error fetching events:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch events'
    });
  }
};

const getEventById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const event = await SecurityEvent.findOne({ id });
    
    if (!event) {
      return res.status(404).json({
        success: false,
        error: 'Event not found'
      });
    }
    
    res.json({
      success: true,
      data: event
    });
  } catch (error) {
    console.error('Error fetching event:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch event'
    });
  }
};

const updateEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    const event = await SecurityEvent.findOneAndUpdate(
      { id },
      updates,
      { new: true, runValidators: true }
    );
    
    if (!event) {
      return res.status(404).json({
        success: false,
        error: 'Event not found'
      });
    }
    
    res.json({
      success: true,
      data: event
    });
  } catch (error) {
    console.error('Error updating event:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update event'
    });
  }
};

const acknowledgeEvent = async (req, res) => {
  try {
    const { id } = req.params;
    
    const event = await SecurityEvent.findOneAndUpdate(
      { id },
      { status: 'ACKNOWLEDGED' },
      { new: true }
    );
    
    if (!event) {
      return res.status(404).json({
        success: false,
        error: 'Event not found'
      });
    }
    
    res.json({
      success: true,
      data: event
    });
  } catch (error) {
    console.error('Error acknowledging event:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to acknowledge event'
    });
  }
};

const getEventStats = async (req, res) => {
  try {
    const stats = await SecurityEvent.aggregate([
      {
        $group: {
          _id: '$severity',
          count: { $sum: 1 }
        }
      }
    ]);
    
    const byStatus = await SecurityEvent.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);
    
    const byAttackType = await SecurityEvent.aggregate([
      {
        $group: {
          _id: '$attack_type',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);
    
    const totalCount = await SecurityEvent.countDocuments();
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayCount = await SecurityEvent.countDocuments({
      timestamp: { $gte: todayStart }
    });
    
    res.json({
      success: true,
      data: {
        bySeverity: stats,
        byStatus: byStatus,
        byAttackType: byAttackType,
        total: totalCount,
        today: todayCount
      }
    });
  } catch (error) {
    console.error('Error fetching event stats:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch event statistics'
    });
  }
};

module.exports = {
  getEvents,
  getEventById,
  updateEvent,
  acknowledgeEvent,
  getEventStats
};
