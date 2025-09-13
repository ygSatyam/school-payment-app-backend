const Order = require('../models/Order');
const OrderStatus = require('../models/OrderStatus');

exports.getAllTransactions = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    
    const sortField = req.query.sort || 'createdAt';
    const sortOrder = req.query.order === 'asc' ? 1 : -1;
    const sort = { [sortField]: sortOrder };
    
    const statusFilter = req.query.status ? { status: req.query.status } : {};
    const schoolFilter = req.query.school_id ? { school_id: req.query.school_id } : {};
    
    const aggregation = Order.aggregate([
      {
        $lookup: {
          from: 'orderstatuses',
          localField: '_id',
          foreignField: 'collect_id',
          as: 'status_info'
        }
      },
      { $unwind: { path: '$status_info', preserveNullAndEmptyArrays: true } },
      { $match: { ...statusFilter, ...schoolFilter } },
      { $sort: sort },
      { $skip: skip },
      { $limit: limit },
      {
        $project: {
          collect_id: '$_id',
          school_id: 1,
          gateway: '$gateway_name',
          order_amount: '$status_info.order_amount',
          transaction_amount: '$status_info.transaction_amount',
          status: '$status_info.status',
          custom_order_id: 1,
          payment_time: '$status_info.payment_time'
        }
      }
    ]);
    
    const transactions = await aggregation;
    const total = await Order.countDocuments({ ...statusFilter, ...schoolFilter });
    
    res.json({
      transactions,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
    
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({ message: 'Failed to fetch transactions' });
  }
};

exports.getTransactionsBySchool = async (req, res) => {
  try {
    const { schoolId } = req.params;
    
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    
    const aggregation = Order.aggregate([
      { $match: { school_id: schoolId } },
      {
        $lookup: {
          from: 'orderstatuses',
          localField: '_id',
          foreignField: 'collect_id',
          as: 'status_info'
        }
      },
      { $unwind: { path: '$status_info', preserveNullAndEmptyArrays: true } },
      { $skip: skip },
      { $limit: limit },
      {
        $project: {
          collect_id: '$_id',
          school_id: 1,
          gateway: '$gateway_name',
          order_amount: '$status_info.order_amount',
          transaction_amount: '$status_info.transaction_amount',
          status: '$status_info.status',
          custom_order_id: 1,
          payment_time: '$status_info.payment_time'
        }
      }
    ]);
    
    const transactions = await aggregation;
    const total = await Order.countDocuments({ school_id: schoolId });
    
    res.json({
      transactions,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
    
  } catch (error) {
    console.error('Get school transactions error:', error);
    res.status(500).json({ message: 'Failed to fetch school transactions' });
  }
};

exports.getTransactionStatus = async (req, res) => {
  try {
    const { custom_order_id } = req.params;
    
    const order = await Order.findOne({ custom_order_id });
    
    if (!order) {
      return res.status(404).json({ message: 'Transaction not found' });
    }
    
    const orderStatus = await OrderStatus.findOne({ collect_id: order._id });
    
    if (!orderStatus) {
      return res.status(404).json({ message: 'Transaction status not found' });
    }
    
    res.json({
      status: orderStatus.status,
      order_amount: orderStatus.order_amount,
      transaction_amount: orderStatus.transaction_amount,
      payment_mode: orderStatus.payment_mode,
      payment_time: orderStatus.payment_time
    });
    
  } catch (error) {
    console.error('Get transaction status error:', error);
    res.status(500).json({ message: 'Failed to fetch transaction status' });
  }
};